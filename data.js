// Murderthon Codex v2 — Полная база данных (снято напрямую из клиента 28.12.2026)
// 8 Выживших (96 талантов) + 10 Масок (120 талантов) = 216 талантов + разборы и лучшие билды.

window.MURDERTHON_DATA = {
  meta: {
    version: "Dead of Winter Update (26.12.2026) · Снято из живого клиента 28.12.2026",
    updatedAt: "28.12.2026",
    promo: "Код SEALEDINAMBER (до 26 янв) → 150 Amber + титул · 1 матч до 8 янв → 500 Amber"
  },

  patchNotes: {
    title: "Dead of Winter Update (26 декабря 2026)",
    subtitle: "Зимний ивент до 17 января 2027, разделение скоростей Масок, Престиж, ранги, боты и ребаланс ролей",
    highlights: [
      {
        title: "Зимний ивент и 4 подарка в матчах",
        items: [
          "50 уровней зимних наград за Орнаменты + второй трек FROSTBOUND (награда на каждом уровне).",
          "Hot Chocolate — Ускорение Выжившему; ускорение слома, подбора и стула Маске.",
          "Blizzard Globe — метель, замедляющая противоположную сторону.",
          "Rudolph's Nose — подсветка противоположной стороны сквозь стены.",
          "Christmas Spirit — +20% валюты на 1 мин и +20% к шансу Выживших слезть со стула."
        ]
      },
      {
        title: "Новые системы, валюта и Престиж",
        items: [
          "Survivor Bots заменяют ливнувших игроков + добавлено переподключение в текущий матч.",
          "Amber — новая валюта на скины Масок и гаджетов (микс Маска / Тело / Оружие, 3 пресета).",
          "Престиж: I Баннер (2.5K) · II Рамка (7.5K) · III Титул (15K) · IV Брелок (25K) · GRAND Скин (50K).",
          "Ранги Grades (Dust → Eldritch, сброс 23-го числа) вместо Кармы + 28 ежедневных миссий.",
          "Бонус: 1 матч до 8 янв = 500 Amber; промокод SEALEDINAMBER (до 26 янв) = 150 Amber + титул."
        ]
      }
    ],
    balanceTable: [
      { area: "Скорость Масок", change: "Две скоростные группы: 115% (Ripe, Fate, Sheol, Jammed, Pierce) и 110% (Slasher, Sin, Lens, Plague, Divide) от бега Выжившего." },
      { area: "Движение Выживших", change: "Бег 19 → 18 studs/s; присед 9 → 10 studs/s; перепрыгивание паллеты на бегу 0.9с → 1.1с (без стопа на приземлении); малые падения не замедляют; зона стана паллеты уменьшена." },
      { area: "Общие правки Масок", change: "Слом паллеты 2.45с; замедление при промахе 1.5с; пинок гена быстрее на 30% (дальность 7 → 5 studs); откат удара 2.2с (без абилок); проход через закрытые венты; Undetectable начинает погони и копит Bloodlust." },
      { area: "Стул и вырывание", change: "Wiggle-скиллчеков 20 → 18 (сброс даёт +25% и сохраняет прогресс). Take a Chance: 3 попытки слезть по 4% (провал -12с, отключено на последнем стуле). Стулья физически твёрдые." },
      { area: "Ворота, Mori и лечение", change: "Ворота открываются за 1.4с (было 3.9с). Маска может сделать Mori последнему лежачему, если остальные на стульях. Hemorrhage больше не откатывает самолечение Аптечкой." }
    ]
  },

  statusEffects: {
    buffs: [
      { name: "Bloodlust", ru: "Жажда крови", desc: "Пассивная анти-луп механика Маски. 3 уровня, каждый набирается раз в 15с погони и даёт +5% Haste (до +15%)." },
      { name: "Endurance", ru: "Стойкость", desc: "1 раз не даёт Выжившему упасть в лежачее состояние (Dying State) от удара." },
      { name: "Haste", ru: "Ускорение", desc: "Временно повышает скорость передвижения." },
      { name: "Undetectable", ru: "Незаметность", desc: "Убирает красное свечение (red stain) и радиус террора Маски на время действия. С 26.12 всё равно начинает погони и копит Bloodlust." }
    ],
    debuffs: [
      { name: "Hindered", ru: "Замедление", desc: "Снижает скорость передвижения. Снимается при переходе в лежачее состояние." },
      { name: "Exhaustion", ru: "Усталость", desc: "Запрещает использовать таланты с механикой Exhaustion, пока не истечёт таймер." },
      { name: "Broken", ru: "Сломан", desc: "Выжившие не могут лечить цель с этим эффектом. Снимается при падении." },
      { name: "Blindness", ru: "Слепота", desc: "Не даёт видеть ауры на время действия. Ауры объектов сил Масок (капканы, фонтаны и т.д.) остаются видимыми." },
      { name: "Claustrophobic", ru: "Клаустрофобия", desc: "Запрещает Выжившему прятаться в шкафах на время действия." },
      { name: "Dread", ru: "Ужас", desc: "Запрещает Выжившему сбежать из матча любым способом (ворота/люк)." },
      { name: "Hemorrhage", ru: "Кровотечение", desc: "Лужи крови появляются на 35% чаще, а прогресс лечения откатывается на 7%/с, когда цель не лечат (с 26.12 не откатывает самолечение Аптечкой). Снимается падением." },
      { name: "Incapacitated", ru: "Обезврежен", desc: "Игрок может только двигаться (нельзя взаимодействовать ни с чем). Снимается падением." },
      { name: "Mangled", ru: "Изувечен", desc: "Лечение цели занимает на 25% больше времени. Паузится в лежачем состоянии, снимается посадкой на стул." },
      { name: "Oblivious", ru: "Забывчивость", desc: "Выживший не слышит радиус террора (сердцебиение) Маски." },
      { name: "Paranoid", ru: "Паранойя", desc: "Принудительно переводит Выжившего в вид от 1-го лица. Таймер паузится при падении, переноске и на стуле." },
      { name: "Vulnerable", ru: "Уязвимость", desc: "Обычная базовая атака Маски мгновенно переводит Выжившего в лежачее состояние (ваншот). Снимается падением." }
    ],
    unique: [
      { name: "Cuffed", ru: "В наручниках (Jammed)", desc: "Длится 40с (меняется талантами), блокирует все действия кроме движения. Союзник снимает за 2с (таймер паузится). Истечение бьёт здорового в раненого, а раненого — в Deep Wound (не валит, если Deep Wound уже есть)." },
      { name: "Lingered", ru: "Заражён вентом (Divide)", desc: "Снижает скорость на 25% и делает близоруким (видно только вблизи) на 9.5с. Сам Divide получает +15% Haste." },
      { name: "Madness", ru: "Безумие (Ripe)", desc: "Вызывает крик, галлюцинации (2 клона), -20 FOV, блокирует использование гаджета и самолечение Аптечкой. Снимается стоя (Think Straight, 6с)." },
      { name: "Wire-Frame", ru: "Дрон слежки (Lens)", desc: "Дрон висит за спиной 45с (меняется талантами), светит ауру Lens первые 5с и режет FOV на 15. Переноска камеры Lens сжигает таймер в 2× быстрее." },
      { name: "Overtime", ru: "Овертайм (Lens)", desc: "Включается на 12.5с после телепорта Glass Cannon: попытка стана паллетой ломает её (но прерывает Overtime и даёт Lens 2с Incapacitated + 60% Hindered), венты за Lens закрываются на 35с, слом быстрее на 50%, подбор на 25% быстрее." }
    ]
  },

  survivors: [
    {
      id: "mechanic",
      name: "Mechanic",
      ru: "Механик",
      favorite: true,
      accent: "#cbd5e1",
      unlock: "Миссия: 1 час починки генераторов",
      role: "Максимальный темп починки + подзарядка гаджетов команды",
      patchTag: "Скиллчеки Toolbox упрощены (-20% Good / +10% курсор)",
      gadget: {
        name: "Toolbox",
        ru: "Ящик с инструментами",
        stats: ["25 зарядов (1/с)", "+40% к ремонту", "Возврат +10 (при ≥50%)", "+1 заряд союзнику за 10"],
        bullets: [
          "Ускоряет ремонт на +40% (до 25 секунд непрерывного использования).",
          "Круговые скиллчеки: зона Good на 20% меньше, курсор на 10% быстрее.",
          "Дочинка генератора с вкладом ≥50% восстанавливает 10 зарядов.",
          "Имея ≥10 зарядов, можно передать союзнику +1 заряд его гаджета (стоит 10 зарядов)."
        ]
      },
      talents: [
        { id: "m_c1r1", col: 1, row: 1, lv: 1, name: "The More The Merrior", tag: "Repair", flags: ["healthy"], desc: "Пока здоров: +4% к ремонту за каждый готовый ген (до +16%)." },
        { id: "m_c1r2", col: 1, row: 2, lv: 5, name: "Lone Mechanic", tag: "Repair", flags: ["healthy"], desc: "Пока здоров: +8% к ремонту, когда чинишь в одиночку." },
        { id: "m_c1r3", col: 1, row: 3, lv: 9, name: "Fix It Before I Mix It", tag: "Repair", flags: [], desc: "В радиусе террора Great-скиллчеки дают +3%, но попасть сложнее." },

        { id: "m_c2r1", col: 2, row: 1, lv: 2, name: "Spot On", tag: "Aura", flags: [], desc: "Ауры всех генераторов дальше 50 studs (цвет = прогресс)." },
        { id: "m_c2r2", col: 2, row: 2, lv: 6, name: "Soul Survivor", tag: "Repair", flags: [], desc: "+8% ремонта за каждый сейв со стула; спас всех → ворота +25%; смерть союзника -2 жетона." },
        { id: "m_c2r3", col: 2, row: 3, lv: 10, name: "Dead Mans Gen", tag: "Repair", flags: [], desc: "Падение в 40 studs от гена блокирует его (разблок при переноске/стуле, снова блок при сбросе)." },

        { id: "m_c3r1", col: 3, row: 1, lv: 3, name: "Quiet Calls", tag: "Repair", flags: [], desc: "Мисс без шума, -2%, ремонт не прерывается; уход после мисса светит тебя Маске на 10с." },
        { id: "m_c3r2", col: 3, row: 2, lv: 7, name: "We're Back Again", tag: "Repair", flags: [], desc: "Старт ремонта в течение 10с после пинка Маской мгновенно возвращает +10%." },
        { id: "m_c3r3", col: 3, row: 3, lv: 11, name: "Hit Em' Right", tag: "Aura", flags: [], desc: "Great-скиллчек светит Маску 3с, но бонус 0.5% вместо 1% и попасть сложнее." },

        { id: "m_c4r1", col: 4, row: 1, lv: 4, name: "Don't Touch!", tag: "Repair", flags: [], desc: "Блокируешь ген на 20с во время ремонта (откат: 20с вне радиуса террора)." },
        { id: "m_c4r2", col: 4, row: 2, lv: 8, name: "I Felt That", tag: "Repair", flags: ["self_hurt"], desc: "Помечаешь ген синим: пинок Маски (пока здоров) даёт +5%, но ранит тебя." },
        { id: "m_c4r3", col: 4, row: 3, lv: 12, name: "Full Focus", tag: "Repair", flags: [], desc: "1 жетон (реген сейвом): +10% ремонта до остановки, но Маска видит ауру, а уход даёт 20% Hindered на 7с." }
      ],
      bestBuild: {
        ids: ["m_c1r2", "m_c2r1", "m_c3r2", "m_c4r1"],
        title: "Максимальный темп без потерь",
        reason: "Постоянные +8% в соло (и +40% от Toolbox), контроль 3-gen через Spot On, возврат +10% после ускоренных пинков Масок (We're Back Again) и 20с блок гена через Don't Touch! без потери здоровья.",
        altTitle: "Разгон в сыгранной пати",
        altIds: ["m_c1r1", "m_c2r2", "m_c3r2", "m_c4r1"],
        altReason: "Если команда не умирает, 2–3 сейва разгоняют Soul Survivor (+16%..+24%) вместе с The More The Merrior (+12%..+16%) — последние гены и ворота (+25%) пролетают мгновенно."
      },
      analysis: {
        playstyle: "Ломай центральный «треугольник» (3-gen) первыми двумя генераторами. Держи 10 зарядов про запас: передать +1 заряд Молотка Мастеру или Вспышки Силовику часто выгоднее, чем дожать пустой ген.",
        matchups: "Силён против медленных/ловушечных Масок (Fate, Divide, Plague). Осторожнее против Pierce (телепорт + Keep It For Later) и Lens (ваншот за мисс скиллчека).",
        mistake: "Не ставь I Felt That вместе с Lone Mechanic или The More The Merrior — потеря здоровья от синего гена сама выключает твои таланты 1-го столбца."
      }
    },

    {
      id: "cloaker",
      name: "Cloaker",
      ru: "Маскировщик",
      favorite: true,
      accent: "#c084fc",
      unlock: "Миссия: сбежать от 10 погонь в шкафу",
      role: "Скрытность, сброс погонь и контроль карты Артефактами",
      patchTag: "6 правок 26.12: бафф Low Battery, 20,000 Volts и Hide & Seek",
      gadget: {
        name: "Stealth-Ploy",
        ru: "Стелс-уловка + Артефакты",
        stats: ["Старт 20% / макс. 100%", "-2%/с актив / +0.5%/с реген", "85% невидимости", "Артефакты: 60 studs"],
        bullets: [
          "Делает на 85% прозрачным и убирает царапины от бега.",
          "Тусклые Артефакты (12с базово, Cloaker быстрее на 25% = 9с; макс. 1 Метка и 1 Благословение, Маска может погасить).",
          "Mark: -7% скорости Маске в 60 studs. Bless: +25% лечения/восстановления союзникам (на самого Cloaker не работает).",
          "Каждый сломанный тотем (любым игроком) даёт +5% к макс. заряду."
        ]
      },
      talents: [
        { id: "c_c1r1", col: 1, row: 1, lv: 1, name: "Silence Thee", tag: "Stealth", flags: [], desc: "Шаги в инвизе бесшумны (выключается ниже 25% заряда)." },
        { id: "c_c1r2", col: 1, row: 2, lv: 5, name: "Swift Decay", tag: "Speed", flags: [], desc: "В инвизе +5% Haste (-1% за сломанный Артефакт), но движение тратит заряд на 50% быстрее." },
        { id: "c_c1r3", col: 1, row: 3, lv: 9, name: "Low Battery", tag: "Aura", flags: [], desc: "При ≤50% заряда: Артефакты +50% быстрее, шкафы +25% быстрее, ауры союзников в инвизе." },

        { id: "c_c2r1", col: 2, row: 1, lv: 2, name: "Hide & Seek", tag: "Aura", flags: [], desc: "Шкафы в 30 studs (белый/жёлтый). Обыск чужого шкафа +25% дольше + Маске 50% Hindered на 3с. В шкафу нет Слепоты и стонов." },
        { id: "c_c2r2", col: 2, row: 2, lv: 6, name: "20,000 Volts", tag: "Gadget", flags: [], desc: "Присед на 50% быстрее (15 studs/s) и 2× реген Stealth-Ploy в приседе; старт 10% вместо 20%." },
        { id: "c_c2r3", col: 2, row: 3, lv: 10, name: "Discreet", tag: "Stealth", flags: ["exhaustion"], desc: "Быстрые шкафы и вентиляции без шума (25с Exhaustion)." },

        { id: "c_c3r1", col: 3, row: 1, lv: 3, name: "All Bark No Bite", tag: "Utility", flags: [], desc: "Радиус Артефактов 80 studs (вместо 60) и +1 Артефакт (6 всего); Метка 5% (вместо 7%), хил -5%." },
        { id: "c_c3r2", col: 3, row: 2, lv: 7, name: "Damage Dealt", tag: "Speed", flags: [], desc: "Слом Артефакта → +27% Haste на 10с (10% при сломе союзником); Метка/Благословение → +12% на 10с." },
        { id: "c_c3r3", col: 3, row: 3, lv: 11, name: "Artifact Of Value", tag: "Aura", flags: [], desc: "Видишь Тусклые Артефакты в 50 studs; союзники видят Благословлённый в радиусе." },

        { id: "c_c4r1", col: 4, row: 1, lv: 4, name: "Ghosted", tag: "Stealth", flags: [], desc: "Стоя неподвижно в инвизе, становишься на 95% невидимым (вместо 85%)." },
        { id: "c_c4r2", col: 4, row: 2, lv: 8, name: "Off The Rail", tag: "Stealth", flags: ["exhaustion"], desc: "В инвизе жми R → фейк-царапины на 20 studs вперёд на 12с (50с Exhaustion)." },
        { id: "c_c4r3", col: 4, row: 3, lv: 12, name: "Medical Cabinet", tag: "Healing", flags: [], desc: "Жетон (макс. 1) за сломанный Артефакт: раненым в шкафу 10с → мгновенное лечение (снимает и Deep Wound)." }
      ],
      bestBuild: {
        ids: ["c_c1r3", "c_c2r2", "c_c3r1", "c_c4r2"],
        title: "Призрак + Контроль 80 studs",
        reason: "20,000 Volts даёт присед 15 studs/s без царапин и двойной реген заряда; Low Battery ускоряет Артефакты на 50% (без перерасхода, как у Swift Decay); All Bark No Bite накрывает почти всю карту 80-studs замедлением Маски, а Off The Rail чисто сбрасывает погоню.",
        altTitle: "Автономный соло-билд (без Медика)",
        altIds: ["c_c1r3", "c_c2r1", "c_c3r2", "c_c4r3"],
        altReason: "Сломал Артефакт → +27% спринта на 10с и жетон Medical Cabinet → быстро (Low Battery) и тихо без стонов (Hide & Seek) вылечился в шкафу за 10с."
      },
      analysis: {
        playstyle: "Включай Stealth-Ploy только после разрыва линии взгляда (за углом/паллетой). В начале матча сразу Пометь (Mark) центральный Артефакт — против 110% Масок замедление ломает их погоню.",
        matchups: "Отличный пик против Divide (рвёт погоню без вентов) и Sin. Опасны Lens (камеры и Wire-Frame светят в инвизе) и Ripe (Безумие блокирует гаджет).",
        mistake: "Не прожимай инвиз в чистом поле под взглядом Маски и не рассчитывай на свой Blessed Artifact — он лечит только союзников, но не тебя."
      }
    },

    {
      id: "medic",
      name: "Medic",
      ru: "Медик",
      favorite: true,
      accent: "#4ade80",
      unlock: "Доступен сразу",
      role: "Удержание темпа команды, быстрый хил и анти-сноуболл",
      patchTag: "Hemorrhage не откатывает самолечение (но Madness Ripe блокирует!)",
      gadget: {
        name: "Medkit",
        ru: "Аптечка",
        stats: ["24 заряда (1/с)", "Самолечение ~9.3с", "Союзники +35%", "Иммун к Hemorrhage на самохиле"],
        bullets: [
          "Открывает самолечение (~9.3с до талантов; хватает на 2 полных самохила с остатком).",
          "Ускоряет лечение союзников на +35%.",
          "С 26.12 Hemorrhage не откатывает прогресс самолечения Аптечкой — можно прерывать и долечивать позже.",
          "Против Ripe: Безумие блокирует самолечение Аптечкой до снятия."
        ]
      },
      talents: [
        { id: "md_c1r1", col: 1, row: 1, lv: 1, name: "Bandage To Take Advantage", tag: "Stealth", flags: [], desc: "Лечение (твоё и союзников) бесшумно, убирает звуки боли во время хила." },
        { id: "md_c1r2", col: 1, row: 2, lv: 5, name: "Steady Hands", tag: "Healing", flags: ["healthy"], desc: "+40% к скорости лечения здоровым, но -20% раненым." },
        { id: "md_c1r3", col: 1, row: 3, lv: 9, name: "Close To Up", tag: "Recovery", flags: [], desc: "Лежачие в 50 studs могут сами подняться (получают Mangled до полного хила/стула/падения)." },

        { id: "md_c2r1", col: 2, row: 1, lv: 2, name: "Wound Tracker", tag: "Aura", flags: [], desc: "Ауры раненых союзников вне погони в течение 30с." },
        { id: "md_c2r2", col: 2, row: 2, lv: 6, name: "Medical Radar", tag: "Aura", flags: [], desc: "Видишь раненых в 75 studs (выключается, если Маска ближе 100 studs)." },
        { id: "md_c2r3", col: 2, row: 3, lv: 10, name: "Blood Trail", tag: "Aura", flags: [], desc: "Раненые союзники видят твою голубую ауру." },

        { id: "md_c3r1", col: 3, row: 1, lv: 3, name: "Tracking Touch", tag: "Aura", flags: [], desc: "Начало лечения показывает Маску на 3с (1 раз за ранение цели)." },
        { id: "md_c3r2", col: 3, row: 2, lv: 7, name: "Emergency Alert", tag: "Aura", flags: [], desc: "При любом ранении союзника видишь ауру Маски 3с." },
        { id: "md_c3r3", col: 3, row: 3, lv: 11, name: "Stop Slugging", tag: "Aura", flags: [], desc: "Пока Маска в 75 studs от лежачего союзника, видишь её ауру." },

        { id: "md_c4r1", col: 4, row: 1, lv: 4, name: "Firemans Carry", tag: "Rescue", flags: [], desc: "Можешь поднять и нести лежачего союзника — он восстанавливается у тебя на плече." },
        { id: "md_c4r2", col: 4, row: 2, lv: 8, name: "Parallel Treatment", tag: "Healing", flags: [], desc: "Леча других раненым, лечишь себя на 70% от этой скорости (до 70% шкалы)." },
        { id: "md_c4r3", col: 4, row: 3, lv: 12, name: "Relapse", tag: "Recovery", flags: [], desc: "Лёжа с ≥25% восстановления встаёшь мгновенно с Broken на 30с, затем падаешь (присед отменяет). 1 раз за стул." }
      ],
      bestBuild: {
        ids: ["md_c1r2", "md_c2r3", "md_c3r2", "md_c4r2"],
        title: "Полевой врач (максимум темпа)",
        reason: "Раненые сами бегут к тебе по Blood Trail; здоровым поднимаешь их за секунды (+40% Steady Hands + 35% Medkit); если тебя ударили — Parallel Treatment бесплатно долечит на 70% и сэкономит заряды; Emergency Alert светит Маску на каждом ударе.",
        altTitle: "Анти-слаг / Анти-туннель",
        altIds: ["md_c1r3", "md_c2r1", "md_c3r3", "md_c4r3"],
        altReason: "Против Sin, Plague и любителей бросать лежачих: Close To Up поднимает союзников в 50 studs без отрыва от гена, а Relapse даёт вторую жизнь самому Медику."
      },
      analysis: {
        playstyle: "Относись к 24 зарядам как к патронам: лечи союзников через Parallel Treatment, оставляя 9–10 зарядов на экстренный эндгейм. Приоритет хила — Механик и Мастер (им важно быть здоровыми ради талантов).",
        matchups: "Мастхэв против Fate (каждый капкан ранит) и Sheol. Главные контрпики — Ripe (Безумие отключает самолечение), Plague (Broken на 45с после фонтана) и Sin (Wound of Exile).",
        mistake: "Не сливай половину Аптечки на самолечение при первом же ударе, если рядом безопасный тиммейт — и не лечись под Безумием Ripe, сначала сними его."
      }
    },

    {
      id: "trapper",
      name: "Trapper",
      ru: "Траппер",
      favorite: false,
      accent: "#fb923c",
      unlock: "Доступен сразу",
      role: "Контроль лупов сферами и ловушки на генераторах",
      patchTag: "100% снято из клиента 28.12",
      gadget: {
        name: "Orb",
        ru: "Сфера (Floor + Blast)",
        stats: ["2 заряда (макс. 2 россыпи)", "7 Floor Orbs: -30% Маске", "Blast Orb: 45с / стан 3с", "+1 заряд за стан паллетой"],
        bullets: [
          "Floor Orbs: бросок 7 сфер (взвод 3с). Маска: 30% Hindered на 3с; Выжившие и Траппер: 15% на 2с.",
          "Удержание T (1.5с, сам -30%) отзывает россыпь со взрывом через 1с: стан Маски 2с + возврат заряда (целый отзыв тоже возвращает заряд).",
          "Blast Orb на генератор (45с): при пинке Маска ослеплена, оглушена на 3с, пинок отменён."
        ]
      },
      talents: [
        { id: "t_c1r1", col: 1, row: 1, lv: 1, name: "Dance Floor", tag: "Gadget", flags: [], desc: "9 напольных сфер вместо 7 и бросок на +12 studs дальше." },
        { id: "t_c1r2", col: 1, row: 2, lv: 5, name: "Tripadation", tag: "Aura", flags: [], desc: "Наступ на Floor Orb или слом Blast Orb светит Маску тебе на 4с, команде на 2с." },
        { id: "t_c1r3", col: 1, row: 3, lv: 9, name: "Burdened", tag: "Utility", flags: [], desc: "Союзников не замедляют твои Floor Orbs, но твоё собственное замедление длится на +0.25с дольше." },

        { id: "t_c2r1", col: 2, row: 1, lv: 2, name: "Quickie Installments", tag: "Gadget", flags: [], desc: "Установка Blast Orb на 75% быстрее, стан длится на +15% дольше." },
        { id: "t_c2r2", col: 2, row: 2, lv: 6, name: "You Seeing What I'm Seeing?", tag: "Aura", flags: [], desc: "Blast Orb светит Маску тебе в 30 studs (+3с при пинке; стакается с Tripadation)." },
        { id: "t_c2r3", col: 2, row: 3, lv: 10, name: "Stack and Smack", tag: "Gadget", flags: [], desc: "Замедление Floor Orb +0.25с; повторные сферы стакают его до 50% и обновляют таймер." },

        { id: "t_c3r1", col: 3, row: 1, lv: 3, name: "More Gunpowder", tag: "Gadget", flags: [], desc: "Стан Blast Orb на +25% дольше, но длительность на гене вдвое короче (22.5с)." },
        { id: "t_c3r2", col: 3, row: 2, lv: 7, name: "Nick of Time", tag: "Repair", flags: [], desc: "После использования гаджета чинишь на +15% быстрее в течение 10с." },
        { id: "t_c3r3", col: 3, row: 3, lv: 11, name: "Cya Later, Alligator", tag: "Chase", flags: [], desc: "Когда нет зарядов гаджета, твои станы паллетами на +20% дольше." },

        { id: "t_c4r1", col: 4, row: 1, lv: 4, name: "I'm In My Prime", tag: "Gadget", flags: [], desc: "Сферы не исчезают при твоём падении, а Floor Orbs взводятся на 50% быстрее (1.5с)." },
        { id: "t_c4r2", col: 4, row: 2, lv: 8, name: "Trappers Haul", tag: "Gadget", flags: [], desc: "Только 1 заряд/россыпь Floor Orbs (реген лишь станом паллетой), но открытые тобой ящики остаются для команды (1 раз на ящик)." },
        { id: "t_c4r3", col: 4, row: 3, lv: 12, name: "Fixing Orb", tag: "Repair", flags: [], desc: "Ген с Blast Orb мигает белым и чинится +5% быстрее; при пинке и стане Маски +15% на время стана. Режет длительность Blast Orb вдвое." }
      ],
      bestBuild: {
        ids: ["t_c1r3", "t_c2r3", "t_c3r2", "t_c4r1"],
        title: "Ловушки прямо в погоне",
        reason: "I'm In My Prime ускоряет взвод сфер вдвое (1.5с), Burdened не мешает союзникам, Stack and Smack тормозит Маску вплоть до 50%, а Nick of Time даёт +15% починки после каждого применения.",
        altTitle: "Анти-пинок генераторов",
        altIds: ["t_c1r2", "t_c2r1", "t_c3r2", "t_c4r3"],
        altReason: "Ставишь Blast Orb на самый горячий ген — быстрый пинок Маски наказывается станом, подсветкой всей команде и +15% к починке."
      },
      analysis: {
        playstyle: "Кидай Floor Orbs в узкие проходы перед началом лупа, а если Маска ушла — отзывай россыпь клавишей T, чтобы не терять заряд. Помни про бесплатный +1 заряд за стан паллетой.",
        matchups: "Жёстко контрит Pierce и Fate (они часто пинают гены → ловят Blast Orb), а 50% замедление ломает 110% Масок (Plague, Divide, Lens).",
        mistake: "Не клади Floor Orbs на пути бегущего союзника без Burdened — ты сам замедлишь тиммейта на 15% и подаришь Маске удар."
      }
    },

    {
      id: "handyman",
      name: "Handyman",
      ru: "Мастер",
      favorite: false,
      accent: "#f59e0b",
      unlock: "Доступен сразу",
      role: "Восстановление паллет и поддержание лупов карты",
      patchTag: "26.12: паллета чинится 1 раз, ремонт 8с, новый талант Ingress",
      gadget: {
        name: "Hammer",
        ru: "Молоток",
        stats: ["2 заряда (КД 15с)", "Ремонт 8с (1 раз на паллету)", "Great +0.5с / Мисс -1с", "0 зарядов → Хрупкая (КД 25с)"],
        bullets: [
          "Восстанавливает сломанную паллету за 8с (круговые скиллчеки). Каждую паллету можно починить лишь 1 раз.",
          "При 0 зарядов ставит жёлтую Хрупкую паллету (ломается сразу при сбросе, стан -20%, КД 25с, мисс сбрасывает прогресс)."
        ]
      },
      talents: [
        { id: "h_c1r1", col: 1, row: 1, lv: 1, name: "Thrown To Pieces", tag: "Chase", flags: [], desc: "Хрупкие паллеты ломаются на 0.35с дольше." },
        { id: "h_c1r2", col: 1, row: 2, lv: 5, name: "Ingress", tag: "Chase", flags: ["healthy"], desc: "Пока здоров: быстрые перепрыгивания паллет на +20% быстрее (КД 30с)." },
        { id: "h_c1r3", col: 1, row: 3, lv: 9, name: "Around The World", tag: "Chase", flags: [], desc: "Хрупкие паллеты +0.7с, но ремонт слышен на всю карту и светит тебя на 5с." },

        { id: "h_c2r1", col: 2, row: 1, lv: 2, name: "Dine & Dash", tag: "Speed", flags: ["exhaustion"], desc: "Перепрыгивание паллеты даёт +27% Haste на 3с (20с Exhaustion)." },
        { id: "h_c2r2", col: 2, row: 2, lv: 6, name: "Slam & Scram", tag: "Speed", flags: ["exhaustion"], desc: "Стан Маски паллетой даёт +27% Haste на 4с (20с Exhaustion)." },
        { id: "h_c2r3", col: 2, row: 3, lv: 10, name: "Planks Of Haste", tag: "Speed", flags: [], desc: "Проход через сломанную паллету даёт +5% Haste на 7с (КД 20с)." },

        { id: "h_c3r1", col: 3, row: 1, lv: 3, name: "As Soon As Possible", tag: "Repair", flags: [], desc: "Ремонт паллет на +35% быстрее вне погони." },
        { id: "h_c3r2", col: 3, row: 2, lv: 7, name: "Shattered To Shambles", tag: "Chase", flags: [], desc: "Хрупкие паллеты ломаются на 0.5с дольше, но ремонт на 35% медленнее." },
        { id: "h_c3r3", col: 3, row: 3, lv: 11, name: "Another Victory For The OG", tag: "Repair", flags: ["exhaustion"], desc: "После стана паллетой следующий ремонт в 2× быстрее (30с Exhaustion)." },

        { id: "h_c4r1", col: 4, row: 1, lv: 4, name: "Yall Ladies Alright?", tag: "Utility", flags: ["exhaustion"], desc: "За 4с поднимает сброшенную паллету обратно (15с Exhaustion даже при отмене)." },
        { id: "h_c4r2", col: 4, row: 2, lv: 8, name: "I'm On A Pallet", tag: "Rescue", flags: [], desc: "Через 1.5с переноски любая стоящая паллета, мимо которой идёт Маска, сама падает на неё." },
        { id: "h_c4r3", col: 4, row: 3, lv: 12, name: "Nailed It!", tag: "Chase", flags: ["exhaustion"], desc: "Мина на сброшенную паллету (макс. 1): при сломе Маска получает 50% Hindered на 5с (30с Exhaustion)." }
      ],
      bestBuild: {
        ids: ["h_c1r2", "h_c2r2", "h_c3r1", "h_c4r2"],
        title: "Лупер без конфликта Exhaustion",
        reason: "As Soon As Possible спасает от долгих 8с починки паллеты; Ingress + Slam & Scram дают мощный отрыв в погоне; I'm On A Pallet не вешает Exhaustion и наказывает за подбор возле паллет.",
        altTitle: "Мина на -50% скорости Маски",
        altIds: ["h_c1r2", "h_c2r3", "h_c3r1", "h_c4r3"],
        altReason: "Nailed It! остаётся единственным Exhaustion в билде и при сломе паллеты вешает на Маску 50% Hindered на 5с — бесплатный переход через полкарты."
      },
      analysis: {
        playstyle: "После нерфа 1 починки на паллету не трать 2 заряда на край карты — восстанавливай только центральные и сейфовые паллеты. Проси +1 заряд у Механика в мидгейме.",
        matchups: "Спасает команду против Sin (рывок ломает паллеты), Sheol (Anything Feels Harm) и Divide (когда венты закрыты). Слабее против Ripe с Stun When? (запрет сброса паллет в 35 studs).",
        mistake: "Не совмещай Dine & Dash / Slam & Scram с Nailed It! или Yall Ladies Alright? — они делят Exhaustion и блокируют друг друга."
      }
    },

    {
      id: "recon",
      name: "Recon",
      ru: "Разведчик",
      favorite: false,
      accent: "#60a5fa",
      unlock: "Доступен сразу",
      role: "Разведка, командный стелс и Слепота на Маску",
      patchTag: "ПОЛНЫЙ РЕВОРК 26.12: 2 режима (RED / BLUE) + 11 талантов",
      gadget: {
        name: "Chip Pinger",
        ru: "Чип-пингер",
        stats: ["2 режима (Q) по 2 заряда", "КД 20с", "RED: Маска 6с", "BLUE: Команда/стелс 10с"],
        bullets: [
          "🔴 RED: показывает Маску всей команде на 6с (3с для Oblivious или против Undetectable Маски).",
          "🔵 BLUE: подсвечивает Выживших и ящики на 10с; союзники в 50 studs не оставляют царапин, крови и стонов.",
          "Ящик с гаджетами даёт +1 заряд обоим режимам; открываешь ящики на 50% быстрее."
        ]
      },
      talents: [
        { id: "r_c1r1", col: 1, row: 1, lv: 1, name: "Bloodsense", tag: "Aura", flags: [], desc: "Если Маска ранит после 15с погони → видишь её 8с, а она получает Blindness на 15с." },
        { id: "r_c1r2", col: 1, row: 2, lv: 5, name: "Calming Sight", tag: "Aura", flags: [], desc: "Выход из погони показывает Маску на 12с (4с раненым), КД 15с." },
        { id: "r_c1r3", col: 1, row: 3, lv: 9, name: "I'm Out Of There", tag: "Speed", flags: [], desc: "Пока Чип-пингер подсвечивает цели → +5% Haste, но КД пингера +5с." },

        { id: "r_c2r1", col: 2, row: 1, lv: 2, name: "Stop Breaking That!", tag: "Aura", flags: [], desc: "Когда Маска что-то ломает → видишь её ауру 5с (КД 45с)." },
        { id: "r_c2r2", col: 2, row: 2, lv: 6, name: "Scratch Ya Later!", tag: "Stealth", flags: [], desc: "Царапины исчезают на 30% быстрее, а подсветка Чип-пингера длится на +2с дольше." },
        { id: "r_c2r3", col: 2, row: 3, lv: 10, name: "I Saw You Vent!", tag: "Aura", flags: [], desc: "Проход Маски через вент показывает её ауру на 6с (КД 25с)." },

        { id: "r_c3r1", col: 3, row: 1, lv: 3, name: "Heads Up", tag: "Aura", flags: ["exhaustion"], desc: "Вход в радиус террора показывает Маску на 4с (30с Exhaustion)." },
        { id: "r_c3r2", col: 3, row: 2, lv: 7, name: "Scared As A Team", tag: "Aura", flags: [], desc: "В радиусе террора видишь ближайшего союзника там же; в 25 studs от него Маска получает Blindness." },
        { id: "r_c3r3", col: 3, row: 3, lv: 11, name: "Frail Trail", tag: "Aura", flags: [], desc: "Пока Маска идёт по твоим царапинам (и 1с после) — видишь её ауру." },

        { id: "r_c4r1", col: 4, row: 1, lv: 4, name: "Take A Break", tag: "Aura", flags: [], desc: "Стой 8с (в приседе на 50% быстрее) → видишь Маску, но она видит тебя до 2с после движения." },
        { id: "r_c4r2", col: 4, row: 2, lv: 8, name: "See The Gear", tag: "Aura", flags: [], desc: "10с ремонта без остановки помечают ген (макс. 1): видишь его ауру, а Маска получает Blindness в 75 studs до пинка/дочинки." },
        { id: "r_c4r3", col: 4, row: 3, lv: 12, name: "Must Be Buggin'", tag: "Aura", flags: [], desc: "Жучок в шкафу (пищит в 35 studs): видишь Маску в 35 studs; Маска обыскивает в 2× быстрее, ломает жучок и видит тебя 10с." }
      ],
      bestBuild: {
        ids: ["r_c1r2", "r_c2r2", "r_c3r2", "r_c4r2"],
        title: "Радар + Тотальная Слепота",
        reason: "0 Exhaustion. Scratch Ya Later! апает оба режима пингера (🔴 8с / 🔵 12с без следов!), Calming Sight светит Маску по 12с, а See The Gear + Scared As A Team держат Маску под постоянной Слепотой.",
        altTitle: "Соло-луп и разрыв погони",
        altIds: ["r_c1r1", "r_c2r2", "r_c3r3", "r_c4r2"],
        altReason: "Frail Trail показывает Маску прямо в погоне по твоим царапинам, а Bloodsense наказывает за удар 8с ауры и 15с Слепоты."
      },
      analysis: {
        playstyle: "Не жми оба режима подряд: RED держи под сейвы и стелс-Масок, а BLUE прожимай при снятии со стула или перебежке к воротам, чтобы стереть следы и стоны всей команде.",
        matchups: "Главный контрпик всех инфо- и стелс-Масок (Ripe, Jammed, Slasher, Lens, Pierce) благодаря Blindness в 75 studs от помеченного гена.",
        mistake: "Не играй в «чистого наблюдателя» без ремонта — без 10с на гене не работает See The Gear, и команда проседает по темпу."
      }
    },

    {
      id: "saboteur",
      name: "Saboteur",
      ru: "Саботажник",
      favorite: false,
      accent: "#f87171",
      unlock: "Доступен сразу",
      role: "Срыв доноса до стульев и быстрые спасения",
      patchTag: "4 заряда, КД 6с; Endurance раненым только при переноске в 25 studs",
      gadget: {
        name: "Wrench",
        ru: "Гаечный ключ",
        stats: ["4 заряда (КД 15с / 6с)", "Стул -30с за 2с", "+20% Haste на 5с", "Сейвы +50% (+75% подвал)"],
        bullets: [
          "Отключает стул на 30с за 2с саботажа и даёт +20% Haste на 5с.",
          "Спасаешь со стульев на +50% быстрее (+75% из подвала).",
          "Саботаж в 25 studs от несущей Маски светит её в 100 studs на 10с; раненым в такой ситуации даёт Endurance.",
          "Падение при саботаже (или в течение 2с) ускоряет восстановление на +30%."
        ]
      },
      talents: [
        { id: "s_c1r1", col: 1, row: 1, lv: 1, name: "Hanging On", tag: "Rescue", flags: [], desc: "Держишься на стуле в 2 раза дольше." },
        { id: "s_c1r2", col: 1, row: 2, lv: 5, name: "Cut The Current", tag: "Rescue", flags: [], desc: "Если несущийся союзник вырвался при сломанном тобой ближайшем стуле → 1 самоснятие (Broken 60с)." },
        { id: "s_c1r3", col: 1, row: 3, lv: 9, name: "Charge Transfer", tag: "Rescue", flags: [], desc: "При спасении со стула можешь обменяться стадиями шока с союзником." },

        { id: "s_c2r1", col: 2, row: 1, lv: 2, name: "Breaker Trip", tag: "Rescue", flags: [], desc: "После твоего освобождения этот стул отключён на 120с." },
        { id: "s_c2r2", col: 2, row: 2, lv: 6, name: "Magnetic Pull", tag: "Rescue", flags: [], desc: "Пока ты в 40 studs от несущей Маски, она получает 15% Hindered." },
        { id: "s_c2r3", col: 2, row: 3, lv: 10, name: "Surge Sprint", tag: "Speed", flags: [], desc: "Спасение со стула даёт тебе и спасённому +27% Haste на 5с (не стакается с пост-хит Haste)." },

        { id: "s_c3r1", col: 3, row: 1, lv: 3, name: "Last Stand", tag: "Rescue", flags: [], desc: "Спасение со стула раненым даёт Endurance на 5с." },
        { id: "s_c3r2", col: 3, row: 2, lv: 7, name: "Morale Boost", tag: "Rescue", flags: [], desc: "Несущийся союзник получает +2 заряда wiggle, пока ты в 40 studs." },
        { id: "s_c3r3", col: 3, row: 3, lv: 11, name: "Silent Liberation", tag: "Stealth", flags: [], desc: "После спасения со стула вы оба не оставляете царапин и луж крови." },

        { id: "s_c4r1", col: 4, row: 1, lv: 4, name: "Special Effects", tag: "Utility", flags: [], desc: "Ремонт гена 1с помечает его; вход в шкаф создаёт на нём ложный шум для Маски." },
        { id: "s_c4r2", col: 4, row: 2, lv: 8, name: "Sorry Not Sorry", tag: "Chase", flags: ["exhaustion"], desc: "3с в шкафу → быстрый выход оглушает Маску перед шкафом на 3с (40с Exhaustion)." },
        { id: "s_c4r3", col: 4, row: 3, lv: 12, name: "Your Own Medicine", tag: "Utility", flags: ["healthy", "exhaustion"], desc: "Здоровым пинаешь вент (шум): если Маска зайдёт в течение 10с, её запирает на 5с (70с Exhaustion)." }
      ],
      bestBuild: {
        ids: ["s_c1r2", "s_c2r2", "s_c3r2", "s_c4r2"],
        title: "Срыв доноса (Анти-стул)",
        reason: "Под новые 18 скиллчеков wiggle комбо Magnetic Pull (-15% скорости несущей Маске) + Morale Boost (+2 заряда wiggle) + 2с Ключ почти гарантируют освобождение союзника и заряжают Cut The Current. Sorry Not Sorry защищает от туннелинга.",
        altTitle: "Спасатель уже со стула (соло)",
        altIds: ["s_c1r1", "s_c2r3", "s_c3r1", "s_c4r2"],
        altReason: "Если Маски редко дают подойти при переноске, связка Surge Sprint (+27% обоим) + Last Stand (5с Endurance раненым) вытаскивает из-под кемпа."
      },
      analysis: {
        playstyle: "Держись в 25–40 studs от погони, чтобы сразу замедлить несущую Маску и спилить целевой стул за 2с. Помни про бонус +75% к скорости снятия в подвале.",
        matchups: "Ломает темп Масок, завязанных на стуле: Pierce (блок 3 генов), Slasher (восстановление Копий) и Sheol (Book of Death). Опасайся Sin с Repent (мгновенная отправка на стул).",
        mistake: "Не ломай стул в упор раненым, если Маска ещё НЕ подняла Выжившего — Endurance теперь работает только при переноске в 25 studs!"
      }
    },

    {
      id: "enforcer",
      name: "Enforcer",
      ru: "Силовик",
      favorite: false,
      accent: "#facc15",
      unlock: "Миссия: 30 мин суммарно в погоне",
      role: "Флэш-сейвы, контр-выпад и агрессивная защита",
      patchTag: "26.12: дальность 24 studs, полная длительность в погоне, запрет Lunge",
      gadget: {
        name: "Headbang",
        ru: "Вспышка",
        stats: ["Макс. 2 заряда (старт 1)", "+1 заряд за 30с на гене", "Дальность 24 studs", "Запрет Lunge при слепоте"],
        bullets: [
          "Ослепляет Маску; пока она ослеплена, не может делать выпад (lunge).",
          "С 26.12 в погоне вспышка длится полную длительность (ранее была половина).",
          "Сбивает подбор союзника при точном тайминге."
        ]
      },
      talents: [
        { id: "e_c1r1", col: 1, row: 1, lv: 1, name: "Enforcing It Down", tag: "Speed", flags: ["exhaustion"], desc: "После падения союзника спринт в течение 10с даёт +27% Haste на 4с (20с Exhaustion)." },
        { id: "e_c1r2", col: 1, row: 2, lv: 5, name: "Get Him Not Me!!!", tag: "Speed", flags: [], desc: "Удар по союзнику в 25 studs даёт тебе +15% Haste на 5с." },
        { id: "e_c1r3", col: 1, row: 3, lv: 9, name: "Miss Me Miss Me", tag: "Speed", flags: [], desc: "Промах базовой атакой Маски в 25 studs даёт +15% Haste на 3с." },

        { id: "e_c2r1", col: 2, row: 1, lv: 2, name: "Chill Its Just A Scratch", tag: "Stealth", flags: [], desc: "Пост-хит ускорение длится на +2с дольше и убирает стоны, кровь и царапины." },
        { id: "e_c2r2", col: 2, row: 2, lv: 6, name: "Gotta Keep It Moving", tag: "Recovery", flags: [], desc: "Лёжа можешь ползти и восстанавливаться одновременно с +25% Haste." },
        { id: "e_c2r3", col: 2, row: 3, lv: 10, name: "Didn't Take The Hit", tag: "Chase", flags: [], desc: "Раненым: если союзника ударили в 30 studs, получаешь Endurance на 15с." },

        { id: "e_c3r1", col: 3, row: 1, lv: 3, name: "Quit Tailing Me", tag: "Speed", flags: [], desc: "+5% Haste в радиусе террора вне погони." },
        { id: "e_c3r2", col: 3, row: 2, lv: 7, name: "Trick Up My Sleeve", tag: "Recovery", flags: [], desc: "При подборе получаешь +1 заряд wiggle за каждые 20% восстановления." },
        { id: "e_c3r3", col: 3, row: 3, lv: 11, name: "What A Fall", tag: "Chase", flags: [], desc: "Падения без задержки и звука; без Exhaustion." },

        { id: "e_c4r1", col: 4, row: 1, lv: 4, name: "Down To Blind", tag: "Gadget", flags: [], desc: "Можно жать гаджет лёжа или на стуле; ползание +25% Haste." },
        { id: "e_c4r2", col: 4, row: 2, lv: 8, name: "Slippin' Away", tag: "Chase", flags: ["exhaustion"], desc: "Раненым на бегу жми активацию → 0.75с Endurance (45с Exhaustion, 1 раз за стул)." },
        { id: "e_c4r3", col: 4, row: 3, lv: 12, name: "Lockin' Locker", tag: "Chase", flags: [], desc: "2с в шкафу с зарядом → минирует шкаф (1 заряд): обыск слепит и станит Маску 2с (4с пустой), выкидывает с Claustrophobic 60с." }
      ],
      bestBuild: {
        ids: ["e_c1r2", "e_c2r1", "e_c3r1", "e_c4r2"],
        title: "Флэш-сейвер и дуэлянт",
        reason: "С дальностью 24 studs критична позиция: Get Him Not Me!!! и Quit Tailing Me без Exhaustion держат тебя вплотную к погоне; Chill Its Just A Scratch выводит из-под фокуса, а Slippin' Away даёт клатч-сейв на реакцию.",
        altTitle: "Сейвы из любых позиций / Этажные карты",
        altIds: ["e_c1r2", "e_c2r3", "e_c3r3", "e_c4r1"],
        altReason: "Didn't Take The Hit (15с Endurance) + What A Fall (без стаггера) + Down To Blind позволяют ослеплять Маску даже будучи сбитым."
      },
      analysis: {
        playstyle: "После 26.12 вспышка в погоне длится полностью и отключает Lunge — слепи Маску прямо перед узким проходом или паллетой, чтобы спокойно пережить погоню, и не забывай копить заряды по 30с на генах.",
        matchups: "Силён против всех 115% M1-Масок (Jammed, Fate, Pierce) и против кемперов у стула. Сложнее против Sheol (карты) и Ripe (Безумие блокирует гаджет).",
        mistake: "Не пытайся светить со старой дистанции 40–50 studs — теперь порог 24 studs, а без замедления Маски уходи сразу в сторону, не беги по прямой."
      }
    }
  ],

  masks: [
    {
      id: "ripe",
      name: "Mask of Ripe",
      ru: "Маска Спелости",
      speed: "115%",
      cost: "Бесплатно",
      diff: "★☆☆☆☆",
      accent: "#f97316",
      role: "Стелс-засады, срыв паллет/вентов и жёсткий контрпик Медика",
      patchTag: "26.12: Безумие режет FOV на 20 и блокирует самохил Аптечкой; реворк Headache Bounce",
      kit: {
        ability: "Ready To Harvest (КД 25с, 25с): плевок кровью (рикошет от стены даёт 20% Hindered на 3с) вешает Madness (25с: крик + 1с блок действий, -20 FOV, 2 клона, аура сквозь стены, блок гаджетов и самолечения Аптечкой; Think Straight 6с с сохранением прогресса). Ломает сброшенные паллеты и стены за 5с.",
        perk: "Stealthy Kid (КД 40с, 20с): Незаметность (Undetectable) на 20с после удара по Выжившему."
      },
      talents: [
        { id: "mr_c1r1", col: 1, row: 1, lv: 1, name: "Coverage", tag: "Ability", flags: [], desc: "Всплеск Ricochet на 25% больше; при зарядке плевка видна дуга и точка взрыва (с рикошетами)." },
        { id: "mr_c1r2", col: 1, row: 2, lv: 5, name: "Stun When?", tag: "Chase", flags: [], desc: "Выжившие с Безумием не могут сбрасывать паллеты в 35 studs от тебя (-5с длительности Безумия)." },
        { id: "mr_c1r3", col: 1, row: 3, lv: 9, name: "Same Pace", tag: "Chase", flags: [], desc: "Пока у Выжившего Безумие, вы оба получаете +10% Haste (-5с длительности Безумия)." },

        { id: "mr_c2r1", col: 2, row: 1, lv: 2, name: "Maddening Sprint", tag: "Ability", flags: [], desc: "Безумие от рикошета +50% дольше; от обычного плевка +20% дольше, но даёт цели +5% Haste." },
        { id: "mr_c2r2", col: 2, row: 2, lv: 6, name: "Sooner Than Later", tag: "Ability", flags: [], desc: "Попадание плевком по Выжившему снижает его КД до 10с." },
        { id: "mr_c2r3", col: 2, row: 3, lv: 10, name: "I'm Not Crazy Right?", tag: "Ability", flags: [], desc: "Попадание плевком также вешает Безумие на ближайшего другого Выжившего в 50 studs." },

        { id: "mr_c3r1", col: 3, row: 1, lv: 3, name: "Music To My Ears", tag: "Utility", flags: [], desc: "Радиус террора больше на 45%, а слышимость твоих шагов вдвое меньше." },
        { id: "mr_c3r2", col: 3, row: 2, lv: 7, name: "Participants When?", tag: "Debuff", flags: [], desc: "В Безумии Выжившие не видят других Выживших; цель рикошета получает Hindered на 1с дольше." },
        { id: "mr_c3r3", col: 3, row: 3, lv: 11, name: "No Vent, No Volume", tag: "Debuff", flags: [], desc: "В Безумии закрытые венты кажутся открытыми, не слышно их закрытие и нельзя быстро залезать в венты." },

        { id: "mr_c4r1", col: 4, row: 1, lv: 4, name: "I Want Your Friend", tag: "Info", flags: [], desc: "Попадание плевком светит ауру самого дальнего Выжившего на 10с, а всем остальным вешает Blindness на 20с (КД 45с)." },
        { id: "mr_c4r2", col: 4, row: 2, lv: 8, name: "Headache Bounce", tag: "Stealth", flags: [], desc: "3-й сгусток (-30% размер) летит к ближайшему видимому Выжившему и переносит на него твой радиус террора на время Безумия. Всё Безумие режет FOV на 20." },
        { id: "mr_c4r3", col: 4, row: 3, lv: 12, name: "Must've Been The Wind", tag: "Stealth", flags: [], desc: "После удара по цели с Безумием ты на 95% невидим для неё 8с (или до атаки), но радиус террора слышен." }
      ],
      bestBuild: {
        ids: ["mr_c1r2", "mr_c2r2", "mr_c3r3", "mr_c4r2"],
        title: "Анти-луп тиран (без паллет и вентов)",
        reason: "Stun When? запрещает цели сбрасывать паллеты в 35 studs, No Vent, No Volume выключает быстрые венты, Sooner Than Later даёт плевок каждые 10с, а Headache Bounce ломает ориентацию всей команды переносом радиуса террора и -20 FOV.",
        altTitle: "Стелс-убийца / Макро-контроль",
        altIds: ["mr_c1r1", "mr_c2r3", "mr_c3r2", "mr_c4r1"],
        altReason: "Coverage помогает бить рикошетами по дуге, I'm Not Crazy Right? заражает сразу двоих, а I Want Your Friend каждые 45с показывает самую дальнюю цель и ослепляет команду."
      },
      analysis: {
        playstyle: "Открывай погоню плевком (со 115% скоростью и Stealthy Kid ты легко сокращаешь дистанцию). Попал — цель без паллет, без быстрых вентов и без гаджета/самолечения.",
        matchups: "Уничтожает Медика (блок самолечения), Cloaker и Enforcer (Безумие отключает гаджеты). Тяжелее против Recon (снимает стелс пингером).",
        mistake: "Не бери Stun When? и Same Pace ради длинного Безумия (они режут его на 5с) — обновляй его каждые 10с через Sooner Than Later."
      }
    },

    {
      id: "fate",
      name: "Mask of Fate",
      ru: "Маска Судьбы",
      speed: "115%",
      cost: "Бесплатно",
      diff: "★★★☆☆",
      accent: "#dc2626",
      role: "Сеть медвежьих капканов и контроль узких переходов",
      patchTag: "26.12: КАЖДЫЙ капкан ранит + можно вытащить любого; реворк Sharp Fangs",
      kit: {
        ability: "Bear Trap (4 в руке + 4 на карте = до 8; без КД установки): капкан ранит и держит 5с (удар валит сразу, можно вытащить любого). Виден след к жертве (+10% Haste по следу); установка/подбор дают +10% Haste на 2с. Обезвреживание — 3с.",
        perk: "Frenzied (КД 30с, 5с): +20% Haste на 5с после посадки Выжившего на стул."
      },
      talents: [
        { id: "mf_c1r1", col: 1, row: 1, lv: 1, name: "Face The Haste", tag: "Chase", flags: [], desc: "Установка или подбор капкана даёт +10% Haste на 2с; всё ускорение от капканов длится на +1с дольше." },
        { id: "mf_c1r2", col: 1, row: 2, lv: 5, name: "Charlies Trap", tag: "Anti-Heal", flags: [], desc: "Раненые Выжившие, попавшие в капкан, получают Hemorrhage на 45с." },
        { id: "mf_c1r3", col: 1, row: 3, lv: 9, name: "Fragile Kick", tag: "Info", flags: [], desc: "45с после пинка гена начавший ремонт даёт шум, получает Vulnerable на 30с и видит тебя 4с (макс. 4 пинка вместо 8)." },

        { id: "mf_c2r1", col: 2, row: 1, lv: 2, name: "Disarmful", tag: "Info", flags: [], desc: "При обезвреживании капкана Выживший получает 15% Hindered и его аура видна (+5с после)." },
        { id: "mf_c2r2", col: 2, row: 2, lv: 6, name: "Crushing Jaw", tag: "Anti-Heal", flags: [], desc: "Раненые Выжившие, попавшие в капкан, получают Mangled до полного лечения." },
        { id: "mf_c2r3", col: 2, row: 3, lv: 10, name: "One Falls Too Many", tag: "Info", flags: [], desc: "Попадание в капкан светит жертву и всех в 50 studs на 5с (союзники рядом получают тревожный сигнал)." },

        { id: "mf_c3r1", col: 3, row: 1, lv: 3, name: "Sharp Fangs", tag: "Debuff", flags: [], desc: "Обезвреживание капкана на +1с дольше и вешает Blindness на 30с." },
        { id: "mf_c3r2", col: 3, row: 2, lv: 7, name: "Mine Is Bigger", tag: "Ability", flags: [], desc: "Капканы на 35% больше, а вырываться из них на +1с дольше." },
        { id: "mf_c3r3", col: 3, row: 3, lv: 11, name: "Fateful Killer", tag: "Ability", flags: [], desc: "Начинаешь матч со ВСЕМИ своими капканами сразу в руке." },

        { id: "mf_c4r1", col: 4, row: 1, lv: 4, name: "Not For Me", tag: "Ability", flags: [], desc: "Свои капканы не оглушают тебя, но всё равно захлопываются и требуют перезарядки." },
        { id: "mf_c4r2", col: 4, row: 2, lv: 8, name: "Paint A Picture", tag: "Stealth", flags: [], desc: "Капканы сливаются с цветом пола и ещё хуже заметны для бегущих Выживших." },
        { id: "mf_c4r3", col: 4, row: 3, lv: 12, name: "No You Didn't", tag: "Ability", flags: [], desc: "+1 жетон за каждые 2 стадии шока у Выживших. Обыск шкафа превращает жетоны в доп. капканы, но из них вырываются на 1с быстрее." }
      ],
      bestBuild: {
        ids: ["mf_c1r1", "mf_c2r1", "mf_c3r3", "mf_c4r2"],
        title: "Мгновенная невидимая паутина",
        reason: "Fateful Killer экономит 30–40с старта (все 6 капканов сразу в руке), Paint A Picture прячет их в текстуру пола, Disarmful наказывает за обезвреживание (аура + 15% Hindered), а Face The Haste ускоряет каждый шаг расстановки.",
        altTitle: "Ваншот-капканы + Анти-ген",
        altIds: ["mf_c1r3", "mf_c2r3", "mf_c3r2", "mf_c4r2"],
        altReason: "Fragile Kick вешает 30с Vulnerable на любого, кто тронул пнутый ген (идеально с ускоренными пинками!), а Mine Is Bigger + Paint A Picture ловят даже на широких проходах."
      },
      analysis: {
        playstyle: "Закрой 3 центральных генератора и слепые выходы из вентов за первые 40 секунд. После баффа 26.12 смело вытаскивай любого попавшегося сразу — даже если он был здоров.",
        matchups: "Карает Handyman и Enforcer на стандартных лупах. Контрится Recon (видит тебя на расстановке) и Механиками, если ты тратишь слишком много времени на сетку без погонь.",
        mistake: "Не ставь капканы по шаблону ровно в центр проёма — смещай их в траву/тень за углом и помни, что с Not For Me они всё равно захлопываются под твоей ногой."
      }
    },

    {
      id: "slasher",
      name: "Mask of Slasher",
      ru: "Маска Слэшера",
      speed: "110%",
      cost: "5 000*",
      diff: "★★★★★",
      accent: "#ef4444",
      role: "Снайперские броски Копьём + скрытная мобильность в Тумане (Omnipresence Evil)",
      patchTag: "26.12: копьё 145 → 180 studs/s, задержка атаки после броска 1.5 → 2с; 100% снято из клиента!",
      kit: {
        ability: "Spear (2 Копья; стул +1 или вытяни с рабочего стула — стул гаснет на 15с, 3 ближайших белые): бросок (дуга после 45 studs, -25% прицел, -35% на 1с, 2с без атаки, сброс Bloodlust) ранит здорового и валит раненого (об стену прибивает на 9с). Пронзённый получает Broken до извлечения (3с, -10% Hindered). • Omnipresence Evil (Q, КД 35с): Туман (Undetectable + 25% Haste, невидим стоя/>71.4 studs, видит светящийся след от ходьбы/бега, сброс Bloodlust; выход 1.5с с 70% Hindered — цели в 40 studs кричат и дают +5% Haste на 10с).",
        perk: "Choir of the Hunted (КД 45с, 5с): посадка на стул заставляет всех остальных Выживших вне шкафов закричать и раскрывает их позицию на 5с."
      },
      talents: [
        { id: "msl_c1r1", col: 1, row: 1, lv: 1, name: "Back Off!", tag: "Ability", flags: [], desc: "Копьё отбрасывает Выживших на 10 studs дальше (стены всё ещё останавливают)." },
        { id: "msl_c1r2", col: 1, row: 2, lv: 5, name: "Around The Corner", tag: "Info", flags: [], desc: "Пока держишь Копьё, видишь ауры всех Выживших в 20 studs (кроме шкафов)." },
        { id: "msl_c1r3", col: 1, row: 3, lv: 9, name: "Losing Sight", tag: "Debuff", flags: [], desc: "Пронзённые Копьём теряют 40° обзора (FOV) за 10с (возвращается за 3с после извлечения)." },

        { id: "msl_c2r1", col: 2, row: 1, lv: 2, name: "In The Shadows", tag: "Stealth", flags: [], desc: "В Тумане Выжившие должны подойти на 30 studs ближе, чтобы увидеть тебя в движении; стоя ты полностью невидим." },
        { id: "msl_c2r2", col: 2, row: 2, lv: 6, name: "Fast & Furious", tag: "Chase", flags: [], desc: "В Тумане получаешь +50% Haste вместо 25%, но КД Тумана на 10с дольше." },
        { id: "msl_c2r3", col: 2, row: 3, lv: 10, name: "Feel Their Presences", tag: "Info", flags: [], desc: "Выжившие, закричавшие при твоём выходе из Тумана, светятся для тебя 10с." },

        { id: "msl_c3r1", col: 3, row: 1, lv: 3, name: "Gesture Of The Drowned", tag: "Info", flags: [], desc: "При промахе Копьём Выжившие в 15 studs от падения кричат, светятся 10с и получают Hemorrhage на 30с (шкафы защищают)." },
        { id: "msl_c3r2", col: 3, row: 2, lv: 7, name: "For My Troubles", tag: "Ability", flags: [], desc: "Посадка на стул восстанавливает сразу 2 Копья вместо 1 (до макс. 2)." },
        { id: "msl_c3r3", col: 3, row: 3, lv: 11, name: "Ready To Scare", tag: "Ability", flags: [], desc: "Взятие Копья в Тумане делает следующий выход из Тумана быстрым действием (включая вент, лестницу, слом стены/паллеты)." },

        { id: "msl_c4r1", col: 4, row: 1, lv: 4, name: "Long Shot For A Big Shot", tag: "Ability", flags: [], desc: "Попадание Копьём с дистанции дальше 75 studs мгновенно валит Выжившего!" },
        { id: "msl_c4r2", col: 4, row: 2, lv: 8, name: "Total Icon", tag: "Chase", flags: [], desc: "Когда нет Копий, выход из Тумана пытается напугать ВСЕХ на карте (+3% Haste за каждого на 10с вместо 5%; присед и шкафы защищают)." },
        { id: "msl_c4r3", col: 4, row: 3, lv: 12, name: "Invincible Husk", tag: "Chase", flags: [], desc: "В Тумане станы вдвое короче, а оглушившая паллета ломается. КД Тумана 30с, но стан с выбиванием из Тумана добавляет +60с КД." }
      ],
      bestBuild: {
        ids: ["msl_c1r2", "msl_c2r2", "msl_c3r2", "msl_c4r1"],
        title: "Снайпер-призрак (Воллхак + Ваншот)",
        reason: "Around The Corner даёт чтение аур в 20 studs через стены при удержании Копья; Fast & Furious даёт дикие +50% Haste в Тумане; For My Troubles мгновенно возвращает оба Копья на стуле; Long Shot For A Big Shot с новой скоростью 180 studs/s превращает дальние прострелы в ваншоты.",
        altTitle: "Давление через Туман и скримеры",
        altIds: ["msl_c1r2", "msl_c2r3", "msl_c3r3", "msl_c4r2"],
        altReason: "Отстреливаешь Копья → вылетаешь из Тумана быстрым действием (Ready To Scare) → Total Icon пугает всю карту, даёт Haste и светит всех закричавших на 10с (Feel Their Presences)."
      },
      analysis: {
        playstyle: "Пользуйся Around The Corner, просто зажимая Копьё на закрытых лупах — ты видишь все манёвры Выжившего сквозь стены. Бросай Копьё на средней/дальней дистанции (180 studs/s), а в упор бей M1.",
        matchups: "Уничтожает открытые карты и любителей прятаться за стенами (Cloaker вне шкафа виден в 20 studs!). Слабее против Saboteur (срыв стула мешает пополнять Копья).",
        mistake: "Не кидай Копьё в упор — после патча 26.12 задержка перед обычной атакой после броска выросла до 2с, и цель легко убежит."
      }
    },

    {
      id: "sin",
      name: "Mask of Sin",
      ru: "Маска Греха",
      speed: "110%",
      cost: "5 000*",
      diff: "★★☆☆☆",
      accent: "#b91c1c",
      role: "Агрессивный рывок с ваншотом, дрифтом и сломом стен/паллет",
      patchTag: "26.12: Дрифт на Shift + слом стен + стан об стену до 65% снижен 2.4с → 1.4с",
      kit: {
        ability: "Mi Dolor (КД 30с, 5с): рывок — мгновенно валит, ломает паллеты и разрушаемые стены, Rush Vent через вентиляции; стан 2.4с в конце (1.4с, если врезался до 65%). Удерживай Shift для Дрифта (резкий поворот).",
        perk: "Piece of a Tombstone (КД 25с, 3с): приземление после падения даёт +15% Haste на 3с."
      },
      talents: [
        { id: "ms_c1r1", col: 1, row: 1, lv: 1, name: "Thorned Symbol", tag: "Chase", flags: [], desc: "Станы паллетами на тебе вдвое короче (если ты не несёшь Выжившего)." },
        { id: "ms_c1r2", col: 1, row: 2, lv: 5, name: "Wound Of Exile", tag: "Anti-Heal", flags: [], desc: "Удар по Выжившему вешает Broken на 30с." },
        { id: "ms_c1r3", col: 1, row: 3, lv: 9, name: "Judgement Reversal", tag: "Chase", flags: [], desc: "Выживший, оглушивший тебя, становится Vulnerable на 25с." },

        { id: "ms_c2r1", col: 2, row: 1, lv: 2, name: "Hollow Pearl", tag: "Ability", flags: [], desc: "Слом паллеты сокращает КД способности на 5с." },
        { id: "ms_c2r2", col: 2, row: 2, lv: 6, name: "Mark Of Bloodletting", tag: "Anti-Heal", flags: [], desc: "Удар по Выжившему вешает Hemorrhage на 60с." },
        { id: "ms_c2r3", col: 2, row: 3, lv: 10, name: "Marble Bead", tag: "Ability", flags: [], desc: "Пауза после окончания способности короче на 0.5с." },

        { id: "ms_c3r1", col: 3, row: 1, lv: 3, name: "Sphere Of The Sacred Smoke", tag: "Ability", flags: [], desc: "Базовый удар без дауна с шансом 50% активирует Piece of A Tombstone после отката (даже на КД)." },
        { id: "ms_c3r2", col: 3, row: 2, lv: 7, name: "Ashen Brand", tag: "Anti-Heal", flags: [], desc: "Удар по Выжившему вешает Mangled на 60с." },
        { id: "ms_c3r3", col: 3, row: 3, lv: 11, name: "Crimson Heart Of A Miura", tag: "Chase", flags: [], desc: "Активация Piece of A Tombstone подсвечивает оружие: следующий выпад на КД длится на +1с дольше." },

        { id: "ms_c4r1", col: 4, row: 1, lv: 4, name: "Lesme's Bell", tag: "Slowdown", flags: [], desc: "+1 жетон за каждый удар (до 8). Даун способностью взрывает самый починенный ген на -5% за жетон (до -40%!)." },
        { id: "ms_c4r2", col: 4, row: 2, lv: 8, name: "Gemino", tag: "Anti-Heal", flags: [], desc: "Broken, Mangled и Hemorrhage длятся на 50% дольше." },
        { id: "ms_c4r3", col: 4, row: 3, lv: 12, name: "Repent", tag: "Utility", flags: ["exhaustion"], desc: "Неся Выжившего, мгновенно телепортируешь его на ближайший стул без стадии шока (80с Exhaustion)." }
      ],
      bestBuild: {
        ids: ["ms_c1r1", "ms_c2r3", "ms_c3r1", "ms_c4r1"],
        title: "Сноуболл + Колокол (-40% гена)",
        reason: "Thorned Symbol (или Judgement Reversal) не даёт тебя тормозить паллетами; Marble Bead режет паузу после рывка на 0.5с; Sphere Of The Sacred Smoke даёт частые проки +15% скорости, а Lesme's Bell при дауне рывком сносит до -40% самого горячего генератора!",
        altTitle: "Анти-Медик (вечный Broken + Mangled)",
        altIds: ["ms_c1r2", "ms_c2r1", "ms_c3r2", "ms_c4r2"],
        altReason: "Wound of Exile + Ashen Brand + Gemino вешают 45с Broken и 90с Mangled с каждого удара, полностью выключая лечение команды."
      },
      analysis: {
        playstyle: "Освой Дрифт (Shift во время Mi Dolor) — теперь можно закручивать рывки за 90° углы и ломать разрушаемые стены. Копи жетоны Lesme's Bell обычными ударами и разряжай их дауном рывка.",
        matchups: "Силён против Механиков (Lesme's Bell + быстрые дауны) и Медиков (Wound of Exile). Против Саботажника можно взять Repent. Неудобны Handyman и Trapper (50% замедление).",
        mistake: "Не жми рывок вслепую в самом конце таймера в стену — до 65% рывка стан всего 1.4с, а позже всё ещё долгий 2.4с."
      }
    },

    {
      id: "lens",
      name: "Mask of Lens",
      ru: "Маска Линзы",
      speed: "110%",
      cost: "5 000*",
      diff: "★★★★★",
      accent: "#38bdf8",
      role: "Камеры наблюдения, телепорты, миражи и режим Overtime",
      patchTag: "26.12: Overtime 10→12.5с + быстрее слом стен; нерф Present; 100% талантов снято из клиента!",
      kit: {
        ability: "Surveillance (до 5 камер: движение 4 studs/s, рывок Shift +10 studs/s на 3с / КД 8с сбивает камеру из рук; скан КД 10с → Wire-Frame 45с, -15 FOV, 5с подсветка, +10% Haste на 8с; в камере Undetectable +2с). • Glass Cannon (КД 10с / 12.5с после телепорта): возврат камеры в 85 studs или телепорт к Wire-Frame (25% замедление 2.5с) + Overtime на 12.5с (паллеты ломаются вместо стана, но прерывают Overtime с 2с Incapacitated + 60% Hindered; венты закрываются на 35с; слом быстрее на 50%; подбор +25%).",
        perk: "Failed Potential (КД 45с, 15с): провал скиллчека → Oblivious + Vulnerable на 15с; -0.5с на скиллчек за каждого Выжившего на том же гене."
      },
      talents: [
        { id: "ml_c1r1", col: 1, row: 1, lv: 1, name: "Left Unchecked", tag: "Info", flags: [], desc: "Шумовое уведомление, когда Выживший выходит из обзора камеры (КД 15с)." },
        { id: "ml_c1r2", col: 1, row: 2, lv: 5, name: "No Lurkers", tag: "Debuff", flags: [], desc: "Выжившие в 75 studs от камеры получают Claustrophobic; цели с Wire-Frame в 50 studs подсвечиваются." },
        { id: "ml_c1r3", col: 1, row: 3, lv: 9, name: "Lead Me Through!", tag: "Info", flags: [], desc: "Царапины целей с Wire-Frame держатся на 35% дольше; переноска камеры снимает Wire-Frame в 1.5× вместо 2×." },

        { id: "ml_c2r1", col: 2, row: 1, lv: 2, name: "Scared To Steal?", tag: "Debuff", flags: [], desc: "Выжившие, несущие твою камеру, получают Paranoid, пока не бросят её." },
        { id: "ml_c2r2", col: 2, row: 2, lv: 6, name: "The Thing Under Your Bed", tag: "Info", flags: [], desc: "Обыск шкафа светит самого дальнего Выжившего на 5с и вешает ему Paranoid на 15с (КД 30с)." },
        { id: "ml_c2r3", col: 2, row: 3, lv: 10, name: "Through The Lens...", tag: "Info", flags: [], desc: "Пока ты в камере, наступ на царапины показывает ауру того, кто их оставил." },

        { id: "ml_c3r1", col: 3, row: 1, lv: 3, name: "Hot Day", tag: "Debuff", flags: [], desc: "Wire-Frame длится на +5с дольше, а раненые с Wire-Frame получают Exhaustion." },
        { id: "ml_c3r2", col: 3, row: 2, lv: 7, name: "Quick Flick", tag: "Chase", flags: [], desc: "Подбор камеры, когда Выживший в 25 studs от неё, даёт +12% Haste на 5с (отключено при Hindered)." },
        { id: "ml_c3r3", col: 3, row: 3, lv: 11, name: "Unclear Visage", tag: "Stealth", flags: [], desc: "Ты Undetectable, пока смотришь через камеру." },

        { id: "ml_c4r1", col: 4, row: 1, lv: 4, name: "Past", tag: "Ability", flags: [], desc: "При выходе из камеры с Выжившим в кадре остаётся его мираж на 12с: удар по миражу возвращает Выжившего обратно в том же состоянии здоровья (+25% Haste на 3с)." },
        { id: "ml_c4r2", col: 4, row: 2, lv: 8, name: "Present", tag: "Ability", flags: [], desc: "Ходячие камеры вдвое быстрее (8 studs/s вместо 4); пока смотришь в камеру, видимые Выжившие получают 15% Hindered (+1с после)." },
        { id: "ml_c4r3", col: 4, row: 3, lv: 12, name: "Future", tag: "Ability", flags: ["exhaustion"], desc: "Shift ставит скрытую 9-studs метку на 50с: пересёкший получает Wire-Frame 15с, а если уже с ним → 15с на телепорт к нему (30с Exhaustion)." }
      ],
      bestBuild: {
        ids: ["ml_c1r2", "ml_c2r2", "ml_c3r1", "ml_c4r3"],
        title: "Тотальная слежка + Телепорт-ловушка",
        reason: "No Lurkers запрещает шкафы в 75 studs и светит Wire-Frame в 50 studs; Hot Day отключает Exhaustion-таланты раненым; The Thing Under Your Bed даёт бесплатный скан дальних целей; Future создаёт невидимые порталы-ловушки на лупах.",
        altTitle: "Контроль миражом (Past)",
        altIds: ["ml_c1r2", "ml_c2r1", "ml_c3r3", "ml_c4r1"],
        altReason: "Unclear Visage прячет присутствие в камерах, а Past позволяет возвращать убегающих Выживших прямо под свой удар."
      },
      analysis: {
        playstyle: "Инфа без ударов не выигрывает: повесил Wire-Frame → сразу конвертируй в телепорт Glass Cannon или прок Overtime (12.5с). Прикрывай камерами 3-gen.",
        matchups: "Сильнейший контрпик Cloaker (Wire-Frame + No Lurkers убивают инвиз и шкафы) и Механиков (Failed Potential наказывает проваленный скиллчек ваншотом). Тяжелее против нового Recon (Blindness в 75 studs).",
        mistake: "Не сиди в камерах по 20 секунд — и уважай паллеты в Overtime (после 26.12 сброс паллеты в Overtime замедляет тебя на 2с)."
      }
    },

    {
      id: "plague",
      name: "Mask of Plague",
      ru: "Маска Чумы",
      speed: "110%",
      cost: "5 000*",
      diff: "★★★☆☆",
      accent: "#22c55e",
      role: "Заражение газом, вечная Забывчивость и бесконечный Bloodlust",
      patchTag: "26.12 ОГРОМНЫЙ БАФФ: перезарядка перка Patient снижена 30с → 0!",
      kit: {
        ability: "Vial Concoction (КД 10с, 4 флакона, перезарядка у фонтанов): газ (10с) вешает Oblivious до очищения (5с, шанс 35%, 3-я попытка гарант; 20с остаток + 15с защита от заражения от союзников). Проход сквозь газ баффает удары на 10с; газ откатывает гены и ломает паллеты (2с стоячую / 10с сброшенную); утопление в фонтане снимает инфекцию и обнуляет wiggle.",
        perk: "Patient (БЕЗ КД с 26.12!): удар по здоровому Выжившему с Oblivious даёт сразу 2 жетона (макс. 2), сохраняющих Bloodlust при потере."
      },
      talents: [
        { id: "mp_c1r1", col: 1, row: 1, lv: 1, name: "Septicemic Plague", tag: "Anti-Heal", flags: [], desc: "Газ также вешает Hemorrhage и Paranoid в погоне, но первое очищение Выжившего всегда успешно." },
        { id: "mp_c1r2", col: 1, row: 2, lv: 5, name: "Resourceful", tag: "Ability", flags: [], desc: "Проход в 10 studs от нового фонтана даёт +1 флакон и продлевает следующий газ до 20с (1 раз на фонтан до перезарядки)." },
        { id: "mp_c1r3", col: 1, row: 3, lv: 9, name: "Pandemic", tag: "Ability", flags: [], desc: "Все Выжившие начинают матч заражёнными; фонтаны заблокированы для всех на первые 90с!" },

        { id: "mp_c2r1", col: 2, row: 1, lv: 2, name: "Hysteria", tag: "Stealth", flags: [], desc: "Если никто не Oblivious, все Выжившие вне твоей погони становятся Oblivious до её конца." },
        { id: "mp_c2r2", col: 2, row: 2, lv: 6, name: "Contagion", tag: "Ability", flags: [], desc: "Пока несёшь Выжившего, все здоровые и раненые в 30 studs заражаются газом." },
        { id: "mp_c2r3", col: 2, row: 3, lv: 10, name: "Septic Fountains", tag: "Anti-Heal", flags: [], desc: "Раненые Выжившие, очистившиеся у фонтана, получают Broken на 45с." },

        { id: "mp_c3r1", col: 3, row: 1, lv: 3, name: "Putrid Odor", tag: "Chase", flags: [], desc: "Внутри газа Выжившие лезут в венты на шаг медленнее (fast → medium, medium → slow)." },
        { id: "mp_c3r2", col: 3, row: 2, lv: 7, name: "Symbol Of Death", tag: "Chase", flags: [], desc: "Пока несёшь Выжившего, Oblivious цели в 30 studs становятся Vulnerable на 30с." },
        { id: "mp_c3r3", col: 3, row: 3, lv: 11, name: "Parting Gift", tag: "Endgame", flags: [], desc: "При запитке ворот все заражаются; уже заражённые становятся Vulnerable до очищения (очищение 12с)." },

        { id: "mp_c4r1", col: 4, row: 1, lv: 4, name: "Fervor", tag: "Chase", flags: [], desc: "С Bloodlust в погоне за Oblivious целью пролезаешь венты на средней скорости вместо медленной." },
        { id: "mp_c4r2", col: 4, row: 2, lv: 8, name: "Ravens Call", tag: "Info", flags: [], desc: "Alt показывает ауры заражённых на 8с (остальные слышат воронов); перезарядка — удар по Выжившему." },
        { id: "mp_c4r3", col: 4, row: 3, lv: 12, name: "Quarantine", tag: "Endgame", flags: [], desc: "Открытие одних ворот блокирует рычаг вторых на 40с (пауза на стуле); заражённые получают Dread — не могут сбежать!" }
      ],
      bestBuild: {
        ids: ["mp_c1r3", "mp_c2r3", "mp_c3r1", "mp_c4r1"],
        title: "Вечный Bloodlust с 1-й секунды",
        reason: "Pandemic заражает всех на первые 90с без фонтанов → с баффнутым Patient (0 КД!) ты сразу копишь вечный Bloodlust; Fervor даёт среднюю скорость в вентах, Putrid Odor режет венты жертвам, а Septic Fountains вешает 45с Broken при очищении.",
        altTitle: "Смертельный эндгейм (без побега)",
        altIds: ["mp_c1r3", "mp_c2r3", "mp_c3r3", "mp_c4r3"],
        altReason: "При запитке ворот Parting Gift делает заражённых ваншотными (очищение 12с!), а Quarantine запрещает им выходить в открытые ворота и блокирует вторые на 40с."
      },
      analysis: {
        playstyle: "После снятия КД с Patient твоя главная задача — держать команду в Oblivious. Тогда даже при 110% базе ты бегаешь с постоянным Bloodlust и пролетаешь венты с Fervor.",
        matchups: "Разрушает команды с Медиком (Septic Fountains = 45с Broken) и агрессивных Саботажников/Силовиков (Symbol of Death / Contagion при переноске).",
        mistake: "Не оставайся с 0 флаконами в мидгейме и не забывай, что с Pandemic фонтаны заблокированы и для тебя первые 90с (держи 4 стартовых флакона с умом)."
      }
    },

    {
      id: "jammed",
      name: "Mask of Jammed",
      ru: "Маска Помех",
      speed: "115%",
      cost: "5 000*",
      diff: "★★★★☆",
      accent: "#06b6d4",
      role: "Наручники (блок всех действий) и скрытные засады",
      patchTag: "26.12: 115% скорость + Undetectable копит Bloodlust + быстрее M1 после промаха наручниками",
      kit: {
        ability: "Cuffs (КД 70с, 40с, 2 заряда): удар надевает наручники (аура в 75 studs; чек даёт 15с Undetectable / 5с при провале; истечение ранит здорового или вешает Deep Wound раненому; снятие 2с с паузой таймера; стан при аресте тратит наручники).",
        perk: "Not In A Hurry: 1.5с неподвижности → Undetectable (держится 7с в движении); вент в стелсе быстрый, но снимает эффект."
      },
      talents: [
        { id: "mj_c1r1", col: 1, row: 1, lv: 1, name: "Clear As Day", tag: "Info", flags: [], desc: "Видишь ауры лежачих Выживших в 75 studs и всех, кто их лечит." },
        { id: "mj_c1r2", col: 1, row: 2, lv: 5, name: "Move It And Lose It", tag: "Anti-Heal", flags: [], desc: "Лежачие восстанавливаются на 6с дольше; при ползании прогресс падает на 3%/с (не ниже 25%)." },
        { id: "mj_c1r3", col: 1, row: 3, lv: 9, name: "Silenced Fall", tag: "Utility", flags: [], desc: "Выжившие в 50 studs не видят ауру лежачего; если он в наручниках — не видят с любой дистанции." },

        { id: "mj_c2r1", col: 2, row: 1, lv: 2, name: "Blinded By Freedom", tag: "Anti-Heal", flags: [], desc: "Когда наручники снимаются или истекают, цель получает Hemorrhage на 25с." },
        { id: "mj_c2r2", col: 2, row: 2, lv: 6, name: "In Dire Needs", tag: "Info", flags: [], desc: "Когда Выживший снимает чужие наручники, видишь ауры раненых из этой пары на 20с." },
        { id: "mj_c2r3", col: 2, row: 3, lv: 10, name: "Altruistic Doom", tag: "Chase", flags: [], desc: "Выживший, снявший чужие наручники, становится Vulnerable на 20с!" },

        { id: "mj_c3r1", col: 3, row: 1, lv: 3, name: "Almost Maximum Security", tag: "Slowdown", flags: [], desc: "Снятие наручников на +5с дольше и со скиллчеками (промах сбрасывает прогресс)." },
        { id: "mj_c3r2", col: 3, row: 2, lv: 7, name: "Free To Go", tag: "Info", flags: [], desc: "Удар по цели в наручниках ломает их, но светит ближайшего Выжившего на 15с (начни погоню → он Vulnerable на 15с)." },
        { id: "mj_c3r3", col: 3, row: 3, lv: 11, name: "Triple Trouble", tag: "Ability", flags: [], desc: "+1 наручники (всего 3), КД короче на 20с (50с вместо 70с), длительность -10с." },

        { id: "mj_c4r1", col: 4, row: 1, lv: 4, name: "Chained Together", tag: "Chase", flags: [], desc: "Удар по Выжившему вешает 20% Hindered на 10с другим Выжившим в 30 studs." },
        { id: "mj_c4r2", col: 4, row: 2, lv: 8, name: "Beat Down", tag: "Anti-Heal", flags: [], desc: "Пни лежачего Выжившего, чтобы обнулить его восстановление и wiggle (1 раз до стула)." },
        { id: "mj_c4r3", col: 4, row: 3, lv: 12, name: "Call It In", tag: "Info", flags: [], desc: "Надев наручники на раненого, видишь ауру ближайшего другого Выжившего на 6с." }
      ],
      bestBuild: {
        ids: ["mj_c1r1", "mj_c2r3", "mj_c3r3", "mj_c4r3"],
        title: "Конвейер наручников и ваншотов",
        reason: "Triple Trouble даёт 3 наручников с КД 50с вместо 70с; надеваешь на раненого → Call It In сразу даёт следующую цель (15с Undetectable теперь копит Bloodlust!); а любой, кто пошёл снимать наручники, ловит 20с ваншот от Altruistic Doom.",
        altTitle: "Максимальное затягивание (Слаг-контроль)",
        altIds: ["mj_c1r2", "mj_c2r2", "mj_c3r1", "mj_c4r2"],
        altReason: "Almost Maximum Security превращает снятие наручников в долгий кошмар со скиллчеками, а Move It And Lose It + Beat Down полностью срывают подъём лежачих."
      },
      analysis: {
        playstyle: "Целься наручниками в Механика, Медика или Саботажника, затем сразу переключайся на вторую цель в 15с стелсе — со 115% скоростью и Bloodlust в Undetectable это смертельно.",
        matchups: "Рвёт несыгранные соло-лобби и команды с Механиком/Медиком (наручники блокируют всё). Слабее против слаженных 4-стаков с Recon.",
        mistake: "Не добивай цель в наручниках сразу, если не играешь через Free To Go — закованный игрок и так выключен из игры и отвлекает второго тиммейта на снятие."
      }
    },

    {
      id: "pierce",
      name: "Mask of Pierce",
      ru: "Маска Пронзания",
      speed: "115%",
      cost: "5 000*",
      diff: "★★★☆☆",
      accent: "#eab308",
      role: "Телепорт по генераторам, взрывной регресс и тотальный макро-контроль",
      patchTag: "26.12: 115% скорость + пинки генов быстрее на 30%",
      kit: {
        ability: "Ground Piercing (КД 20с, старт 20с): телепорт к ЛЮБОМУ генератору на карте, включая завершённые (готовые с белым контуром)! Недочиненный блокируется на 3с.",
        perk: "Broken Knowledge (КД 45с, 25с): посадка на стул блокирует 3 ближайших генератора."
      },
      talents: [
        { id: "mpi_c1r1", col: 1, row: 1, lv: 1, name: "Here And There", tag: "Stealth", flags: [], desc: "Телепорт к генератору убирает твой радиус террора на 7с." },
        { id: "mpi_c1r2", col: 1, row: 2, lv: 5, name: "Keep It For Later", tag: "Slowdown", flags: [], desc: "Пнутые гены белеют: когда ты валишь Выжившего, все помеченные гены взрываются на -10% (макс. 6 пинков вместо 8)." },
        { id: "mpi_c1r3", col: 1, row: 3, lv: 9, name: "Faith", tag: "Endgame", flags: [], desc: "+7% Haste во время End Game Collapse." },

        { id: "mpi_c2r1", col: 2, row: 1, lv: 2, name: "From One To Another", tag: "Info", flags: [], desc: "Пинок гена проверяет ближайший ген: если его чинят, он становится розовым на 5с." },
        { id: "mpi_c2r2", col: 2, row: 2, lv: 6, name: "Late Behind", tag: "Ability", flags: [], desc: "КД телепорта короче на 7с (13с вместо 20с)." },
        { id: "mpi_c2r3", col: 2, row: 3, lv: 10, name: "Can't Hide From Me", tag: "Info", flags: [], desc: "После запитки ворот видишь ауру любого, кто вышел из шкафа, на 5с." },

        { id: "mpi_c3r1", col: 3, row: 1, lv: 3, name: "Hidden Kick", tag: "Stealth", flags: [], desc: "Пинок гена сжимает радиус террора на 25% на 20с." },
        { id: "mpi_c3r2", col: 3, row: 2, lv: 7, name: "Down Bad", tag: "Slowdown", flags: [], desc: "При дауне Выжившего все гены в 60 studs взрываются и теряют -7.5% прогресса." },
        { id: "mpi_c3r3", col: 3, row: 3, lv: 11, name: "Gone But Not Out", tag: "Endgame", flags: [], desc: "В эндгейме, пока ты дальше 100 studs от ворот (>50% открытия), они теряют 0.5с прогресса каждую секунду." },

        { id: "mpi_c4r1", col: 4, row: 1, lv: 4, name: "Does He Know?", tag: "Stealth", flags: [], desc: "Звук твоего телепорта слышен только в пределах 12 studs." },
        { id: "mpi_c4r2", col: 4, row: 2, lv: 8, name: "Sheer Heart Attack", tag: "Debuff", flags: [], desc: "Выжившие в 25 studs от точки телепорта получают Incapacitated на 20с (макс. 6 пинков вместо 8)." },
        { id: "mpi_c4r3", col: 4, row: 3, lv: 12, name: "We're Missing Someone", tag: "Endgame", flags: [], desc: "При открытых воротах посадка на стул блокирует выход на 40с." }
      ],
      bestBuild: {
        ids: ["mpi_c1r2", "mpi_c2r2", "mpi_c3r2", "mpi_c4r2"],
        title: "Разрушитель генераторов (-17.5% за даун)",
        reason: "Keep It For Later + Down Bad при каждом дауне сносят до -17.5% с пнутых генов; Late Behind даёт телепорт каждые 13с (к любому гену, даже готовому!); Sheer Heart Attack вешает 20с Incapacitated на всех у гена.",
        altTitle: "Стелс-телепорт (засады на генах)",
        altIds: ["mpi_c1r1", "mpi_c2r1", "mpi_c3r2", "mpi_c4r1"],
        altReason: "From One To Another подсвечивает следующий активный ген розовым → ты бесшумно (12 studs Does He Know?) телепортируешься туда без радиуса террора (Here And There)."
      },
      analysis: {
        playstyle: "Не гоняйся за одним сильным лупером 60 секунд — пни его ген, забери хит и телепортируйся на другой край карты. После каждого стула Broken Knowledge даёт 25с покоя на 3 ближайших генах.",
        matchups: "Главный ночной кошмар Механиков (сжигает весь их темп). Осторожнее с Trapper (Blast Orb на гене) и Saboteur (срыв стула = нет Broken Knowledge).",
        mistake: "Не расходуй все 6 пинков (с Keep It For Later / Sheer Heart Attack) на пустые гены — пинай только гены с заметным прогрессом."
      }
    },

    {
      id: "sheol",
      name: "Mask of Sheol",
      ru: "Маска Шеола",
      speed: "115%",
      cost: "5 000*",
      diff: "★★☆☆☆",
      accent: "#d946ef",
      role: "Дальние взрывные карты, слом паллет и массовый Vulnerable",
      patchTag: "26.12: 115% скорость; Killing Card можно увернуться; Godspeed 50%→30%",
      kit: {
        ability: "Heavenly Harm (3 карты, без КД, фитиль 2с, угол до 15°): ранят здоровых и вешают Deep Wound раненым; прямое попадание по цели даёт мини-ускорение и +4 studs радиуса. 1 жетон за даун → карта за 30с.",
        perk: "Book Of Death (КД 45с, 10с): после посадки на стул все остальные Выжившие должны двигаться 10с, иначе их аура раскрыта."
      },
      talents: [
        { id: "msh_c1r1", col: 1, row: 1, lv: 1, name: "Bigger Boom", tag: "Ability", flags: [], desc: "Взрыв карт шире на 5 studs, но срабатывает на 0.5с позже." },
        { id: "msh_c1r2", col: 1, row: 2, lv: 5, name: "Bone Breaking Swings", tag: "Anti-Heal", flags: [], desc: "При 0 жетонах способности базовые атаки вешают Mangled на 30с." },
        { id: "msh_c1r3", col: 1, row: 3, lv: 9, name: "Anything Feels Harm", tag: "Ability", flags: [], desc: "Взрывы карт ломают сброшенные паллеты!" },

        { id: "msh_c2r1", col: 2, row: 1, lv: 2, name: "Waiter One More Please!", tag: "Ability", flags: [], desc: "+1 жетон способности каждый раз, когда завершается генератор." },
        { id: "msh_c2r2", col: 2, row: 2, lv: 6, name: "Broken By The Blade", tag: "Anti-Heal", flags: [], desc: "При ровно 1 жетоне базовые атаки вешают Broken на 20с." },
        { id: "msh_c2r3", col: 2, row: 3, lv: 10, name: "Steady", tag: "Stealth", flags: [], desc: "Пока карта наготове, у тебя нет радиуса террора, но ты на 15% медленнее (держится 3с после)." },

        { id: "msh_c3r1", col: 3, row: 1, lv: 3, name: "This Might Aswell Be A Firework", tag: "Ability", flags: [], desc: "Радиус взрыва растёт на +1 stud за каждые 5 studs полёта, но задержка +0.25с." },
        { id: "msh_c3r2", col: 3, row: 2, lv: 7, name: "Takin' That Back", tag: "Ability", flags: [], desc: "+1 жетон способности за каждого Выжившего, по которому попала карта." },
        { id: "msh_c3r3", col: 3, row: 3, lv: 11, name: "Godspeed", tag: "Chase", flags: [], desc: "Нахождение внутри собственного взрыва карты даёт +30% скорости на 3с." },

        { id: "msh_c4r1", col: 4, row: 1, lv: 4, name: "I'll Break It Again!", tag: "Slowdown", flags: [], desc: "Взрыв способности снимает -10% прогресса с генераторов." },
        { id: "msh_c4r2", col: 4, row: 2, lv: 8, name: "For Red...", tag: "Chase", flags: [], desc: "Достижение 3 жетонов делает ВСЕХ Выживших Vulnerable на 30с (даун здорового тратит все жетоны)." },
        { id: "msh_c4r3", col: 4, row: 3, lv: 12, name: "Killing Card", tag: "Ability", flags: [], desc: "Карты летят вращаясь (можно увернуться), но сразу валят раненых (даже сквозь Endurance)." }
      ],
      bestBuild: {
        ids: ["msh_c1r3", "msh_c2r1", "msh_c3r2", "msh_c4r1"],
        title: "Бесконечные карты (Слом паллет + Регресс)",
        reason: "Takin' That Back + Waiter One More Please! гарантируют постоянный запас карт; Anything Feels Harm ломает паллеты прямо в погоне без траты 2.45с; I'll Break It Again! сбивает -10% с генов на дистанции.",
        altTitle: "Ваншот-взрыв всей команды (For Red...)",
        altIds: ["msh_c1r3", "msh_c2r1", "msh_c3r2", "msh_c4r2"],
        altReason: "Попал картой по двоим или завершился ген → мгновенно 3 жетона → 30с Vulnerable на всю карту при твоей 115% скорости!"
      },
      analysis: {
        playstyle: "Бросай карты в заблокированные анимации (перепрыгивание паллеты, вент, снятие со стула) и добивай со 115% скоростью. При Anything Feels Harm паллеты перестают спасать команду.",
        matchups: "Карает Handyman (ломает паллеты картами) и кучкующихся Выживших. Сложнее на ультра-тесных закрытых коридорах без линии прострела.",
        mistake: "Не оставайся с пустой рукой из-за бесполезных дальних бросков — без Takin' That Back и карт ты превращаешься в обычную M1-Маску."
      }
    },

    {
      id: "divide",
      name: "Mask of Divide",
      ru: "Маска Разделения",
      speed: "110%",
      cost: "5 000*",
      diff: "★★★★☆",
      accent: "#9333ea",
      role: "Полное отключение вентиляций, близорукость и Паранойя",
      patchTag: "26.12: Lingering вешает близорукость + Маски ходят через закрытые венты; нерф Hiding Your Hate",
      kit: {
        ability: "Isolate (КД 20с, 2.5с): закрывает вент в 75 studs. • Lingering (КД 40с, 40с / 30с с Hiding Your Hate; каст на закрытый вент открывает его): Выживший получает Lingered на 9.5с (25% Hindered + близорукость); Divide получает +15% Haste на 9.5с (5.5с с Hiding Your Hate).",
        perk: "Reset Ventilation (КД 90с, 30с): когда Выжившего лечат, все венты закрываются на 30с (можно открыть вручную)."
      },
      talents: [
        { id: "mdv_c1r1", col: 1, row: 1, lv: 1, name: "Rattling Cage", tag: "Ability", flags: [], desc: "После удара следующий Isolate закрывает вент на +1.5с дольше." },
        { id: "mdv_c1r2", col: 1, row: 2, lv: 5, name: "Rattling Daze", tag: "Debuff", flags: [], desc: "После удара следующий Выживший, поймавший Lingering, получает Paranoid на 30с." },
        { id: "mdv_c1r3", col: 1, row: 3, lv: 9, name: "Magic Always Wins", tag: "Debuff", flags: [], desc: "Посадка на стул вешает Paranoid на 40с всем Выжившим в 50 studs." },

        { id: "mdv_c2r1", col: 2, row: 1, lv: 2, name: "Keep It Shut!", tag: "Ability", flags: [], desc: "Isolate закрывает вент на +1с дольше." },
        { id: "mdv_c2r2", col: 2, row: 2, lv: 6, name: "Im Gonna Catch Ya", tag: "Chase", flags: [], desc: "Когда Выживший ловит Lingering, ты получаешь +15% Haste на 3с, а его Lingering длится на +4с дольше." },
        { id: "mdv_c2r3", col: 2, row: 3, lv: 10, name: "Scared Of Skulls", tag: "Debuff", flags: [], desc: "Удар по Выжившему вешает ему Paranoid на 20с." },

        { id: "mdv_c3r1", col: 3, row: 1, lv: 3, name: "Inverse Skill Check", tag: "Debuff", flags: [], desc: "Каждый Great-скиллчек ремонта копит 5с Paranoid (до 60с) — срабатывает, когда Выживший уходит от гена." },
        { id: "mdv_c3r2", col: 3, row: 2, lv: 7, name: "Hold Your Horses", tag: "Chase", flags: [], desc: "Применение Isolate на вент вешает 20% Hindered на 3с всем Выжившим в 15 studs от него!" },
        { id: "mdv_c3r3", col: 3, row: 3, lv: 11, name: "Venting Motion", tag: "Info", flags: [], desc: "Проход Выжившего через вент светит его ауру на 6с (повторно на нём только после твоего удара)." },

        { id: "mdv_c4r1", col: 4, row: 1, lv: 4, name: "Lingering Fear", tag: "Ability", flags: [], desc: "Удар по цели с Lingering снимает его и перекидывает остаток времени на ВСЕХ остальных живых Выживших." },
        { id: "mdv_c4r2", col: 4, row: 2, lv: 8, name: "Sleight Of Hand", tag: "Ability", flags: [], desc: "+1 жетон за каждый готовый ген: каждый жетон режет КД способностей на -1с и каст на -0.25с (до 0.25с)." },
        { id: "mdv_c4r3", col: 4, row: 3, lv: 12, name: "Hiding Your Hate", tag: "Stealth", flags: [], desc: "Проход через вент с Lingering даёт Undetectable на 12с (Haste короче на 4с, Lingering 30с вместо 40с, КД 50с вместо 40с)." }
      ],
      bestBuild: {
        ids: ["mdv_c1r2", "mdv_c2r2", "mdv_c3r2", "mdv_c4r1"],
        title: "Кошмар вентиляций (Замедление + Цепной Lingering)",
        reason: "Hold Your Horses гарантирует удар на любом закрытом венте (-20% скорости в 15 studs!), Im Gonna Catch Ya продлевает замедление + близорукость до 12с и ускоряет тебя на +15%, а удар перекидывает этот дебафф на ВСЮ команду (Lingering Fear) вместе с 30с Паранойи!",
        altTitle: "Эндгейм-пулемёт (Sleight Of Hand)",
        altIds: ["mdv_c1r2", "mdv_c2r2", "mdv_c3r2", "mdv_c4r2"],
        altReason: "К 3–4-му генератору Sleight Of Hand делает каст вентов почти мгновенным (0.25с) и постоянно режет КД."
      },
      analysis: {
        playstyle: "Не закрывай венты заранее впустую — байти Выжившего добежать до вента и лови на Hold Your Horses (-20% Hindered!). Помни, что с 26.12 ты сам проходишь сквозь закрытые венты.",
        matchups: "Уничтожает любителей вентов и карты вроде West Park. Наименее зависимы от вентов Cloaker (инвиз) и Handyman (паллеты).",
        mistake: "Не трать весь матч на закидывание пустых вентов Lingering — если Выжившие перестали ими пользоваться, просто дави M1 и паллеты, ты уже отнял их главный ресурс."
      }
    }
  ]
};
