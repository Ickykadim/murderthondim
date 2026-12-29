#define UNICODE
#define _UNICODE
#define WIN32_LEAN_AND_MEAN

#include <windows.h>
#include <objbase.h>
#include <shlobj.h>
#include <shlwapi.h>
#include <shellapi.h>
#include <dwmapi.h>
#include <wrl.h>
#include <string>
#include "WebView2.h"

using namespace Microsoft::WRL;

static constexpr wchar_t APP_URL[] = L"https://ickykadim.github.io/murderthondim/";
static constexpr wchar_t APP_HOST[] = L"https://ickykadim.github.io/";
static constexpr wchar_t APP_TITLE[] = L"Murderthon Codex";
static constexpr wchar_t WND_CLASS[] = L"MurderthonCodexMainWindow";

static ComPtr<ICoreWebView2Controller> g_controller;
static ComPtr<ICoreWebView2> g_webview;

static std::wstring GetAppRootDir() {
    PWSTR localAppData = nullptr;
    std::wstring path;
    if (SUCCEEDED(SHGetKnownFolderPath(FOLDERID_LocalAppData, 0, nullptr, &localAppData)) && localAppData) {
        path = localAppData;
        CoTaskMemFree(localAppData);
        path += L"\\MurderthonCodex";
        CreateDirectoryW(path.c_str(), nullptr);
    }
    return path;
}

static std::wstring GetUserDataDir() {
    std::wstring root = GetAppRootDir();
    if (root.empty()) return root;
    std::wstring wv = root + L"\\WebView2";
    CreateDirectoryW(wv.c_str(), nullptr);
    return wv;
}

static std::wstring GetPlacementFile() {
    std::wstring root = GetAppRootDir();
    return root.empty() ? root : (root + L"\\window.dat");
}

static void SaveWindowPlacementState(HWND hwnd) {
    std::wstring file = GetPlacementFile();
    if (file.empty()) return;
    WINDOWPLACEMENT wp{};
    wp.length = sizeof(wp);
    if (!GetWindowPlacement(hwnd, &wp)) return;
    HANDLE h = CreateFileW(file.c_str(), GENERIC_WRITE, 0, nullptr, CREATE_ALWAYS, FILE_ATTRIBUTE_NORMAL, nullptr);
    if (h != INVALID_HANDLE_VALUE) {
        DWORD written = 0;
        WriteFile(h, &wp, sizeof(wp), &written, nullptr);
        CloseHandle(h);
    }
}

static bool LoadWindowPlacementState(WINDOWPLACEMENT& wpOut) {
    std::wstring file = GetPlacementFile();
    if (file.empty()) return false;
    HANDLE h = CreateFileW(file.c_str(), GENERIC_READ, FILE_SHARE_READ, nullptr, OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL, nullptr);
    if (h == INVALID_HANDLE_VALUE) return false;
    WINDOWPLACEMENT wp{};
    DWORD readBytes = 0;
    BOOL ok = ReadFile(h, &wp, sizeof(wp), &readBytes, nullptr);
    CloseHandle(h);
    if (!ok || readBytes != sizeof(wp) || wp.length != sizeof(wp)) return false;

    // Ensure saved rect is still visible on a currently attached monitor (handles unplugged 2nd monitor safely)
    if (MonitorFromRect(&wp.rcNormalPosition, MONITOR_DEFAULTTONULL) == nullptr) return false;
    int w = wp.rcNormalPosition.right - wp.rcNormalPosition.left;
    int hPx = wp.rcNormalPosition.bottom - wp.rcNormalPosition.top;
    if (w < 400 || hPx < 540) return false;

    if (wp.showCmd == SW_SHOWMINIMIZED) wp.showCmd = SW_SHOWNORMAL;
    wpOut = wp;
    return true;
}

static void ResizeWebView(HWND hwnd) {
    if (!g_controller) return;
    RECT bounds{};
    GetClientRect(hwnd, &bounds);
    g_controller->put_Bounds(bounds);
}

static bool IsAppOrigin(const wchar_t* uri) {
    if (!uri) return false;
    return _wcsnicmp(uri, APP_HOST, wcslen(APP_HOST)) == 0 ||
           _wcsnicmp(uri, L"about:", 6) == 0 ||
           _wcsnicmp(uri, L"data:", 5) == 0;
}

static void InitWebView(HWND hwnd) {
    std::wstring userData = GetUserDataDir();
    HRESULT hr = CreateCoreWebView2EnvironmentWithOptions(
        nullptr,
        userData.empty() ? nullptr : userData.c_str(),
        nullptr,
        Callback<ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler>(
            [hwnd](HRESULT envResult, ICoreWebView2Environment* env) -> HRESULT {
                if (FAILED(envResult) || !env) {
                    int choice = MessageBoxW(
                        hwnd,
                        L"Для запуска Murderthon Codex требуется компонент Microsoft Edge WebView2 Runtime.\n\nОткрыть страницу загрузки Microsoft?",
                        APP_TITLE,
                        MB_YESNO | MB_ICONINFORMATION
                    );
                    if (choice == IDYES) {
                        ShellExecuteW(nullptr, L"open", L"https://go.microsoft.com/fwlink/p/?LinkId=2124703", nullptr, nullptr, SW_SHOWNORMAL);
                    }
                    PostMessageW(hwnd, WM_CLOSE, 0, 0);
                    return envResult;
                }

                env->CreateCoreWebView2Controller(
                    hwnd,
                    Callback<ICoreWebView2CreateCoreWebView2ControllerCompletedHandler>(
                        [hwnd](HRESULT ctrlResult, ICoreWebView2Controller* controller) -> HRESULT {
                            if (FAILED(ctrlResult) || !controller) {
                                return ctrlResult;
                            }

                            g_controller = controller;
                            g_controller->get_CoreWebView2(&g_webview);

                            // Dark graphite background (#151619) so there is zero white flash
                            ComPtr<ICoreWebView2Controller2> ctrl2;
                            if (SUCCEEDED(g_controller.As(&ctrl2)) && ctrl2) {
                                COREWEBVIEW2_COLOR bg{ 255, 21, 22, 25 };
                                ctrl2->put_DefaultBackgroundColor(bg);
                            }

                            // Convenient F5 reload & Ctrl+0 zoom reset inside native app window
                            EventRegistrationToken accelToken{};
                            g_controller->add_AcceleratorKeyPressed(
                                Callback<ICoreWebView2AcceleratorKeyPressedEventHandler>(
                                    [](ICoreWebView2Controller* ctrl, ICoreWebView2AcceleratorKeyPressedEventArgs* args) -> HRESULT {
                                        COREWEBVIEW2_KEY_EVENT_KIND kind{};
                                        UINT key = 0;
                                        if (SUCCEEDED(args->get_KeyEventKind(&kind)) &&
                                            (kind == COREWEBVIEW2_KEY_EVENT_KIND_KEY_DOWN || kind == COREWEBVIEW2_KEY_EVENT_KIND_SYSTEM_KEY_DOWN) &&
                                            SUCCEEDED(args->get_VirtualKey(&key))) {
                                            bool ctrlDown = (GetKeyState(VK_CONTROL) & 0x8000) != 0;
                                            if (key == VK_F5 && g_webview) {
                                                args->put_Handled(TRUE);
                                                g_webview->Reload();
                                            } else if (ctrlDown && (key == '0' || key == VK_NUMPAD0) && ctrl) {
                                                args->put_Handled(TRUE);
                                                ctrl->put_ZoomFactor(1.0);
                                            }
                                        }
                                        return S_OK;
                                    }
                                ).Get(),
                                &accelToken
                            );

                            if (g_webview) {
                                ComPtr<ICoreWebView2Settings> settings;
                                if (SUCCEEDED(g_webview->get_Settings(&settings)) && settings) {
                                    settings->put_IsStatusBarEnabled(FALSE);
                                    settings->put_AreDefaultContextMenusEnabled(TRUE);
                                    settings->put_IsZoomControlEnabled(TRUE);
                                    settings->put_IsBuiltInErrorPageEnabled(TRUE);

                                    ComPtr<ICoreWebView2Settings2> settings2;
                                    if (SUCCEEDED(settings.As(&settings2)) && settings2) {
                                        LPWSTR ua = nullptr;
                                        if (SUCCEEDED(settings2->get_UserAgent(&ua)) && ua) {
                                            std::wstring customUa = std::wstring(ua) + L" MurderthonCodexApp/1.1";
                                            settings2->put_UserAgent(customUa.c_str());
                                            CoTaskMemFree(ua);
                                        }
                                    }
                                }

                                EventRegistrationToken newWinToken{};
                                g_webview->add_NewWindowRequested(
                                    Callback<ICoreWebView2NewWindowRequestedEventHandler>(
                                        [](ICoreWebView2*, ICoreWebView2NewWindowRequestedEventArgs* args) -> HRESULT {
                                            LPWSTR uri = nullptr;
                                            if (SUCCEEDED(args->get_Uri(&uri)) && uri) {
                                                args->put_Handled(TRUE);
                                                ShellExecuteW(nullptr, L"open", uri, nullptr, nullptr, SW_SHOWNORMAL);
                                                CoTaskMemFree(uri);
                                            }
                                            return S_OK;
                                        }
                                    ).Get(),
                                    &newWinToken
                                );

                                EventRegistrationToken navToken{};
                                g_webview->add_NavigationStarting(
                                    Callback<ICoreWebView2NavigationStartingEventHandler>(
                                        [](ICoreWebView2*, ICoreWebView2NavigationStartingEventArgs* args) -> HRESULT {
                                            LPWSTR uri = nullptr;
                                            if (SUCCEEDED(args->get_Uri(&uri)) && uri) {
                                                if (!IsAppOrigin(uri) &&
                                                    (_wcsnicmp(uri, L"https://", 8) == 0 || _wcsnicmp(uri, L"http://", 7) == 0)) {
                                                    args->put_Cancel(TRUE);
                                                    ShellExecuteW(nullptr, L"open", uri, nullptr, nullptr, SW_SHOWNORMAL);
                                                }
                                                CoTaskMemFree(uri);
                                            }
                                            return S_OK;
                                        }
                                    ).Get(),
                                    &navToken
                                );

                                ResizeWebView(hwnd);
                                g_webview->Navigate(APP_URL);
                            }
                            return S_OK;
                        }
                    ).Get()
                );
                return S_OK;
            }
        ).Get()
    );

    if (FAILED(hr)) {
        MessageBoxW(hwnd, L"Не удалось инициализировать WebView2.", APP_TITLE, MB_OK | MB_ICONERROR);
        PostMessageW(hwnd, WM_CLOSE, 0, 0);
    }
}

static LRESULT CALLBACK WndProc(HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam) {
    switch (msg) {
        case WM_SIZE:
            ResizeWebView(hwnd);
            return 0;

        case WM_GETMINMAXINFO: {
            auto* mmi = reinterpret_cast<MINMAXINFO*>(lParam);
            mmi->ptMinTrackSize.x = 400;
            mmi->ptMinTrackSize.y = 540;
            return 0;
        }

        case WM_CLOSE:
            SaveWindowPlacementState(hwnd);
            DestroyWindow(hwnd);
            return 0;

        case WM_DESTROY:
            if (g_controller) {
                g_controller->Close();
                g_controller.Reset();
            }
            g_webview.Reset();
            PostQuitMessage(0);
            return 0;

        default:
            return DefWindowProcW(hwnd, msg, wParam, lParam);
    }
}

int WINAPI wWinMain(HINSTANCE hInstance, HINSTANCE, PWSTR, int nCmdShow) {
    HRESULT coHr = CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED);

    HBRUSH bgBrush = CreateSolidBrush(RGB(21, 22, 25));

    WNDCLASSEXW wc{};
    wc.cbSize = sizeof(wc);
    wc.style = CS_HREDRAW | CS_VREDRAW;
    wc.lpfnWndProc = WndProc;
    wc.hInstance = hInstance;
    wc.hIcon = LoadIconW(hInstance, MAKEINTRESOURCEW(101));
    wc.hIconSm = LoadIconW(hInstance, MAKEINTRESOURCEW(101));
    wc.hCursor = LoadCursorW(nullptr, IDC_ARROW);
    wc.hbrBackground = bgBrush;
    wc.lpszClassName = WND_CLASS;

    if (!RegisterClassExW(&wc)) {
        if (SUCCEEDED(coHr)) CoUninitialize();
        return 1;
    }

    int screenW = GetSystemMetrics(SM_CXSCREEN);
    int screenH = GetSystemMetrics(SM_CYSCREEN);
    int winW = (screenW > 1360) ? 1260 : (screenW - 80);
    int winH = (screenH > 920) ? 860 : (screenH - 80);
    if (winW < 960) winW = 960;
    if (winH < 640) winH = 640;
    int posX = (screenW - winW) / 2;
    int posY = (screenH - winH) / 2;

    HWND hwnd = CreateWindowExW(
        0,
        WND_CLASS,
        APP_TITLE,
        WS_OVERLAPPEDWINDOW,
        posX, posY, winW, winH,
        nullptr, nullptr, hInstance, nullptr
    );

    if (!hwnd) {
        if (SUCCEEDED(coHr)) CoUninitialize();
        return 1;
    }

    // Native Windows 10/11 dark titlebar + graphite caption color (#151619)
    BOOL darkMode = TRUE;
    DwmSetWindowAttribute(hwnd, 20 /* DWMWA_USE_IMMERSIVE_DARK_MODE */, &darkMode, sizeof(darkMode));
    COLORREF captionColor = RGB(21, 22, 25);
    DwmSetWindowAttribute(hwnd, 35 /* DWMWA_CAPTION_COLOR */, &captionColor, sizeof(captionColor));

    WINDOWPLACEMENT savedWp{};
    if (LoadWindowPlacementState(savedWp)) {
        SetWindowPlacement(hwnd, &savedWp);
        ShowWindow(hwnd, savedWp.showCmd);
    } else {
        ShowWindow(hwnd, nCmdShow);
    }
    UpdateWindow(hwnd);

    InitWebView(hwnd);

    MSG msg{};
    while (GetMessageW(&msg, nullptr, 0, 0) > 0) {
        TranslateMessage(&msg);
        DispatchMessageW(&msg);
    }

    DeleteObject(bgBrush);
    if (SUCCEEDED(coHr)) CoUninitialize();
    return static_cast<int>(msg.wParam);
}
