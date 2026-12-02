"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Lang = "en" | "fr" | "de" | "ar";
export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "de", label: "DE", name: "Deutsch" },
  { code: "ar", label: "ع", name: "العربية" },
];

const en = {
  home: "Qubit home",
  navHall: "Hall of Fame",
  navBoard: "The board",
  navToken: "Your token",
  navQiskit: "Qiskit Fall Fest",
  findToken: "Find your token",
  myToken: "My token",
  language: "Language",
  university: "German University in Cairo",
  longName: "Qubit — Quantum Computing Club",
  and: "and",
  heroEyebrow: "Est. {year} · {university}",
  heroTitle: "Quantum,\nbuilt by\nstudents.",
  heroBody: "{longName} at the {university}. Founded in {year} by {names}, and run by students ever since.",
  enterHall: "Enter the Hall of Fame",
  studentLed: "Student-led since {year}",
  membersOver: "{count} members over the years",
  heroCardTitle: "Qubit · est. {year}",
  heroCardSub: "{founders} co-founders · {presidents} presidents",
  hallEyebrow: "Presidents only",
  hallTitle: "Hall of Fame",
  hallBody:
    "Every era of Qubit has had one president. These are the students who led the club, in order. Everyone else who has ever worn a Qubit hat has a place in the token below.",
  cofoundedBy: "Co-founded {year} by",
  now: "Now",
  president: "President",
  cofounder: "Co-founder",
  boardTitle: "The board",
  boardBody: "The students running Qubit this year: the high board, and the heads of each team.",
  highBoard: "High board",
  heads: "Heads",
  tokenEyebrow: "Every member, every role",
  tokenTitle: "Your token.\nYour history.",
  tokenBody:
    "Everyone who has been part of Qubit holds a four-digit token. Enter yours and it reads back every role you have held, from usher to vice president. The first three belong to the co-founders.",
  tokenLabel: "Enter your four-digit token",
  numberPad: "Number pad",
  deleteDigit: "Delete last digit",
  clear: "Clear",
  reading: "Reading token {code}…",
  tokenWord: "Token {code}",
  noRecord: "No record yet",
  noRecordBody: "That token has not been issued, or your details are still being added. Ask a committee member, or write to",
  cofoundedIn: "Co-founded Qubit in {year}.",
  qubitRoles: "Qubit roles",
  roleCount: "{n} roles across {y} years.",
  roleCountOne: "{n} role across {y} years.",
  roleCountOneYear: "{n} roles across {y} year.",
  roleCountOneOne: "{n} role across {y} year.",
  qiskitRoles: "Qiskit Fall Fest",
  qiskitEyebrow: "Our biggest event",
  qiskitTitle: "IBM Qiskit Fall Fest 2026: Egypt",
  qiskitBody:
    "Qubit hosts the Egyptian edition at the {university}: a beginner-friendly, hands-on introduction to quantum computing, with a hackathon and official IBM Quantum certificates.",
    demoNote: "The digits on the token are an example. Type yours and press Enter.",
  needFour: "Enter all four digits, then press Enter.",
  tooMany: "Too many tries",
  tooManyBody: "Please wait a minute and try again.",
  netError: "Could not check the token",
  netErrorBody: "Check your connection and try again.",
visitEvent: "Visit the event site",
  footerAbout: "{longName} at the {university}. Est. {year}.",
  footerCredit: "© {year} Qubit. Built by Hatem Soliman.",
};

export type Key = keyof typeof en;

const fr: Record<Key, string> = {
  home: "Accueil Qubit",
  navHall: "Panthéon",
  navBoard: "Le bureau",
  navToken: "Votre jeton",
  navQiskit: "Qiskit Fall Fest",
  findToken: "Trouver votre jeton",
  myToken: "Mon jeton",
  language: "Langue",
  university: "Université allemande du Caire",
  longName: "Qubit — Club d'informatique quantique",
  and: "et",
  heroEyebrow: "Fondé en {year} · {university}",
  heroTitle: "Le quantique,\nbâti par\ndes étudiants.",
  heroBody: "{longName} à l'{university}. Fondé en {year} par {names}, et dirigé par des étudiants depuis.",
  enterHall: "Entrer dans le Panthéon",
  studentLed: "Dirigé par des étudiants depuis {year}",
  membersOver: "{count} membres au fil des ans",
  heroCardTitle: "Qubit · fondé en {year}",
  heroCardSub: "{founders} cofondateurs · {presidents} présidents",
  hallEyebrow: "Présidents uniquement",
  hallTitle: "Panthéon",
  hallBody:
    "Chaque époque de Qubit a eu un président. Voici les étudiants qui ont dirigé le club, dans l'ordre. Toutes les autres personnes qui ont porté la casquette Qubit ont leur place dans le jeton ci-dessous.",
  cofoundedBy: "Cofondé en {year} par",
  now: "Actuel",
  president: "Président",
  cofounder: "Cofondateur",
  boardTitle: "Le bureau",
  boardBody: "Les étudiants qui dirigent Qubit cette année : la direction et les responsables de chaque équipe.",
  highBoard: "Direction",
  heads: "Responsables",
  tokenEyebrow: "Chaque membre, chaque rôle",
  tokenTitle: "Votre jeton.\nVotre histoire.",
  tokenBody:
    "Toute personne ayant fait partie de Qubit possède un jeton à quatre chiffres. Saisissez le vôtre et il affiche tous les rôles que vous avez tenus, d'hôte d'accueil à vice-président. Les trois premiers appartiennent aux cofondateurs.",
  tokenLabel: "Saisissez votre jeton à quatre chiffres",
  numberPad: "Pavé numérique",
  deleteDigit: "Supprimer le dernier chiffre",
  clear: "Effacer",
  reading: "Lecture du jeton {code}…",
  tokenWord: "Jeton {code}",
  noRecord: "Aucun dossier pour l'instant",
  noRecordBody: "Ce jeton n'a pas été émis, ou vos informations sont encore en cours d'ajout. Demandez à un membre du comité, ou écrivez à",
  cofoundedIn: "A cofondé Qubit en {year}.",
  qubitRoles: "Rôles chez Qubit",
  roleCount: "{n} rôles sur {y} ans.",
  roleCountOne: "{n} rôle sur {y} ans.",
  roleCountOneYear: "{n} rôles sur {y} an.",
  roleCountOneOne: "{n} rôle sur {y} an.",
  qiskitRoles: "Qiskit Fall Fest",
  qiskitEyebrow: "Notre plus grand événement",
  qiskitTitle: "IBM Qiskit Fall Fest 2026 : Égypte",
  qiskitBody:
    "Qubit accueille l'édition égyptienne à l'{university} : une initiation pratique à l'informatique quantique, accessible aux débutants, avec un hackathon et des certificats officiels IBM Quantum.",
    demoNote: "Les chiffres du jeton sont un exemple. Saisissez les vôtres et appuyez sur Entrée.",
  needFour: "Saisissez les quatre chiffres, puis appuyez sur Entrée.",
  tooMany: "Trop d'essais",
  tooManyBody: "Patientez une minute puis réessayez.",
  netError: "Impossible de vérifier le jeton",
  netErrorBody: "Vérifiez votre connexion et réessayez.",
visitEvent: "Visiter le site de l'événement",
  footerAbout: "{longName} à l'{university}. Fondé en {year}.",
  footerCredit: "© {year} Qubit. Réalisé par Hatem Soliman.",
};

const ar: Record<Key, string> = {
  home: "الصفحة الرئيسية لكيوبت",
  navHall: "قاعة المشاهير",
  navBoard: "المجلس",
  navToken: "رمزك",
  navQiskit: "Qiskit Fall Fest",
  findToken: "اعثر على رمزك",
  myToken: "رمزي",
  language: "اللغة",
  university: "الجامعة الألمانية بالقاهرة",
  longName: "كيوبت — نادي الحوسبة الكمومية",
  and: "و",
  heroEyebrow: "تأسس عام {year} · {university}",
  heroTitle: "الحوسبة الكمومية،\nمن صنع\nالطلاب.",
  heroBody: "{longName} في {university}. تأسس عام {year} على يد {names}، ويديره الطلاب منذ ذلك الحين.",
  enterHall: "ادخل قاعة المشاهير",
  studentLed: "بقيادة الطلاب منذ {year}",
  membersOver: "{count} عضو على مر السنين",
  heroCardTitle: "كيوبت · تأسس {year}",
  heroCardSub: "{founders} مؤسسون مشاركون · {presidents} رؤساء",
  hallEyebrow: "الرؤساء فقط",
  hallTitle: "قاعة المشاهير",
  hallBody:
    "لكل حقبة من حقب كيوبت رئيس واحد. هؤلاء هم الطلاب الذين قادوا النادي بالترتيب. أما كل من ارتدى قبعة كيوبت يوماً ما فله مكان في الرمز أدناه.",
  cofoundedBy: "شارك في تأسيسه عام {year}",
  now: "الآن",
  president: "رئيس",
  cofounder: "مؤسس مشارك",
  boardTitle: "المجلس",
  boardBody: "الطلاب الذين يديرون كيوبت هذا العام: القيادة العليا ورؤساء كل فريق.",
  highBoard: "القيادة العليا",
  heads: "رؤساء الفرق",
  tokenEyebrow: "كل عضو، وكل دور",
  tokenTitle: "رمزك.\nتاريخك.",
  tokenBody:
    "كل من كان جزءاً من كيوبت يحمل رمزاً من أربعة أرقام. أدخل رمزك وسيعرض لك كل دور شغلته، من منظّم الاستقبال إلى نائب الرئيس. الرموز الثلاثة الأولى للمؤسسين المشاركين.",
  tokenLabel: "أدخل رمزك المكوّن من أربعة أرقام",
  numberPad: "لوحة الأرقام",
  deleteDigit: "حذف آخر رقم",
  clear: "مسح",
  reading: "جارٍ قراءة الرمز {code}…",
  tokenWord: "الرمز {code}",
  noRecord: "لا يوجد سجل بعد",
  noRecordBody: "لم يُصدر هذا الرمز بعد، أو أن بياناتك ما زالت قيد الإضافة. اسأل أحد أعضاء اللجنة، أو راسلنا على",
  cofoundedIn: "شارك في تأسيس كيوبت عام {year}.",
  qubitRoles: "أدوارك في كيوبت",
  roleCount: "{n} أدوار خلال {y} سنوات.",
  roleCountOne: "دور واحد خلال {y} سنوات.",
  roleCountOneYear: "{n} أدوار خلال سنة واحدة.",
  roleCountOneOne: "دور واحد خلال سنة واحدة.",
  qiskitRoles: "Qiskit Fall Fest",
  qiskitEyebrow: "أكبر فعالياتنا",
  qiskitTitle: "IBM Qiskit Fall Fest 2026: مصر",
  qiskitBody:
    "تستضيف كيوبت النسخة المصرية في {university}: مدخل عملي مناسب للمبتدئين إلى الحوسبة الكمومية، مع هاكاثون وشهادات IBM Quantum الرسمية.",
    demoNote: "الأرقام على الرمز مجرد مثال. اكتب رمزك واضغط Enter.",
  needFour: "أدخل الأرقام الأربعة ثم اضغط Enter.",
  tooMany: "محاولات كثيرة",
  tooManyBody: "يرجى الانتظار دقيقة ثم المحاولة مرة أخرى.",
  netError: "تعذّر التحقق من الرمز",
  netErrorBody: "تحقق من اتصالك وحاول مرة أخرى.",
visitEvent: "زيارة موقع الفعالية",
  footerAbout: "{longName} في {university}. تأسس عام {year}.",
  footerCredit: "© {year} كيوبت. من تطوير حاتم سليمان.",
};

const de: Record<Key, string> = {
  home: "Qubit Startseite",
  navHall: "Ruhmeshalle",
  navBoard: "Vorstand",
  navToken: "Dein Token",
  navQiskit: "Qiskit Fall Fest",
  findToken: "Token finden",
  myToken: "Mein Token",
  language: "Sprache",
  university: "Deutsche Universität in Kairo",
  longName: "Qubit — Quantencomputing-Club",
  and: "und",
  heroEyebrow: "Gegründet {year} · {university}",
  heroTitle: "Quanten,\nvon Studierenden\ngebaut.",
  heroBody: "{longName} an der Deutschen Universität in Kairo. Gegründet {year} von {names} und seither von Studierenden geleitet.",
  enterHall: "Zur Ruhmeshalle",
  studentLed: "Von Studierenden geleitet seit {year}",
  membersOver: "{count} Mitglieder im Lauf der Jahre",
  heroCardTitle: "Qubit · gegr. {year}",
  heroCardSub: "{founders} Mitgründer · {presidents} Präsidenten",
  hallEyebrow: "Nur Präsidenten",
  hallTitle: "Ruhmeshalle",
  hallBody:
    "Jede Ära von Qubit hatte einen Präsidenten. Das sind die Studierenden, die den Club geleitet haben, in zeitlicher Reihenfolge. Alle anderen, die je bei Qubit mitgemacht haben, finden ihren Platz im Token weiter unten.",
  cofoundedBy: "Mitgegründet {year} von",
  now: "Aktuell",
  president: "Präsident",
  cofounder: "Mitgründer",
  boardTitle: "Der Vorstand",
  boardBody: "Die Studierenden, die Qubit dieses Jahr leiten: der Vorstand und die Leitungen der einzelnen Teams.",
  highBoard: "Vorstand",
  heads: "Teamleitungen",
  tokenEyebrow: "Jedes Mitglied, jede Rolle",
  tokenTitle: "Dein Token.\nDeine Geschichte.",
  tokenBody:
    "Jede Person, die bei Qubit dabei war, hat einen vierstelligen Token. Gib deinen ein und er zeigt alle Rollen, die du innehattest, vom Einlass-Team bis zur Vizepräsidentschaft. Die ersten drei gehören den Mitgründern.",
  tokenLabel: "Gib deinen vierstelligen Token ein",
  numberPad: "Zahlenfeld",
  deleteDigit: "Letzte Ziffer löschen",
  clear: "Löschen",
  reading: "Token {code} wird gelesen…",
  tokenWord: "Token {code}",
  noRecord: "Noch kein Eintrag",
  noRecordBody: "Dieser Token wurde nicht vergeben, oder deine Angaben werden noch ergänzt. Frag ein Komiteemitglied oder schreib an",
  cofoundedIn: "Hat Qubit {year} mitgegründet.",
  qubitRoles: "Rollen bei Qubit",
  roleCount: "{n} Rollen in {y} Jahren.",
  roleCountOne: "{n} Rolle in {y} Jahren.",
  roleCountOneYear: "{n} Rollen in {y} Jahr.",
  roleCountOneOne: "{n} Rolle in {y} Jahr.",
  qiskitRoles: "Qiskit Fall Fest",
  qiskitEyebrow: "Unsere größte Veranstaltung",
  qiskitTitle: "IBM Qiskit Fall Fest 2026: Ägypten",
  qiskitBody:
    "Qubit richtet die ägyptische Ausgabe an der Deutschen Universität in Kairo aus: ein praxisnaher, anfängerfreundlicher Einstieg ins Quantencomputing, mit Hackathon und offiziellen IBM-Quantum-Zertifikaten.",
    demoNote: "Die Ziffern auf dem Token sind ein Beispiel. Gib deine ein und drücke Enter.",
  needFour: "Gib alle vier Ziffern ein und drücke Enter.",
  tooMany: "Zu viele Versuche",
  tooManyBody: "Bitte warte eine Minute und versuche es erneut.",
  netError: "Token konnte nicht geprüft werden",
  netErrorBody: "Prüfe deine Verbindung und versuche es erneut.",
visitEvent: "Zur Veranstaltungsseite",
  footerAbout: "{longName} an der Deutschen Universität in Kairo. Gegründet {year}.",
  footerCredit: "© {year} Qubit. Entwickelt von Hatem Soliman.",
};

const dict: Record<Lang, Record<Key, string>> = { en, fr, de, ar };

const roleDict: Record<string, [string, string, string]> = {
  President: ["Président", "رئيس", "Präsident"],
  "Vice President": ["Vice-président", "نائب الرئيس", "Vizepräsident"],
  "Vice President of Technology": ["Vice-président technique", "نائب الرئيس للتكنولوجيا", "Vizepräsident für Technik"],
  "Vice President of Research": ["Vice-président recherche", "نائب الرئيس للبحث العلمي", "Vizepräsident für Forschung"],
  "Vice President of Education": ["Vice-président éducation", "نائب الرئيس للتعليم", "Vizepräsident für Bildung"],
  "Head of Fundraising": ["Responsable de la collecte de fonds", "رئيس التمويل", "Leitung Fundraising"],
  "Head of HR": ["Responsable RH", "رئيس الموارد البشرية", "Leitung Personal"],
  "Head of PR": ["Responsable des relations publiques", "رئيس العلاقات العامة", "Leitung Öffentlichkeitsarbeit"],
  "Head of Social Media": ["Responsable des réseaux sociaux", "رئيس وسائل التواصل الاجتماعي", "Leitung Social Media"],
  "Head of PR and Social Media": ["Responsable RP et réseaux sociaux", "رئيس العلاقات العامة والتواصل الاجتماعي", "Leitung PR und Social Media"],
  "Consultant and Club Advisor": ["Consultant et conseiller du club", "مستشار النادي", "Berater und Clubberater"],
  "Social Media team": ["Équipe réseaux sociaux", "فريق التواصل الاجتماعي", "Social-Media-Team"],
  "Technical team": ["Équipe technique", "الفريق التقني", "Technikteam"],
  Member: ["Membre", "عضو", "Mitglied"],
  Usher: ["Hôte d'accueil", "مضيف استقبال", "Einlasshelfer"],
  "Co-organizer": ["Co-organisateur", "منظم مشارك", "Mitorganisator"],
  "Lead organizer": ["Organisateur principal", "منظم رئيسي", "Hauptorganisator"],
  "Volunteer organizer": ["Organisateur bénévole", "منظم متطوع", "Freiwilliger Organisator"],
  "Director of Human Resources": ["Directeur des ressources humaines", "مدير الموارد البشرية", "Direktor Personal"],
  "Director of Public Relations": ["Directeur des relations publiques", "مدير العلاقات العامة", "Direktor Öffentlichkeitsarbeit"],
  "Director of Media": ["Directeur des médias", "مدير الإعلام", "Direktor Medien"],
  "Director of Technology": ["Directeur technique", "مدير التقنية", "Direktor Technik"],
  // team names inside parentheses
  PR: ["RP", "العلاقات العامة", "PR"],
  HR: ["RH", "الموارد البشرية", "Personal"],
  "HR team": ["équipe RH", "فريق الموارد البشرية", "Personalteam"],
  "PR team": ["équipe RP", "فريق العلاقات العامة", "PR-Team"],
};

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: Key, vars?: Record<string, string | number>) => string;
  role: (title: string) => string;
  countLine: (roles: number, years: number) => string;
};

const I18nContext = createContext<Ctx | null>(null);
const STORAGE = "qubit-lang";

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Pick up the saved choice, else the browser language.
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(STORAGE); } catch { /* storage blocked */ }
    const guess = (navigator.language || "en").slice(0, 2);
    const next = (["en", "fr", "de", "ar"] as const).find((l) => l === saved) ?? (["fr", "de", "ar"] as const).find((l) => l === guess) ?? "en";
    setLangState(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(STORAGE, l); } catch { /* storage blocked */ }
  }, []);

  const value = useMemo<Ctx>(() => {
    const t: Ctx["t"] = (k, vars) =>
      dict[lang][k].replace(/\{(\w+)\}/g, (_, name) => String(vars?.[name] ?? `{${name}}`));
    const one = (s: string) => {
      if (lang === "en") return s;
      const hit = roleDict[s];
      return hit ? hit[lang === "fr" ? 0 : lang === "ar" ? 1 : 2] : s;
    };
    // "Usher (HR team)" and "Member (PR)": translate both parts.
    const role = (title: string) => {
      const m = title.match(/^(.*?)\s*\((.+)\)$/);
      return m ? `${one(m[1])} (${one(m[2])})` : one(title);
    };
    // "3 roles across 2 years", with Arabic singular / dual / plural forms.
    const arUnit = (n: number, one: string, two: string, few: string, many: string) =>
      n === 1 ? one : n === 2 ? two : n <= 10 ? `${n} ${few}` : `${n} ${many}`;
    const countLine = (roles: number, years: number) =>
      lang === "ar"
        ? `${arUnit(roles, "دور واحد", "دوران", "أدوار", "دورًا")} خلال ${arUnit(years, "سنة واحدة", "سنتين", "سنوات", "سنة")}.`
        : t(roles === 1 ? (years === 1 ? "roleCountOneOne" : "roleCountOne") : years === 1 ? "roleCountOneYear" : "roleCount", { n: roles, y: years });
    return { lang, setLang, t, role, countLine };
  }, [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const c = useContext(I18nContext);
  if (!c) throw new Error("useI18n must be used inside <LangProvider>");
  return c;
}

/** Join names as "A, B and C" in the current language. */
export function joinNames(names: string[], and: string) {
  // Bidi isolates keep Latin names in the right order inside Arabic sentences.
  const iso = names.map((n) => `\u2068${n}\u2069`);
  if (iso.length < 2) return iso.join("");
  return `${iso.slice(0, -1).join(", ")} ${and} ${iso[iso.length - 1]}`;
}
