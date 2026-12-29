-keepattributes JavascriptInterface
-keep class io.github.ickykadim.murderthondim.MainActivity$AndroidBridge { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
