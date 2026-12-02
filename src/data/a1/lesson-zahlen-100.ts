import type { Lesson } from '@/types'

/**
 * Numbers above 100, prices and phone numbers. "Zahlen" teaches 0–99; a learner who shops, fills in a form or
 * gives a phone number needs hundreds, thousands, euros and cents, and the way digits are read aloud.
 */
export const lessonZahlen100: Lesson = {
  id: 'a1-m01-l09',
  slug: 'zahlen-ab-100-und-preise',
  level: 'A1',
  moduleId: 'a1-m01',
  title: 'Zahlen ab 100, Preise und Telefonnummern',
  titleAr: 'الأرقام بعد المئة والأسعار وأرقام الهاتف',
  estimatedMinutes: 22,
  objectivesAr: [
    'قراءة الأرقام من 100 إلى 999 ثم الآلاف: hundert، zweihundert، tausend',
    'قول السعر بالأورو والسنت: zwei Euro fünfzig',
    'قراءة رقم الهاتف والرمز البريدي ورقم البيت رقماً رقماً',
    'قول سنة الميلاد: neunzehnhundertfünfundneunzig',
  ],
  explanation: [
    {
      icon: 'hash',
      kickerDe: 'Hunderter',
      tone: 'accent',
      titleAr: 'المئات: [[hundert]] + الرقم',
      bodyAr:
        'المئة [[(ein)hundert]]، ومئتان [[zweihundert]]، وهكذا إلى [[neunhundert]]. نكتب الرقم كله كلمة واحدة، ونضيف ما بعد المئة مباشرة **بلا und**. أما ما دون المئة فيبقى كما تعلّمت: الآحاد قبل العشرات. اضغط على أي بطاقة لتسمع الرقم.',
      blocks: [
        {
          kind: 'tileGrid',
          columns: 3,
          ltr: true,
          tone: 'accent',
          items: [
            { mark: '100', de: 'hundert', ar: 'مئة', exampleDe: 'einhundert' },
            { mark: '200', de: 'zweihundert', ar: 'مئتان' },
            { mark: '300', de: 'dreihundert', ar: 'ثلاثمئة' },
            { mark: '400', de: 'vierhundert', ar: 'أربعمئة' },
            { mark: '500', de: 'fünfhundert', ar: 'خمسمئة' },
            { mark: '600', de: 'sechshundert', ar: 'ستمئة' },
            { mark: '700', de: 'siebenhundert', ar: 'سبعمئة' },
            { mark: '800', de: 'achthundert', ar: 'ثمانمئة' },
            { mark: '900', de: 'neunhundert', ar: 'تسعمئة' },
          ],
        },
        {
          kind: 'formula',
          tags: [
            { text: 'hundert', tone: 'accent', noteAr: 'مئة' },
            { text: 'fünf', tone: 'primary', noteAr: 'الآحاد' },
            { text: 'und', tone: 'highlight', noteAr: 'و' },
            { text: 'zwanzig', tone: 'plum', noteAr: 'العشرات' },
          ],
        },
        {
          kind: 'examples',
          titleAr: '125 = hundertfünfundzwanzig',
          columns: 2,
          items: [
            { de: '**hundert**eins', ar: '101', badge: '101' },
            { de: '**hundert**zwanzig', ar: '120', badge: '120' },
            { de: '**zweihundert**fünfzig', ar: '250', badge: '250' },
            { de: '**hundert**fünfundzwanzig', ar: '125', badge: '125' },
          ],
        },
      ],
    },
    {
      icon: 'hash',
      kickerDe: 'Tausender',
      tone: 'primary',
      titleAr: 'الآلاف: [[tausend]]',
      bodyAr:
        'الألف [[(ein)tausend]]، وألفان [[zweitausend]]. والترتيب دائماً **من الكبير إلى الصغير**: الآلاف ثم المئات ثم العشرات. وللمليون نقول [[eine Million]].',
      blocks: [
        {
          kind: 'tileGrid',
          columns: 4,
          ltr: true,
          tone: 'primary',
          items: [
            { mark: '1 000', de: 'tausend', ar: 'ألف', exampleDe: 'eintausend' },
            { mark: '2 000', de: 'zweitausend', ar: 'ألفان' },
            { mark: '10 000', de: 'zehntausend', ar: 'عشرة آلاف' },
            { mark: '1 000 000', de: 'eine Million', ar: 'مليون' },
          ],
        },
        {
          kind: 'formula',
          tags: [
            { text: 'zwei', tone: 'accent', noteAr: '2' },
            { text: 'tausend', tone: 'primary', noteAr: '000' },
            { text: 'drei', tone: 'highlight', noteAr: '3' },
            { text: 'hundert', tone: 'plum', noteAr: '00' },
            { text: 'fünfzig', tone: 'accent', noteAr: '50' },
          ],
        },
        {
          kind: 'examples',
          titleAr: '2350 = zweitausenddreihundertfünfzig',
          columns: 1,
          items: [{ de: '**eintausendfünfhundert** oder **tausendfünfhundert**', ar: '1500 — بالصيغتين' }],
        },
      ],
    },
    {
      icon: 'hash',
      kickerDe: 'Preise',
      tone: 'highlight',
      titleAr: 'الأسعار: [[Euro]] و[[Cent]]',
      bodyAr:
        'نقول السعر بذكر الأورو ثم السنت، ولا ننطق الفاصلة. وكلمتا [[Euro]] و[[Cent]] لا تأخذان s بعد الرقم.',
      blocks: [
        {
          kind: 'table',
          captionAr: 'كيف نقول السعر؟',
          wrap: true,
          columns: [
            { header: 'Preis', lang: 'de', tone: 'highlight' },
            { header: 'Man sagt', lang: 'de' },
          ],
          rows: [
            ['5 €', 'fünf Euro'],
            ['2,50 €', 'zwei Euro fünfzig'],
            ['12,99 €', 'zwölf Euro neunundneunzig'],
            ['0,80 €', 'achtzig Cent'],
          ],
        },
        {
          kind: 'examples',
          titleAr: 'السؤال والجواب',
          columns: 1,
          items: [
            { de: 'Wie viel kostet das?', ar: 'كم يكلّف هذا؟', badge: 'Frage' },
            { de: 'Das kostet **fünf Euro**.', ar: 'هذا يكلّف خمسة يورو.', badge: 'Antwort', tone: 'success' },
          ],
        },
        {
          kind: 'mistakes',
          items: [
            {
              wrong: 'zwei Euros',
              correct: 'zwei Euro',
              explanationAr: 'بعد الرقم نقول [[Euro]] و[[Cent]] بلا s: [[zwei Euro]]، [[zwanzig Cent]].',
            },
          ],
        },
      ],
    },
    {
      icon: 'phone',
      kickerDe: 'Telefon und Adresse',
      tone: 'plum',
      titleAr: 'أرقام الهاتف وأرقام البيوت',
      bodyAr:
        'نقرأ رقم الهاتف **رقماً رقماً** أو بمجموعات صغيرة. والصفر [[null]]. أما رقم البيت فنقرأه رقماً عادياً، والرمز البريدي (die Postleitzahl) نقرأه غالباً رقماً رقماً.',
      blocks: [
        {
          kind: 'table',
          captionAr: 'ماذا نقرأ وكيف؟',
          wrap: true,
          columns: [
            { header: 'النوع', lang: 'ar' },
            { header: 'Nummer', lang: 'de', tone: 'plum' },
            { header: 'Man liest', lang: 'de' },
          ],
          rows: [
            ['رقم الهاتف', '0171 234 56 78', 'null eins sieben eins, zwei drei vier, fünf sechs, sieben acht'],
            ['رقم البيت', 'Goethestraße 12', 'Goethestraße zwölf'],
            ['الرمز البريدي (PLZ)', '10115', 'eins null eins eins fünf'],
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'highlight',
          icon: 'lightbulb',
          titleAr: 'zwo بدل zwei على الهاتف',
          bodyAr:
            'في المكالمات يقول كثيرون [[zwo]] بدل [[zwei]]، حتى لا يختلط [[zwei]] بـ [[drei]] عبر الخط. إن سمعتها فهي الرقم 2.',
        },
      ],
    },
    {
      icon: 'calendar',
      kickerDe: 'Jahreszahlen',
      tone: 'accent',
      titleAr: 'السنوات: [[neunzehnhundert]] …',
      bodyAr:
        'السنوات بين 1100 و1999 تُقرأ **بالمئات**: 1995 = «تسعة عشر مئة وخمسة وتسعون». وبعد سنة 2000 نقرأ بالآلاف كما في الأعداد العادية.',
      blocks: [
        {
          kind: 'formula',
          tags: [
            { text: 'neunzehn', tone: 'accent', noteAr: '19' },
            { text: 'hundert', tone: 'primary', noteAr: '00' },
            { text: 'fünfundneunzig', tone: 'highlight', noteAr: '95' },
          ],
        },
        {
          kind: 'table',
          captionAr: 'سنوات قبل 2000 وبعدها',
          wrap: true,
          columns: [
            { header: 'Jahr', lang: 'de', tone: 'accent' },
            { header: 'Man sagt', lang: 'de' },
          ],
          rows: [
            ['1990', 'neunzehnhundertneunzig'],
            ['1995', 'neunzehnhundertfünfundneunzig'],
            ['2005', 'zweitausendfünf'],
            ['2026', 'zweitausendsechsundzwanzig'],
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'error',
          icon: 'alert',
          titleAr: 'لا نقول eintausendneunhundert للسنة',
          bodyAr:
            'هذه الصيغة صحيحة للعدد العادي 1900، لكن **السنة** تُقال بالمئات: [[neunzehnhundert]]، ولا نقول [[eintausendneunhundert]] عند ذكر سنة الميلاد.',
        },
      ],
    },
  ],
  examples: [
    { de: 'Das kostet zwei Euro fünfzig.', ar: 'هذا يكلّف يورَوين وخمسين سنتاً.' },
    { de: 'Wie viel kostet das?', ar: 'كم يكلّف هذا؟' },
    { de: 'Das Brot kostet neunzig Cent.', ar: 'الخبز يكلّف تسعين سنتاً.' },
    { de: 'Die Wohnung kostet vierhundertfünfzig Euro.', ar: 'الشقة تكلّف أربعمئة وخمسين يورو.' },
    { de: 'Meine Handynummer ist null eins sieben eins, zwei drei vier fünf sechs sieben acht.', ar: 'رقم هاتفي المحمول هو 0171 2345678.' },
    { de: 'Ich wohne in der Goethestraße zwölf.', ar: 'أسكن في شارع غوته رقم 12.' },
    { de: 'Mein Geburtsjahr ist neunzehnhundertfünfundneunzig.', ar: 'سنة ميلادي هي 1995.' },
    { de: 'Das Auto ist teuer: zwölftausend Euro.', ar: 'السيارة غالية: اثنا عشر ألف يورو.' },
  ],
  vocabulary: [
    { id: 'voc-zahlen100-hundert', word: 'hundert', partOfSpeech: 'number', meaningAr: 'مئة', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Das Buch kostet hundert Euro.', ar: 'الكتاب يكلّف مئة يورو.' } },
    { id: 'voc-zahlen100-tausend', word: 'tausend', partOfSpeech: 'number', meaningAr: 'ألف', level: 'A1', category: 'Zahlen und Preise', example: { de: 'In der Stadt wohnen tausend Menschen.', ar: 'يسكن في المدينة ألف شخص.' } },
    { id: 'voc-zahlen100-null', word: 'null', partOfSpeech: 'number', meaningAr: 'صفر', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Die Nummer beginnt mit null.', ar: 'يبدأ الرقم بصفر.' } },
    { id: 'voc-zahlen100-euro', word: 'Euro', article: 'der', plural: 'Euro', partOfSpeech: 'noun', meaningAr: 'اليورو', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Das Ticket kostet fünf Euro.', ar: 'التذكرة تكلّف خمسة يورو.' } },
    { id: 'voc-zahlen100-cent', word: 'Cent', article: 'der', plural: 'Cent', partOfSpeech: 'noun', meaningAr: 'السنت', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Der Apfel kostet fünfzig Cent.', ar: 'التفاحة تكلّف خمسين سنتاً.' } },
    { id: 'voc-zahlen100-preis', word: 'Preis', article: 'der', plural: 'Preise', partOfSpeech: 'noun', meaningAr: 'السعر', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Der Preis ist niedrig.', ar: 'السعر منخفض.' } },
    { id: 'voc-zahlen100-telefonnummer', word: 'Telefonnummer', article: 'die', plural: 'Telefonnummern', partOfSpeech: 'noun', meaningAr: 'رقم الهاتف', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Wie ist Ihre Telefonnummer?', ar: 'ما رقم هاتفكم؟' } },
    { id: 'voc-zahlen100-handynummer', word: 'Handynummer', article: 'die', plural: 'Handynummern', partOfSpeech: 'noun', meaningAr: 'رقم الهاتف المحمول', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Meine Handynummer ist neu.', ar: 'رقم هاتفي المحمول جديد.' } },
    { id: 'voc-zahlen100-hausnummer', word: 'Hausnummer', article: 'die', plural: 'Hausnummern', partOfSpeech: 'noun', meaningAr: 'رقم البيت', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Meine Hausnummer ist zwölf.', ar: 'رقم بيتي اثنا عشر.' } },
    { id: 'voc-zahlen100-postleitzahl', word: 'Postleitzahl', article: 'die', plural: 'Postleitzahlen', partOfSpeech: 'noun', meaningAr: 'الرمز البريدي', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Die Postleitzahl hat fünf Ziffern.', ar: 'الرمز البريدي من خمسة أرقام.' } },
    { id: 'voc-zahlen100-ziffer', word: 'Ziffer', article: 'die', plural: 'Ziffern', partOfSpeech: 'noun', meaningAr: 'الرقم (الخانة)', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Die Nummer hat zehn Ziffern.', ar: 'الرقم من عشر خانات.' } },
    { id: 'voc-zahlen100-kosten', word: 'kosten', partOfSpeech: 'verb', meaningAr: 'يكلّف', level: 'A1', category: 'Zahlen und Preise', verb: { praeteritum: 'kostete', partizip: 'gekostet', auxiliary: 'haben' }, example: { de: 'Wie viel kostet die Jacke?', ar: 'كم تكلّف الجاكيت؟' } },
    { id: 'voc-zahlen100-teuer', word: 'teuer', partOfSpeech: 'adjective', meaningAr: 'غالٍ', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Das Hotel ist sehr teuer.', ar: 'الفندق غالٍ جداً.' } },
    { id: 'voc-zahlen100-guenstig', word: 'günstig', partOfSpeech: 'adjective', meaningAr: 'رخيص / بسعر مناسب', level: 'A1', category: 'Zahlen und Preise', example: { de: 'Die Wohnung ist günstig.', ar: 'الشقة بسعر مناسب.' } },
  ],
  pronunciationTips: [
    {
      titleAr: 'tausend وhundert',
      bodyAr: 'في tausend تُنطق au "آو" وحرف s بعدها مجهور كالزاي: "تآوزِنت". وفي hundert تُنطق h بهمسة خفيفة: "هُنْدِرت".',
      example: 'tausend',
    },
    {
      titleAr: 'zwo على الهاتف',
      bodyAr: 'في المكالمات تُسمع zwo بمعنى zwei حتى لا تُخلط مع drei. الكلمتان صحيحتان في الكلام، لكن في الكتابة نكتب zwei.',
      example: 'zwei',
    },
  ],
  exercises: [
    {
      id: 'ex-zahlen100-1',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'كيف نقرأ 350؟',
      questionDe: '',
      options: ['dreihundertfünfzig', 'dreißighundertfünf', 'dreihundertundfünf', 'fünfhundertdreißig'],
      correctIndex: 0,
      explanationAr: '350 = ثلاثمئة وخمسون = dreihundertfünfzig. بلا und بعد hundert.',
    },
    {
      id: 'ex-zahlen100-2',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل: 2000',
      sentenceDe: 'zwei___',
      acceptedAnswers: ['tausend'],
      hint: 'ألف',
      explanationAr: '2000 = zweitausend.',
    },
    {
      id: 'ex-zahlen100-3',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'كيف نقول السعر 2,50 €؟',
      questionDe: '',
      options: ['zwei Euro fünfzig', 'zwei Komma fünfzig', 'zwei Euros fünfzig', 'zweihundertfünfzig Euro'],
      correctIndex: 0,
      explanationAr: 'نقول الأورو ثم السنت ولا ننطق الفاصلة: zwei Euro fünfzig.',
    },
    {
      id: 'ex-zahlen100-4',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل بالعملة',
      sentenceDe: 'Der Kaffee kostet drei ___ fünfzig.',
      acceptedAnswers: ['Euro'],
      hint: 'العملة الأوروبية',
      explanationAr: 'Euro لا تأخذ s بعد الرقم: drei Euro fünfzig.',
    },
    {
      id: 'ex-zahlen100-5',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: 'Man sagt: Das kostet zwei Euros.',
      isTrue: false,
      explanationAr: 'خطأ. بعد الرقم نقول zwei Euro بلا s.',
    },
    {
      id: 'ex-zahlen100-6',
      type: 'matching',
      level: 'A1',
      promptAr: 'طابق الرقم بالأرقام',
      pairs: [
        { de: 'zweihundert', ar: '200' },
        { de: 'fünfhundert', ar: '500' },
        { de: 'neunhundert', ar: '900' },
        { de: 'eintausend', ar: '1000' },
      ],
      explanationAr: 'hundert = 100، tausend = 1000.',
    },
    {
      id: 'ex-zahlen100-7',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'كيف نقرأ سنة 1995؟',
      questionDe: '',
      options: ['neunzehnhundertfünfundneunzig', 'neunzehnhundertneunundfünfzig', 'zweitausendfünfundneunzig', 'neunhundertfünfundneunzig'],
      correctIndex: 0,
      explanationAr: '1995 = neunzehnhundert + fünfundneunzig. السنوات قبل 2000 تُقرأ بالمئات.',
    },
    {
      id: 'ex-zahlen100-8',
      type: 'ordering',
      level: 'A1',
      promptAr: 'رتّب الكلمات',
      words: ['Euro', 'Das', 'fünf', 'kostet', 'zwanzig'],
      correctOrder: [1, 3, 2, 0, 4],
      explanationAr: 'Das kostet fünf Euro zwanzig. الفعل في المرتبة الثانية، ثم الأورو، ثم السنت.',
    },
    {
      id: 'ex-zahlen100-9',
      type: 'translation',
      level: 'A1',
      promptAr: 'ترجم إلى الألمانية',
      direction: 'ar-to-de',
      sourceText: 'هذا يكلّف خمسة يورو.',
      acceptedAnswers: ['Das kostet fünf Euro.', 'Das kostet fünf Euro'],
      explanationAr: 'Das kostet fünf Euro.',
    },
  ],
  commonMistakes: [
    {
      wrong: 'zwei Euros',
      correct: 'zwei Euro',
      explanationAr: 'بعد الرقم تبقى كلمة Euro كما هي بلا s، وكذلك Cent.',
    },
    {
      wrong: 'zweihundertundfünfzig',
      correct: 'zweihundertfünfzig',
      explanationAr: 'لا نضيف und بعد hundert (إلا في الكلام العفوي النادر). الصيغة المعتمدة بلا und.',
    },
    {
      wrong: 'Das kostet zwei Komma fünfzig.',
      correct: 'Das kostet zwei Euro fünfzig.',
      explanationAr: 'نقرأ السعر بالأورو والسنت ولا ننطق الفاصلة.',
    },
  ],
}
