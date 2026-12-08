/* =====================================================================
   YSTU International Student Guide - данные
   Все факты хранятся здесь. RU/EN - объекты с ключами.
   lastChecked - дата последней ручной проверки источника.
   Правило: если данных нет - пишем пустую строку, UI покажет подсказку.
   ===================================================================== */

const APP_INFO = {
  name: {
    ru: "Гид иностранного студента ЯГТУ",
    en: "YSTU International Student Guide"
  },
  university: {
    ru: "Ярославский государственный технический университет",
    en: "Yaroslavl State Technical University"
  },
  mainAddress: {
    ru: "Московский проспект, 88",
    en: "Moskovsky prospekt, 88"
  },
  mainCoords: [57.5872, 39.8550], // Parking side
  lastChecked: "2026-12-08"
};

const SECTIONS = {
  map:     { ru: "Карта",     en: "Map" },
  contact: { ru: "Связь",     en: "Contact" },
  phrases: { ru: "Фразы",     en: "Phrases" },
  docs:    { ru: "Документы", en: "Documents" }
};

const UI = {
  call:         { ru: "Позвонить", en: "Call" },
  write:        { ru: "Написать", en: "Write" },
  copy:         { ru: "Скопировать", en: "Copy" },
  copied:       { ru: "Скопировано", en: "Copied" },
  route:        { ru: "Маршрут", en: "Route" },
  phone:        { ru: "Телефон", en: "Phone" },
  address:      { ru: "Адрес", en: "Address" },
  hours:        { ru: "Часы работы", en: "Working hours" },
  website:      { ru: "Сайт", en: "Website" },
  speak:        { ru: "Озвучить", en: "Play" },
  stop:         { ru: "Остановить", en: "Stop" },
  close:        { ru: "Закрыть", en: "Close" },
  all:          { ru: "Все", en: "All" },
  filters:      { ru: "Фильтры", en: "Filters" },
  places:       { ru: "Места", en: "Places" },
  search:       { ru: "Поиск по названию или адресу", en: "Search by name or address" },
  noResults:    { ru: "Ничего не найдено", en: "Nothing found" },
  backToMap:    { ru: "Вернуться к карте", en: "Back to map" },
  showList:     { ru: "Показать список", en: "Show list" },
  hideList:     { ru: "Скрыть список", en: "Hide list" },
  reset:        { ru: "Сбросить", en: "Reset" },
  emergency:    { ru: "Экстренный номер", en: "Emergency number" },
  checked:      { ru: "Проверено", en: "Checked" },
  askOffice:    { ru: "Уточните в каб. Г-216", en: "Please check with office G-216" },
  askOfficeNote:{ ru: "В справочнике нет этих данных. Обратитесь в Управление международной деятельности.", en: "This guide has no data on this. Please contact the International Relations Office." },
  language:     { ru: "Язык", en: "Language" },
  openHours:    { ru: "Открыто", en: "Open" },
  loadingRoute: { ru: "Строим маршрут…", en: "Building route…" },
  routeReady:   { ru: "Маршрут готов", en: "Route is ready" },
  distance:     { ru: "Расстояние: ", en: "Distance: " },
  walkTime:     { ru: "время пешком", en: "walking time" },
  min:          { ru: "мин", en: "min" },
  share:        { ru: "Ссылка", en: "Link" },
  copyFailed:   { ru: "Не удалось скопировать", en: "Copy failed" },
  speechUnsupported: { ru: "Озвучка недоступна", en: "Speech is unavailable" },
  geolocationFallback: { ru: "Маршрут построен от главного корпуса", en: "Route built from the main building" },
  unverified:   { ru: "Что ещё не проверено", en: "What is still unverified" },
  documents:    { ru: "Документы", en: "Documents" }
};

const MAP_CATEGORIES = {
  study:    { ru: "Учёба",      en: "Study",      color: "#1f6fb2" },
  dorm:     { ru: "Общежития",  en: "Dormitories", color: "#c2410c" },
  shop:     { ru: "Магазины",   en: "Shops",      color: "#028a0f" },
  pharmacy: { ru: "Аптеки",     en: "Pharmacies", color: "#0b7285" },
  hospital: { ru: "Больницы",   en: "Hospitals",  color: "#e03131" },
  bank:     { ru: "Банки",      en: "Banks",      color: "#6a4fa3" }
};

const LANGUAGES = [
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" }
];

/* Точки карты. Координаты и POI — OpenStreetMap; телефоны — официальный сайт ЯГТУ. */
const MAP_POINTS = [
  /* Учёба */
  {
    id: "ystu-main",
    cat: "study",
    coords: [57.586817, 39.855440],
    name: { ru: "ЯГТУ, главный корпус (корпус Г)", en: "YSTU main building (Building G)" },
    address: { ru: "Московский проспект, 88", en: "Moskovsky prospekt, 88" },
    phone: "+7 (4852) 44-66-05",
    website: "https://www.ystu.ru/",
    lastChecked: "2026-12-08"
  },
  {
    id: "ystu-a",
    cat: "study",
    coords: [57.588013, 39.856013],
    name: { ru: "ЯГТУ, корпус А", en: "YSTU Building A" },
    address: { ru: "Московский проспект, 84", en: "Moskovsky prospekt, 84" },
    lastChecked: "2026-12-08"
  },
  {
    id: "ystu-d",
    cat: "study",
    coords: [57.586819, 39.854071],
    name: { ru: "ЯГТУ, корпус Д", en: "YSTU Building D" },
    address: { ru: "Московский проспект, 88А", en: "Moskovsky prospekt, 88A" },
    lastChecked: "2026-12-08"
  },
  {
    id: "ystu-b",
    cat: "study",
    coords: [57.584538, 39.862406],
    name: { ru: "ЯГТУ, корпус В", en: "YSTU Building B" },
    address: { ru: "улица Кривова, 38", en: "ul. Krivova, 38" },
    lastChecked: "2026-12-08"
  },
  {
    id: "ystu-s",
    cat: "study",
    coords: [57.585011, 39.861277],
    name: { ru: "ЯГТУ, корпус С", en: "YSTU Building S" },
    address: { ru: "улица Кривова, 40", en: "ul. Krivova, 40" },
    lastChecked: "2026-12-08"
  },

  /* Общежития */
  {
    id: "dorm-1",
    cat: "dorm",
    coords: [57.589965, 39.856945],
    name: { ru: "Общежитие №1", en: "Dormitory No. 1" },
    address: { ru: "ул. Гагарина, 1а", en: "ul. Gagarina, 1a" },
    phone: "+7 (4852) 44-02-49",
    lastChecked: "2026-12-08"
  },
  {
    id: "dorm-2",
    cat: "dorm",
    coords: [57.589681, 39.855007],
    name: { ru: "Общежитие №2", en: "Dormitory No. 2" },
    address: { ru: "ул. Гагарина, 3", en: "ul. Gagarina, 3" },
    phone: "+7 (4852) 44-02-33",
    lastChecked: "2026-12-08"
  },
  {
    id: "dorm-3",
    cat: "dorm",
    coords: [57.589648, 39.855724],
    name: { ru: "Общежитие №3", en: "Dormitory No. 3" },
    address: { ru: "ул. Гагарина, 1", en: "ul. Gagarina, 1" },
    phone: "+7 (4852) 44-02-39",
    lastChecked: "2026-12-08"
  },
  {
    id: "dorm-5",
    cat: "dorm",
    coords: [57.589987, 39.851149],
    name: { ru: "Общежитие №5", en: "Dormitory No. 5" },
    address: { ru: "ул. Гагарина, 11", en: "ul. Gagarina, 11" },
    lastChecked: "2026-12-08"
  },
  {
    id: "dorm-office",
    cat: "dorm",
    coords: [57.589987, 39.851149],
    name: { ru: "Управление общежитиями", en: "Dormitory Office" },
    address: { ru: "Общежитие №5, помещение 1022", en: "Dormitory No. 5, room 1022" },
    lastChecked: "2026-12-08"
  },

  /* Магазины */
  {
    id: "magnit-main",
    cat: "shop",
    coords: [57.5852876, 39.8547153],
    name: { ru: "Магнит", en: "Magnit" },
    type: { ru: "Супермаркет", en: "Supermarket" },
    lastChecked: "2026-12-08"
  },
  {
    id: "fasol",
    cat: "shop",
    coords: [57.5896757, 39.8549545],
    name: { ru: "Фасоль", en: "Fasol" },
    type: { ru: "Магазин у дома", en: "Convenience store" },
    hours: "Mo-Su 08:00-23:00",
    phone: "+7 800 7001077",
    website: "https://myfasol.ru/",
    lastChecked: "2026-12-08"
  },
  {
    id: "produkty",
    cat: "shop",
    coords: [57.5880080, 39.8595252],
    name: { ru: "Продукты", en: "Produkty" },
    type: { ru: "Магазин у дома", en: "Convenience store" },
    lastChecked: "2026-12-08"
  },
  {
    id: "magnit-super",
    cat: "shop",
    coords: [57.5898835, 39.8604496],
    name: { ru: "Магнит", en: "Magnit" },
    type: { ru: "Супермаркет", en: "Supermarket" },
    lastChecked: "2026-12-08"
  },
  {
    id: "gamma",
    cat: "shop",
    coords: [57.5846424, 39.8562475],
    name: { ru: "Гамма", en: "Gamma" },
    type: { ru: "Универмаг", en: "Department store" },
    address: { ru: "Московский проспект, 153", en: "Moskovsky prospekt, 153" },
    lastChecked: "2026-12-08"
  },
  {
    id: "bristol",
    cat: "shop",
    coords: [57.5861918, 39.8637647],
    name: { ru: "Бристоль", en: "Bristol" },
    type: { ru: "Магазин у дома", en: "Convenience store" },
    address: { ru: "ул. Короленко, 30А", en: "ul. Korolenko, 30A" },
    hours: "09:00-21:00",
    lastChecked: "2026-12-08"
  },

  /* Аптеки */
  {
    id: "ph-april",
    cat: "pharmacy",
    coords: [57.5845998, 39.8570345],
    name: { ru: "Апрель", en: "April" },
    address: { ru: "ул. Кривова, 57", en: "ul. Krivova, 57" },
    lastChecked: "2026-12-08"
  },
  {
    id: "ph-trika",
    cat: "pharmacy",
    coords: [57.5884458, 39.8592043],
    name: { ru: "Трика 24 часа", en: "Trika 24 hours" },
    lastChecked: "2026-12-08"
  },
  {
    id: "ph-panacea",
    cat: "pharmacy",
    coords: [57.5897612, 39.8603190],
    name: { ru: "Панацея", en: "Panacea" },
    lastChecked: "2026-12-08"
  },
  {
    id: "ph-stolichki",
    cat: "pharmacy",
    coords: [57.5901957, 39.8613955],
    name: { ru: "Столички", en: "Stolichki" },
    address: { ru: "ул. Гагарина, 43", en: "ul. Gagarina, 43" },
    hours: "Mo-Su 08:00-21:00",
    phone: "+7 (4852) 63-71-41",
    website: "https://stolichki.ru/",
    lastChecked: "2026-12-08"
  },

  /* Больницы / клиники */
  {
    id: "clinic-10",
    cat: "hospital",
    coords: [57.5889880, 39.8442902],
    name: { ru: "Поликлиника КБ №10", en: "Polyclinic of Clinical Hospital No. 10" },
    lastChecked: "2026-12-08"
  },
  {
    id: "msch-npz",
    cat: "hospital",
    coords: [57.588668, 39.844467],
    name: { ru: "Медсанчасть НПЗ", en: "NPZ Medical Unit" },
    address: { ru: "ул. Гагарина, 12", en: "ul. Gagarina, 12" },
    lastChecked: "2026-12-08"
  },
  {
    id: "lab-kdl",
    cat: "hospital",
    coords: [57.5884968, 39.8592836],
    name: { ru: "KDL, лаборатория", en: "KDL laboratory" },
    type: { ru: "Лаборатория анализов", en: "Medical laboratory" },
    lastChecked: "2026-12-08"
  },

  /* Банки */
  {
    id: "bank-sber",
    cat: "bank",
    coords: [57.5839961, 39.8555528],
    name: { ru: "Сбербанк", en: "Sberbank" },
    hours: "Mo-Fr 08:30-18:30; Sa 09:00-17:00; Su 10:00-15:00",
    lastChecked: "2026-12-08"
  },
  {
    id: "bank-sovcom",
    cat: "bank",
    coords: [57.5839435, 39.8553548],
    name: { ru: "Совкомбанк", en: "Sovcombank" },
    lastChecked: "2026-12-08"
  },
  {
    id: "bank-vtb",
    cat: "bank",
    coords: [57.5891246, 39.8592237],
    name: { ru: "ВТБ", en: "VTB" },
    hours: "Mo-Fr 10:00-19:00",
    phone: "+7 800 1002424",
    website: "https://www.vtb.ru/",
    lastChecked: "2026-12-08"
  }
];

/* Контакты Управления международной деятельности — проверено на ystu.ru */
const CONTACT = {
  title: { ru: "Управление международной деятельности", en: "International Relations Office" },
  address: { ru: "Московский проспект, 88, каб. Г-216", en: "Moskovsky prospekt, 88, office G-216" },
  phone: "+7 (4852) 44-66-05",
  email: "balaleikinada@ystu.ru",
  email2: "simonovaa@ystu.ru",
  hours: { ru: "Пн–Пт: 09:00–17:00; Сб, Вс — выходной", en: "Mon–Fri: 09:00–17:00; Sat, Sun — closed" },
  coords: [57.586817, 39.855440],
  lastChecked: "2026-12-08"
};

/* Регистрация после заселения (проверено: памятка студенту ЯГТУ) */
const REGISTRATION = {
  title: { ru: "Регистрация после заселения", en: "Registration after check-in" },
  address: { ru: "Главный корпус, каб. Г-103 (Управление по безопасности)", en: "Main building, office G-103 (Security Office)" },
  phone: "+7 (4852) 40-21-65",
  phoneMobile: "8-902-333-30-07",
  note: {
    ru: "После заселения сдайте паспорт заведующей общежитием или в управление по безопасности (каб. Г-103) для оформления временной регистрации.",
    en: "After check-in, hand your passport to the dormitory manager or to the Security Office (G-103) for temporary registration."
  },
  lastChecked: "2026-12-08"
};

const EMERGENCY = {
  number: "112",
  title: { ru: "Единый номер экстренных служб", en: "Unified emergency number" },
  note: { ru: "Пожарная охрана, полиция, скорая помощь, газовая служба.", en: "Fire, police, ambulance, gas service." }
};

/* Фразы: русский текст, транскрипция (латиницей), перевод, озвучка по кнопке. */
const PHRASES = [
  {
    id: "study",
    title: { ru: "Учёба", en: "Study" },
    items: [
      { ru: "Где находится аудитория?", tr: "Gde nakhoditsya auditoriya?", en: "Where is the classroom?" },
      { ru: "Когда начинается занятие?", tr: "Kogda nachinayetsya zanyatiye?", en: "When does the class start?" },
      { ru: "Можно посмотреть расписание?", tr: "Mozhno posmotret raspisaniye?", en: "Can I see the timetable?" },
      { ru: "Я не понял. Повторите, пожалуйста.", tr: "Ya ne ponyal. Povtorite, pozhaluysta.", en: "I didn't understand. Please repeat." }
    ]
  },
  {
    id: "dorm",
    title: { ru: "Общежитие", en: "Dormitory" },
    items: [
      { ru: "Кто администратор общежития?", tr: "Kto administrator obshchezhitiya?", en: "Who is the dormitory administrator?" },
      { ru: "У меня не работает свет.", tr: "U menya ne rabotayet svet.", en: "My light doesn't work." },
      { ru: "Мне нужна помощь.", tr: "Mne nuzhna pomoshch.", en: "I need help." }
    ]
  },
  {
    id: "shop",
    title: { ru: "Магазин", en: "Shop" },
    items: [
      { ru: "Где ближайший магазин?", tr: "Gde blizhayshiy magazin?", en: "Where is the nearest shop?" },
      { ru: "Сколько это стоит?", tr: "Skolko eto stoit?", en: "How much does it cost?" },
      { ru: "Можно картой?", tr: "Mozhno kartoy?", en: "Can I pay by card?" }
    ]
  },
  {
    id: "transport",
    title: { ru: "Транспорт", en: "Transport" },
    items: [
      { ru: "Как доехать до главного корпуса?", tr: "Kak doyekhat do glavnogo korpusa?", en: "How do I get to the main building?" },
      { ru: "Где остановка автобуса?", tr: "Gde ostanovka avtobusa?", en: "Where is the bus stop?" },
      { ru: "Мне нужен билет.", tr: "Mne nuzhen bilet.", en: "I need a ticket." }
    ]
  },
  {
    id: "doctor",
    title: { ru: "Врач", en: "Doctor" },
    items: [
      { ru: "Мне нужен врач.", tr: "Mne nuzhen vrach.", en: "I need a doctor." },
      { ru: "Вызовите скорую помощь.", tr: "Vyzoite skoruyu pomoshch.", en: "Call an ambulance." },
      { ru: "У меня болит голова.", tr: "U menya bolit golova.", en: "I have a headache." }
    ]
  },
  {
    id: "documents",
    title: { ru: "Документы", en: "Documents" },
    items: [
      { ru: "Где оформить документы?", tr: "Gde oformit dokumenty?", en: "Where do I process documents?" },
      { ru: "Мне нужна справка.", tr: "Mne nuzhna spravka.", en: "I need a certificate." },
      { ru: "Вот мой паспорт.", tr: "Vot moy pasport.", en: "Here is my passport." }
    ]
  },
  {
    id: "emergency",
    title: { ru: "Экстренные ситуации", en: "Emergencies" },
    items: [
      { ru: "Помогите!", tr: "Pomogite!", en: "Help!" },
      { ru: "Вызовите полицию!", tr: "Vyzoite politsiyu!", en: "Call the police!" },
      { ru: "Я потерял паспорт.", tr: "Ya poteryal pasport.", en: "I lost my passport." }
    ]
  }
];

/* Документы. Данные — с официального сайта ЯГТУ (ystu.ru).
   Пустое поле => UI покажет «Уточните в каб. Г-216». */
const DOCS = [
  {
    id: "migration",
    title: { ru: "Миграционный учёт", en: "Migration registration" },
    summary: {
      ru: "После заселения в общежитие нужно оформить временную регистрацию по месту проживания.",
      en: "After moving into the dormitory, you need to register at your place of residence."
    },
    fields: [
      { label: { ru: "Где", en: "Where" }, value: { ru: "Главный корпус, каб. Г-103 (Управление по безопасности)", en: "Main building, office G-103 (Security Office)" } },
      { label: { ru: "Телефон", en: "Phone" }, value: { ru: "+7 (4852) 40-21-65", en: "+7 (4852) 40-21-65" } }
    ],
    note: {
      ru: "Сдайте паспорт заведующей общежитием или в каб. Г-103 для оформления временной регистрации в полиции.",
      en: "Hand your passport to the dormitory manager or to office G-103 for temporary registration with the police."
    },
    lastChecked: "2026-12-08"
  },
  {
    id: "visa",
    title: { ru: "Виза", en: "Visa" },
    summary: {
      ru: "По вопросам визы и её продления обращайтесь в Управление международной деятельности.",
      en: "For visa and visa extension, contact the International Relations Office."
    },
    fields: [
      { label: { ru: "Кабинет", en: "Office" }, value: { ru: "Г-216, Московский пр., 88", en: "G-216, Moskovsky pr., 88" } },
      { label: { ru: "Телефон", en: "Phone" }, value: { ru: "+7 (4852) 44-66-05", en: "+7 (4852) 44-66-05" } },
      { label: { ru: "Сроки и документы", en: "Deadlines and documents" }, value: { ru: "", en: "" } }
    ],
    lastChecked: "2026-12-08"
  },
  {
    id: "medical",
    title: { ru: "Медосмотр", en: "Medical check-up" },
    summary: {
      ru: "Обязательный медицинский осмотр для иностранных граждан. Приблизительно в течение 90 суток с момента прибытия (уточните актуальный срок в каб. Г-216).",
      en: "Mandatory medical examination for foreign citizens. Approximately within 90 days of arrival (please confirm the current deadline with office G-216)."
    },
    steps: [
      { ru: "Центр СПИД: пр. Октября, 71 — заключение и анализ на ВИЧ.", en: "AIDS Centre: pr. Oktyabrya, 71 — certificate and HIV test." },
      { ru: "Кожно-венерологический диспансер: Тутаевское шоссе, 95А — кровь на сифилис, мазок.", en: "Skin and venereal dispensary: Tutaevskoye shosse, 95A — syphilis blood test, smear." },
      { ru: "Туберкулёзная больница: ул. Собинова, 24 (ФЛГ) и 43 (фтизиатр).", en: "Tuberculosis hospital: ul. Sobinova, 24 (X-ray) and 43 (phthisiologist)." },
      { ru: "Центр СПИД: пр. Октября, 71 — итоговое заключение.", en: "AIDS Centre: pr. Oktyabrya, 71 — final certificate." },
      { ru: "Наркологическая больница: пр. Октября, 59 — психиатр-нарколог.", en: "Narcology hospital: pr. Oktyabrya, 59 — psychiatrist-narcologist." },
      { ru: "Миграционный центр: Полушкина Роща, 16, стр. 51 — дактилоскопия.", en: "Migration Centre: Polushkina Roshcha, 16, bld. 51 — fingerprinting." }
    ],
    fields: [
      { label: { ru: "Что взять", en: "What to bring" }, value: { ru: "Паспорт, нотариально заверенный перевод, копия страницы с фото, документ о регистрации в Ярославской области.", en: "Passport, notarised translation, copy of the photo page, proof of registration in Yaroslavl region." } }
    ],
    lastChecked: "2026-12-08"
  },
  {
    id: "fingerprint",
    title: { ru: "Дактилоскопия", en: "Fingerprinting" },
    summary: {
      ru: "Проходит в Многофункциональном миграционном центре (ММЦ).",
      en: "Done at the Multifunctional Migration Centre (MMC)."
    },
    fields: [
      { label: { ru: "Адрес", en: "Address" }, value: { ru: "г. Ярославль, Полушкина Роща, 16, стр. 51", en: "Yaroslavl, Polushkina Roshcha, 16, bld. 51" } },
      { label: { ru: "Приём", en: "Reception" }, value: { ru: "Пн, Вт, Ср, Пт: 9:00–13:00, 14:00–18:00", en: "Mon, Tue, Wed, Fri: 9:00–13:00, 14:00–18:00" } },
      { label: { ru: "Выдача карты", en: "Card issue" }, value: { ru: "Четверг: 12:00–13:00", en: "Thursday: 12:00–13:00" } }
    ],
    lastChecked: "2026-12-08"
  },
  {
    id: "policy",
    title: { ru: "Полис", en: "Insurance policy" },
    summary: {
      ru: "Для поступления требуется полис добровольного медицинского страхования (ДМС).",
      en: "A voluntary health insurance (VHI) policy is required for admission."
    },
    fields: [
      { label: { ru: "Как оформить", en: "How to apply" }, value: { ru: "", en: "" } },
      { label: { ru: "Контакты", en: "Contacts" }, value: { ru: "Г-216, тел. +7 (4852) 44-66-05", en: "G-216, tel. +7 (4852) 44-66-05" } }
    ],
    lastChecked: "2026-12-08"
  },
  {
    id: "dorm-docs",
    title: { ru: "Общежитие", en: "Dormitory" },
    summary: {
      ru: "Заселение проходит в Общежитии №5 (ул. Гагарина, 11, помещение 1022).",
      en: "Check-in takes place at Dormitory No. 5 (ul. Gagarina, 11, room 1022)."
    },
    fields: [
      { label: { ru: "Что предъявить", en: "What to present" }, value: { ru: "Паспорт; 2 фото (3×4); медицинская справка У-086 с ФЛГ (не старше 1 месяца); банковская карта «МИР».", en: "Passport; 2 photos (3×4); medical certificate form U-086 with chest X-ray (issued within 1 month); MIR bank card." } },
      { label: { ru: "Оплата", en: "Payment" }, value: { ru: "Начисляется 15-го числа каждого месяца.", en: "Charged on the 15th of each month." } }
    ],
    lastChecked: "2026-12-08"
  }
];

/* Данные, которые НЕ удалось подтвердить и нужно проверить вручную. */
const UNVERIFIED = [
  { ru: "Точные телефоны общежитий №1, №2, №3 — из задания; на сайте ЯГТУ найдены не все. У №5 отдельный номер не указан (есть только адрес).", en: "Exact phones of dormitories 1-3 come from the brief; not all found on the YSTU site. Dormitory 5 has no separate phone (address only)." },
  { ru: "Адрес Гагарина, 11 в OSM помечен как отель «Космос», а не общежитие. Координата взята по адресу, требует проверки на местности.", en: "The address Gagarina 11 is tagged in OSM as the Kosmos hotel, not a dormitory. Coordinates taken by address; verify on site." },
  { ru: "Часы работы и телефоны магазинов, аптек и банков — из OpenStreetMap и могут меняться. Проверяйте на месте.", en: "Opening hours and phones of shops, pharmacies and banks come from OpenStreetMap and may change. Check on site." },
  { ru: "Срок медосмотра (90 суток) и перечень шагов — по данным сайта ЯГТУ; уточните актуальность в каб. Г-216.", en: "The medical check-up deadline (90 days) and step list are from the YSTU site; confirm current details with office G-216." },
  { ru: "Порядок получения полиса ДМС и его стоимость в справочнике не указаны.", en: "How to obtain the VHI policy and its cost are not specified in this guide." },
  { ru: "Сроки оформления визы и точный список документов — уточните в каб. Г-216.", en: "Visa deadlines and the exact document list — confirm with office G-216." }
];
