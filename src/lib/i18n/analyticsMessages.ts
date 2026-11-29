import type { AppLocale } from "./config";

export interface AnalyticsMessages {
  readonly title: string;
  readonly prompt: string;
  readonly allow: string;
  readonly decline: string;
  readonly settings: string;
  readonly allowVisitorId: string;
  readonly privacySignal: string;
  readonly retryIdentity: string;
  readonly errors: {
    readonly storage: string;
    readonly policy: string;
    readonly identity: string;
  };
}

const ANALYTICS_MESSAGES: Readonly<Record<AppLocale, AnalyticsMessages>> = {
  en: {
    title: "Website analytics",
    prompt: "Allow a visitor ID so Nentaf can measure return visits in this browser?",
    allow: "Allow",
    decline: "Decline",
    settings: "Analytics settings",
    allowVisitorId: "Allow a visitor ID",
    privacySignal: "Your browser privacy signal pauses analytics.",
    retryIdentity: "Retry visitor ID",
    errors: {
      storage: "This browser could not save or read your settings. Analytics is paused on this page.",
      policy: "Website analytics is paused while the visitor policy is unavailable.",
      identity: "Could not create a visitor ID.",
    },
  },
  es: {
    title: "Analítica del sitio web",
    prompt: "¿Permitir un identificador de visitante para que Nentaf pueda medir las visitas repetidas desde este navegador?",
    allow: "Permitir",
    decline: "Rechazar",
    settings: "Ajustes de analítica",
    allowVisitorId: "Permitir un identificador de visitante",
    privacySignal: "La señal de privacidad de tu navegador pausa la analítica.",
    retryIdentity: "Volver a intentar crear un identificador",
    errors: {
      storage: "El navegador no pudo guardar o leer tus ajustes. La analítica está en pausa en esta página.",
      policy: "La analítica del sitio web está en pausa mientras no esté disponible la política para visitantes.",
      identity: "No se pudo crear un identificador de visitante.",
    },
  },
  ru: {
    title: "Аналитика сайта",
    prompt: "Разрешить идентификатор посетителя, чтобы Nentaf мог учитывать повторные посещения из этого браузера?",
    allow: "Разрешить",
    decline: "Отклонить",
    settings: "Настройки аналитики",
    allowVisitorId: "Разрешить идентификатор посетителя",
    privacySignal: "Сигнал конфиденциальности вашего браузера приостанавливает аналитику.",
    retryIdentity: "Повторить создание идентификатора",
    errors: {
      storage: "Браузер не смог сохранить или прочитать ваши настройки. Аналитика на этой странице приостановлена.",
      policy: "Аналитика сайта приостановлена, пока недоступны правила для посетителей.",
      identity: "Не удалось создать идентификатор посетителя.",
    },
  },
  uk: {
    title: "Аналітика сайту",
    prompt: "Дозволити ідентифікатор відвідувача, щоб Nentaf міг враховувати повторні відвідування з цього браузера?",
    allow: "Дозволити",
    decline: "Відхилити",
    settings: "Налаштування аналітики",
    allowVisitorId: "Дозволити ідентифікатор відвідувача",
    privacySignal: "Сигнал конфіденційності вашого браузера призупиняє аналітику.",
    retryIdentity: "Повторити створення ідентифікатора",
    errors: {
      storage: "Браузер не зміг зберегти або прочитати ваші налаштування. Аналітику на цій сторінці призупинено.",
      policy: "Аналітику сайту призупинено, поки правила для відвідувачів недоступні.",
      identity: "Не вдалося створити ідентифікатор відвідувача.",
    },
  },
  fa: {
    title: "تحلیل بازدیدهای وب‌سایت",
    prompt: "اجازه می‌دهید Nentaf از شناسهٔ بازدیدکننده برای سنجش بازدیدهای دوباره با این مرورگر استفاده کند؟",
    allow: "اجازه می‌دهم",
    decline: "اجازه نمی‌دهم",
    settings: "تنظیمات تحلیل بازدیدها",
    allowVisitorId: "اجازهٔ استفاده از شناسهٔ بازدیدکننده",
    privacySignal: "سیگنال حریم خصوصی مرورگر شما تحلیل بازدیدها را متوقف می‌کند.",
    retryIdentity: "تلاش دوباره برای ایجاد شناسه",
    errors: {
      storage: "مرورگر نتوانست تنظیمات شما را ذخیره یا بخواند. تحلیل بازدیدها در این صفحه موقتاً متوقف شده است.",
      policy: "تا زمانی که سیاست مربوط به بازدیدکنندگان در دسترس نباشد، تحلیل بازدیدهای وب‌سایت متوقف می‌ماند.",
      identity: "شناسهٔ بازدیدکننده ایجاد نشد.",
    },
  },
  zh: {
    title: "网站分析",
    prompt: "是否允许使用访客标识符，以便 Nentaf 统计通过此浏览器再次访问的情况？",
    allow: "允许",
    decline: "拒绝",
    settings: "分析设置",
    allowVisitorId: "允许使用访客标识符",
    privacySignal: "你的浏览器发出了隐私信号，网站分析已暂停。",
    retryIdentity: "重试创建访客标识符",
    errors: {
      storage: "此浏览器无法保存或读取你的设置。此页面的分析已暂停。",
      policy: "访客策略暂不可用，网站分析已暂停。",
      identity: "无法创建访客标识符。",
    },
  },
  ar: {
    title: "تحليلات الموقع",
    prompt: "هل تسمح باستخدام معرّف زائر ليتمكن Nentaf من قياس الزيارات المتكررة من هذا المتصفح؟",
    allow: "سماح",
    decline: "رفض",
    settings: "إعدادات التحليلات",
    allowVisitorId: "السماح باستخدام معرّف زائر",
    privacySignal: "تم إيقاف التحليلات مؤقتًا بسبب إشارة الخصوصية في متصفحك.",
    retryIdentity: "إعادة محاولة إنشاء معرّف زائر",
    errors: {
      storage: "تعذّر على هذا المتصفح حفظ إعداداتك أو قراءتها. تم إيقاف التحليلات مؤقتًا على هذه الصفحة.",
      policy: "تحليلات الموقع متوقفة مؤقتًا ما دامت سياسة الزوار غير متاحة.",
      identity: "تعذّر إنشاء معرّف زائر.",
    },
  },
  he: {
    title: "ניתוח שימוש באתר",
    prompt: "האם לאפשר שימוש במזהה מבקר כדי ש-Nentaf יוכל למדוד ביקורים חוזרים מדפדפן זה?",
    allow: "אישור",
    decline: "סירוב",
    settings: "הגדרות ניתוח שימוש",
    allowVisitorId: "לאפשר שימוש במזהה מבקר",
    privacySignal: "אות הפרטיות של הדפדפן משהה את ניתוח השימוש באתר.",
    retryIdentity: "לנסות שוב ליצור מזהה מבקר",
    errors: {
      storage: "הדפדפן לא הצליח לשמור או לקרוא את ההגדרות שלך. ניתוח השימוש בדף זה מושהה.",
      policy: "ניתוח השימוש באתר מושהה כל עוד המדיניות למבקרים אינה זמינה.",
      identity: "לא ניתן היה ליצור מזהה מבקר.",
    },
  },
  de: {
    title: "Website-Analyse",
    prompt: "Eine Besucher-ID erlauben, damit Nentaf wiederholte Besuche mit diesem Browser messen kann?",
    allow: "Erlauben",
    decline: "Ablehnen",
    settings: "Analyse-Einstellungen",
    allowVisitorId: "Besucher-ID erlauben",
    privacySignal: "Das Datenschutzsignal deines Browsers setzt die Analyse aus.",
    retryIdentity: "Erneut versuchen, eine Besucher-ID zu erstellen",
    errors: {
      storage: "Dieser Browser konnte deine Einstellungen nicht speichern oder lesen. Die Analyse auf dieser Seite ist pausiert.",
      policy: "Die Website-Analyse ist pausiert, solange die Richtlinie für Besucher nicht verfügbar ist.",
      identity: "Die Besucher-ID konnte nicht erstellt werden.",
    },
  },
  fr: {
    title: "Analyse du trafic du site",
    prompt: "Autoriser un identifiant de visiteur pour que Nentaf puisse mesurer les visites répétées depuis ce navigateur ?",
    allow: "Autoriser",
    decline: "Refuser",
    settings: "Paramètres d’analyse",
    allowVisitorId: "Autoriser un identifiant de visiteur",
    privacySignal: "Le signal de confidentialité de votre navigateur suspend l’analyse du trafic.",
    retryIdentity: "Réessayer de créer un identifiant",
    errors: {
      storage: "Ce navigateur n’a pas pu enregistrer ou lire vos paramètres. L’analyse du trafic est suspendue sur cette page.",
      policy: "L’analyse du trafic est suspendue tant que les règles applicables aux visiteurs sont indisponibles.",
      identity: "Impossible de créer un identifiant de visiteur.",
    },
  },
  id: {
    title: "Analitik situs web",
    prompt: "Izinkan ID pengunjung agar Nentaf dapat mengukur kunjungan ulang dari browser ini?",
    allow: "Izinkan",
    decline: "Tolak",
    settings: "Pengaturan analitik",
    allowVisitorId: "Izinkan ID pengunjung",
    privacySignal: "Sinyal privasi browser Anda menjeda analitik.",
    retryIdentity: "Coba lagi membuat ID pengunjung",
    errors: {
      storage: "Browser ini tidak dapat menyimpan atau membaca pengaturan Anda. Analitik di halaman ini dijeda.",
      policy: "Analitik situs web dijeda selama kebijakan pengunjung tidak tersedia.",
      identity: "ID pengunjung tidak dapat dibuat.",
    },
  },
  it: {
    title: "Analisi del sito web",
    prompt: "Consentire un ID visitatore per permettere a Nentaf di misurare le visite ripetute da questo browser?",
    allow: "Consenti",
    decline: "Rifiuta",
    settings: "Impostazioni di analisi",
    allowVisitorId: "Consenti un ID visitatore",
    privacySignal: "Il segnale di privacy del tuo browser sospende l’analisi.",
    retryIdentity: "Riprova a creare un ID visitatore",
    errors: {
      storage: "Il browser non è riuscito a salvare o leggere le tue impostazioni. L’analisi è sospesa su questa pagina.",
      policy: "L’analisi del sito web è sospesa finché le regole per i visitatori non sono disponibili.",
      identity: "Impossibile creare un ID visitatore.",
    },
  },
  ja: {
    title: "ウェブサイト分析",
    prompt: "Nentaf がこのブラウザーからの再訪問を計測できるよう、訪問者 ID の使用を許可しますか？",
    allow: "許可する",
    decline: "拒否する",
    settings: "分析設定",
    allowVisitorId: "訪問者 ID の使用を許可する",
    privacySignal: "ブラウザーのプライバシーシグナルにより、分析は一時停止しています。",
    retryIdentity: "訪問者 ID の作成を再試行する",
    errors: {
      storage: "このブラウザーでは設定を保存または読み込めませんでした。このページの分析は一時停止しています。",
      policy: "訪問者向けのポリシーを取得できない間、ウェブサイト分析は一時停止します。",
      identity: "訪問者 ID を作成できませんでした。",
    },
  },
  ko: {
    title: "웹사이트 분석",
    prompt: "Nentaf가 이 브라우저의 재방문을 측정할 수 있도록 방문자 ID 사용을 허용하시겠어요?",
    allow: "허용",
    decline: "거부",
    settings: "분석 설정",
    allowVisitorId: "방문자 ID 사용 허용",
    privacySignal: "브라우저의 개인정보 보호 신호에 따라 분석이 일시 중지됩니다.",
    retryIdentity: "방문자 ID 생성 다시 시도",
    errors: {
      storage: "이 브라우저에서 설정을 저장하거나 읽을 수 없습니다. 이 페이지의 분석이 일시 중지되었습니다.",
      policy: "방문자 정책을 확인할 수 없는 동안 웹사이트 분석이 일시 중지됩니다.",
      identity: "방문자 ID를 생성할 수 없습니다.",
    },
  },
  pl: {
    title: "Analityka witryny",
    prompt: "Czy zezwalasz na użycie identyfikatora odwiedzającego, aby Nentaf mógł mierzyć ponowne wizyty z tej przeglądarki?",
    allow: "Zezwól",
    decline: "Odmów",
    settings: "Ustawienia analityki",
    allowVisitorId: "Zezwól na użycie identyfikatora odwiedzającego",
    privacySignal: "Sygnał prywatności Twojej przeglądarki wstrzymuje analitykę.",
    retryIdentity: "Ponów próbę utworzenia identyfikatora",
    errors: {
      storage: "Nie udało się zapisać lub odczytać ustawień w tej przeglądarce. Analityka na tej stronie jest wstrzymana.",
      policy: "Analityka witryny jest wstrzymana, dopóki reguły dotyczące odwiedzających są niedostępne.",
      identity: "Nie udało się utworzyć identyfikatora odwiedzającego.",
    },
  },
  "pt-br": {
    title: "Análise do site",
    prompt: "Permitir um identificador de visitante para que o Nentaf possa medir visitas repetidas neste navegador?",
    allow: "Permitir",
    decline: "Recusar",
    settings: "Configurações de análise",
    allowVisitorId: "Permitir um identificador de visitante",
    privacySignal: "O sinal de privacidade do seu navegador pausa a análise.",
    retryIdentity: "Tentar criar o identificador novamente",
    errors: {
      storage: "Este navegador não conseguiu salvar ou ler suas configurações. A análise está pausada nesta página.",
      policy: "A análise do site fica pausada enquanto a política para visitantes estiver indisponível.",
      identity: "Não foi possível criar um identificador de visitante.",
    },
  },
  tr: {
    title: "Web sitesi analizi",
    prompt: "Nentaf'ın bu tarayıcıdan yapılan tekrar ziyaretleri ölçebilmesi için ziyaretçi kimliği kullanılmasına izin veriyor musunuz?",
    allow: "İzin ver",
    decline: "Reddet",
    settings: "Analiz ayarları",
    allowVisitorId: "Ziyaretçi kimliği kullanılmasına izin ver",
    privacySignal: "Tarayıcınızın gizlilik sinyali analizi duraklatır.",
    retryIdentity: "Ziyaretçi kimliği oluşturmayı yeniden dene",
    errors: {
      storage: "Bu tarayıcı ayarlarınızı kaydedemedi veya okuyamadı. Bu sayfada analiz duraklatıldı.",
      policy: "Ziyaretçi politikasına erişilemediği sürece web sitesi analizi duraklatılır.",
      identity: "Ziyaretçi kimliği oluşturulamadı.",
    },
  },
  vi: {
    title: "Phân tích trang web",
    prompt: "Bạn có cho phép dùng mã khách truy cập để Nentaf đo lường các lượt quay lại từ trình duyệt này không?",
    allow: "Cho phép",
    decline: "Từ chối",
    settings: "Cài đặt phân tích",
    allowVisitorId: "Cho phép dùng mã khách truy cập",
    privacySignal: "Tín hiệu quyền riêng tư của trình duyệt khiến việc phân tích tạm dừng.",
    retryIdentity: "Thử tạo lại mã khách truy cập",
    errors: {
      storage: "Trình duyệt này không thể lưu hoặc đọc cài đặt của bạn. Việc phân tích trên trang này đã tạm dừng.",
      policy: "Việc phân tích trang web sẽ tạm dừng khi chính sách dành cho khách truy cập chưa khả dụng.",
      identity: "Không thể tạo mã khách truy cập.",
    },
  },
  "zh-hant": {
    title: "網站分析",
    prompt: "是否允許使用訪客識別碼，讓 Nentaf 統計透過這個瀏覽器再次造訪的情況？",
    allow: "允許",
    decline: "拒絕",
    settings: "分析設定",
    allowVisitorId: "允許使用訪客識別碼",
    privacySignal: "瀏覽器發出了隱私訊號，網站分析已暫停。",
    retryIdentity: "重試建立訪客識別碼",
    errors: {
      storage: "這個瀏覽器無法儲存或讀取你的設定。此頁面的分析已暫停。",
      policy: "訪客政策目前無法取得，網站分析已暫停。",
      identity: "無法建立訪客識別碼。",
    },
  },
};

export function getAnalyticsMessages(locale: AppLocale): AnalyticsMessages {
  return ANALYTICS_MESSAGES[locale];
}
