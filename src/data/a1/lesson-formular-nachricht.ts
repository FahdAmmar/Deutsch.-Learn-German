import type { Lesson } from '@/types'

/**
 * A personal-data form and a short message: what the fields of a form are called, how an e-mail address is read
 * aloud, and the frame of an informal or a formal short message (greeting, one or two sentences, closing).
 * Everything is built from sentences the learner already knows (ich bin, ich komme, ich wohne).
 */
export const lessonFormularNachricht: Lesson = {
  id: 'a1-m01-l10',
  slug: 'formular-und-nachricht',
  level: 'A1',
  moduleId: 'a1-m01',
  title: 'Formular und kurze Nachricht',
  titleAr: 'نموذج البيانات الشخصية والرسالة القصيرة',
  estimatedMinutes: 22,
  objectivesAr: [
    'فهم حقول نموذج البيانات: Vorname، Nachname، Geburtsdatum، Wohnort …',
    'قراءة عنوان البريد الإلكتروني بصوت عالٍ: at، Punkt، Bindestrich',
    'كتابة رسالة قصيرة غير رسمية (WhatsApp / SMS) برسالة افتتاح وخاتمة',
    'كتابة رسالة رسمية قصيرة لمعلم أو لشركة بصيغة مناسبة',
  ],
  explanation: [
    {
      icon: 'briefcase',
      kickerDe: 'Das Formular',
      tone: 'accent',
      titleAr: 'حقول النموذج ([[das Formular]])',
      bodyAr:
        'في أي نموذج ألماني تجد الحقول نفسها تقريباً. اضغط على أي كلمة في الجدول لتسمعها، وانظر إلى المثال المكتوب أمام كل حقل.',
      blocks: [
        {
          kind: 'table',
          captionAr: 'نموذج مملوء: Omar Haddad',
          wrap: true,
          columns: [
            { header: 'Feld', lang: 'de', tone: 'accent' },
            { header: 'المعنى', lang: 'ar' },
            { header: 'Beispiel', lang: 'de', tone: 'primary' },
          ],
          rows: [
            ['Vorname', 'الاسم الأول', 'Omar'],
            ['Nachname', 'اسم العائلة', 'Haddad'],
            ['Geburtsdatum', 'تاريخ الميلاد', '12.03.1995'],
            ['Wohnort', 'مكان السكن', 'Berlin'],
            ['Straße', 'الشارع', 'Goethestraße'],
            ['Hausnummer', 'رقم البيت', '12'],
            ['Postleitzahl (PLZ)', 'الرمز البريدي', '10115'],
            ['Telefon', 'الهاتف', '0171 234 56 78'],
            ['E-Mail', 'البريد الإلكتروني', 'omar.haddad@mail.de'],
            ['Familienstand', 'الحالة الاجتماعية', 'ledig'],
            ['Unterschrift', 'التوقيع', '—'],
          ],
        },
        {
          kind: 'patternCards',
          cards: [
            {
              titleAr: 'Familienstand',
              subAr: 'الحالة الاجتماعية',
              tone: 'accent',
              items: [
                { de: 'ledig', ar: 'أعزب / عزباء' },
                { de: 'verheiratet', ar: 'متزوج / متزوجة' },
              ],
            },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'highlight',
          icon: 'alert',
          titleAr: 'Vorname ليس اسم العائلة',
          bodyAr:
            '[[Vorname]] هو اسمك الأول، و[[Nachname]] (أو [[Familienname]]) هو اسم العائلة. اكتب اسمك كما هو مكتوب في جواز السفر.',
        },
      ],
    },
    {
      icon: 'book',
      kickerDe: 'Ausfüllen',
      tone: 'primary',
      titleAr: 'ملء النموذج',
      bodyAr:
        'التاريخ يُكتب **يوم.شهر.سنة** بالنقاط. والفعل [[ausfüllen]] (يملأ) منفصل: يبقى جزؤه [[aus]] في آخر الجملة.',
      blocks: [
        {
          kind: 'examples',
          columns: 1,
          items: [
            { de: 'Bitte füllen Sie das Formular **aus**.', ar: 'من فضلك املأ النموذج. (رسمي)' },
            { de: 'Ich fülle das Formular **aus**.', ar: 'أنا أملأ النموذج.' },
          ],
        },
        {
          kind: 'sentence',
          tokens: [
            { text: 'Ich', role: 'الفاعل' },
            { text: 'fülle', role: 'الفعل' },
            { text: 'das Formular', role: 'المفعول' },
            { text: 'aus.', role: 'جزء الفعل' },
          ],
          ar: 'أنا أملأ النموذج.',
        },
        {
          kind: 'table',
          captionAr: 'كيف نكتب التاريخ؟',
          wrap: true,
          columns: [
            { header: 'Tag', lang: 'de' },
            { header: 'Monat', lang: 'de' },
            { header: 'Jahr', lang: 'de' },
          ],
          rows: [['12.', '03.', '1995']],
        },
      ],
    },
    {
      icon: 'phone',
      kickerDe: 'Die E-Mail-Adresse',
      tone: 'plum',
      titleAr: 'كيف نقرأ البريد الإلكتروني؟',
      bodyAr:
        'نقرأ العنوان **رمزاً رمزاً**. هذا ما تحتاجه عندما تُملي بريدك على موظف أو عبر الهاتف.',
      blocks: [
        {
          kind: 'tileGrid',
          columns: 4,
          tone: 'plum',
          items: [
            { mark: '@', de: 'at', ar: 'علامة @' },
            { mark: '.', de: 'Punkt', ar: 'نقطة' },
            { mark: '-', de: 'Bindestrich', ar: 'شرطة' },
            { mark: '_', de: 'Unterstrich', ar: 'شرطة سفلية' },
          ],
        },
        {
          kind: 'examples',
          columns: 1,
          items: [
            {
              de: 'omar**.**haddad**@**mail**.**de',
              ar: 'نقرأ: omar Punkt haddad at mail Punkt de',
              noteAr: 'كل رمز يُقرأ بكلمته الألمانية، أما الأحرف فنقرؤها كاسم الكلمة أو نتهجّاها.',
            },
          ],
        },
      ],
    },
    {
      icon: 'message',
      kickerDe: 'Eine kurze Nachricht',
      tone: 'highlight',
      titleAr: 'رسالة قصيرة غير رسمية',
      bodyAr:
        'مع صديق نبدأ بتحية ثم جملة أو جملتين، ونختم بوداع. ولا ننسى قاعدة مهمة: بعد الفاصلة التي تلي التحية نبدأ **بحرف صغير** ما لم تكن الكلمة اسماً.',
      blocks: [
        {
          kind: 'patternCards',
          cards: [
            {
              titleAr: 'البداية',
              tone: 'accent',
              items: [
                { de: 'Hallo Anna,', ar: 'مرحباً آنا' },
                { de: 'Liebe Anna,', ar: 'عزيزتي آنا' },
              ],
            },
            {
              titleAr: 'النهاية',
              tone: 'primary',
              items: [
                { de: 'Bis bald!', ar: 'إلى اللقاء قريباً!' },
                { de: 'Liebe Grüße', ar: 'تحياتي (تُختصر LG)' },
                { de: 'Viele Grüße', ar: 'مع أطيب التحيات (تُختصر VG)' },
              ],
            },
          ],
        },
        {
          kind: 'sentence',
          tokens: [
            { text: 'Hallo Anna,', role: 'التحية' },
            { text: 'ich', role: 'حرف صغير بعد الفاصلة' },
            { text: 'bin um 18 Uhr da.', role: 'الرسالة' },
            { text: 'Bis bald!', role: 'الوداع' },
            { text: 'LG Omar', role: 'الاسم' },
          ],
          ar: 'مرحباً آنا، سأكون عندك في السادسة مساءً. إلى اللقاء قريباً! تحياتي، عمر.',
        },
      ],
    },
    {
      icon: 'briefcase',
      kickerDe: 'Eine formelle Nachricht',
      tone: 'primary',
      titleAr: 'رسالة رسمية قصيرة',
      bodyAr:
        'مع المعلمة أو الشركة نستعمل [[Sie]]. التحية أكثر رسمية، ونختم بعبارة كاملة ثم الاسم الكامل. ولا نكتب LG في الرسائل الرسمية.',
      blocks: [
        {
          kind: 'compare',
          titleAr: 'غير رسمي أم رسمي؟',
          modes: [
            {
              labelAr: 'مع صديق',
              captionAr: 'du، وتحية بسيطة، واختصار LG.',
              parts: [
                { text: 'Hallo Anna,', tone: 'accent' },
                { text: 'ich komme morgen.' },
                { text: 'LG Omar', tone: 'primary' },
              ],
            },
            {
              labelAr: 'مع المعلمة',
              captionAr: 'Sie، وتحية رسمية، وختام كامل.',
              parts: [
                { text: 'Sehr geehrte Frau Klein,', tone: 'accent' },
                { text: 'ich komme morgen.' },
                { text: 'Mit freundlichen Grüßen Omar Haddad', tone: 'primary' },
              ],
            },
          ],
        },
        {
          kind: 'patternCards',
          cards: [
            {
              titleAr: 'التحية الرسمية',
              tone: 'accent',
              items: [
                { de: 'Liebe Frau Klein,', ar: 'للمعلمة المألوفة' },
                { de: 'Sehr geehrte Frau Klein,', ar: 'رسمي جداً' },
              ],
            },
            {
              titleAr: 'الختام الرسمي',
              tone: 'primary',
              items: [{ de: 'Mit freundlichen Grüßen', ar: 'مع فائق التحية (ثم الاسم الكامل)' }],
            },
          ],
        },
      ],
    },
  ],
  examples: [
    { de: 'Mein Vorname ist Omar und mein Nachname ist Haddad.', ar: 'اسمي الأول عمر واسم عائلتي حداد.' },
    { de: 'Mein Geburtsdatum ist der zwölfte März neunzehnhundertfünfundneunzig.', ar: 'تاريخ ميلادي 12 مارس 1995.' },
    { de: 'Ich wohne in Berlin, in der Goethestraße zwölf.', ar: 'أسكن في برلين في شارع غوته رقم 12.' },
    { de: 'Meine E-Mail ist omar Punkt haddad at mail Punkt de.', ar: 'بريدي الإلكتروني omar.haddad@mail.de.' },
    { de: 'Bitte füllen Sie das Formular aus.', ar: 'من فضلك املأ النموذج.' },
    { de: 'Hallo Anna, ich bin um 18 Uhr da. Bis bald! LG Omar', ar: 'مرحباً آنا، سأكون هناك الساعة 18. إلى اللقاء! مع التحية، عمر' },
    { de: 'Liebe Frau Klein, ich bin heute krank. Ich komme morgen. Viele Grüße, Omar Haddad', ar: 'عزيزتي السيدة كلاين، أنا مريض اليوم. سأحضر غداً. مع التحية، عمر حداد' },
    { de: 'Sehr geehrte Frau Klein, ich komme heute nicht. Mit freundlichen Grüßen, Omar Haddad', ar: 'السيدة كلاين المحترمة، لن أحضر اليوم. مع فائق الاحترام، عمر حداد' },
  ],
  vocabulary: [
    { id: 'voc-formular-formular', word: 'Formular', article: 'das', plural: 'Formulare', partOfSpeech: 'noun', meaningAr: 'النموذج (الاستمارة)', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Das Formular ist kurz.', ar: 'النموذج قصير.' } },
    { id: 'voc-formular-vorname', word: 'Vorname', article: 'der', plural: 'Vornamen', partOfSpeech: 'noun', meaningAr: 'الاسم الأول', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Mein Vorname ist Omar.', ar: 'اسمي الأول عمر.' } },
    { id: 'voc-formular-nachname', word: 'Nachname', article: 'der', plural: 'Nachnamen', partOfSpeech: 'noun', meaningAr: 'اسم العائلة', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Mein Nachname ist Haddad.', ar: 'اسم عائلتي حداد.' } },
    { id: 'voc-formular-geburtsdatum', word: 'Geburtsdatum', article: 'das', plural: 'Geburtsdaten', partOfSpeech: 'noun', meaningAr: 'تاريخ الميلاد', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Wie ist Ihr Geburtsdatum?', ar: 'ما تاريخ ميلادكم؟' } },
    { id: 'voc-formular-geburtsort', word: 'Geburtsort', article: 'der', plural: 'Geburtsorte', partOfSpeech: 'noun', meaningAr: 'مكان الولادة', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Mein Geburtsort ist Damaskus.', ar: 'مكان ولادتي دمشق.' } },
    { id: 'voc-formular-wohnort', word: 'Wohnort', article: 'der', plural: 'Wohnorte', partOfSpeech: 'noun', meaningAr: 'مكان السكن', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Mein Wohnort ist Berlin.', ar: 'مكان سكني برلين.' } },
    { id: 'voc-formular-adresse', word: 'Adresse', article: 'die', plural: 'Adressen', partOfSpeech: 'noun', meaningAr: 'العنوان', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Wie ist Ihre Adresse?', ar: 'ما عنوانكم؟' } },
    { id: 'voc-formular-familienstand', word: 'Familienstand', article: 'der', numberUse: 'none', partOfSpeech: 'noun', meaningAr: 'الحالة الاجتماعية', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Mein Familienstand ist ledig.', ar: 'حالتي الاجتماعية أعزب.' } },
    { id: 'voc-formular-ledig', word: 'ledig', partOfSpeech: 'adjective', meaningAr: 'أعزب / عزباء', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Meine Schwester ist noch ledig.', ar: 'أختي ما زالت عزباء.' } },
    { id: 'voc-formular-verheiratet', word: 'verheiratet', partOfSpeech: 'adjective', meaningAr: 'متزوج / متزوجة', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Mein Bruder ist verheiratet.', ar: 'أخي متزوج.' } },
    { id: 'voc-formular-unterschrift', word: 'Unterschrift', article: 'die', plural: 'Unterschriften', partOfSpeech: 'noun', meaningAr: 'التوقيع', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Hier fehlt noch Ihre Unterschrift.', ar: 'ينقص هنا توقيعكم.' } },
    { id: 'voc-formular-email', word: 'E-Mail', article: 'die', plural: 'E-Mails', partOfSpeech: 'noun', meaningAr: 'البريد الإلكتروني (رسالة)', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Ich schreibe eine E-Mail an Frau Klein.', ar: 'أكتب بريداً إلكترونياً للسيدة كلاين.' } },
    { id: 'voc-formular-nachricht', word: 'Nachricht', article: 'die', plural: 'Nachrichten', partOfSpeech: 'noun', meaningAr: 'الرسالة (القصيرة)', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Anna schickt mir eine Nachricht.', ar: 'آنا ترسل لي رسالة.' } },
    { id: 'voc-formular-gruss', word: 'Gruß', article: 'der', plural: 'Grüße', partOfSpeech: 'noun', meaningAr: 'التحية', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Viele Grüße an deine Familie!', ar: 'تحياتي الكثيرة لعائلتك!' } },
    { id: 'voc-formular-ausfuellen', word: 'ausfüllen', partOfSpeech: 'verb', meaningAr: 'يملأ (نموذجاً)', level: 'A1', category: 'Formular und Nachricht', verb: { praeteritum: 'füllte', partizip: 'ausgefüllt', auxiliary: 'haben', separablePrefix: 'aus' }, example: { de: 'Ich fülle das Formular aus.', ar: 'أملأ النموذج.' } },
    { id: 'voc-formular-bis-bald', word: 'Bis bald!', partOfSpeech: 'phrase', meaningAr: 'إلى اللقاء قريباً!', level: 'A1', category: 'Formular und Nachricht', example: { de: 'Ich schreibe dir morgen. Bis bald!', ar: 'سأكتب لك غداً. إلى اللقاء قريباً!' } },
  ],
  exercises: [
    {
      id: 'ex-formular-1',
      type: 'matching',
      level: 'A1',
      promptAr: 'طابق حقل النموذج بمعناه',
      pairs: [
        { de: 'Vorname', ar: 'الاسم الأول' },
        { de: 'Nachname', ar: 'اسم العائلة' },
        { de: 'Wohnort', ar: 'مكان السكن' },
        { de: 'Geburtsort', ar: 'مكان الولادة' },
      ],
      explanationAr: 'Vorname = الاسم الأول، وNachname = اسم العائلة.',
    },
    {
      id: 'ex-formular-2',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'اسمك عمر حداد. أين تكتب "Haddad"؟',
      questionDe: '',
      options: ['Nachname', 'Vorname', 'Wohnort', 'Geburtsdatum'],
      correctIndex: 0,
      explanationAr: 'حداد اسم العائلة، أي Nachname.',
    },
    {
      id: 'ex-formular-3',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'كيف نقرأ الرمز @ في عنوان البريد؟',
      questionDe: '',
      options: ['at', 'Punkt', 'Unterstrich', 'Bindestrich'],
      correctIndex: 0,
      explanationAr: '@ = at، والنقطة = Punkt، والشرطة = Bindestrich، والشرطة السفلية = Unterstrich.',
    },
    {
      id: 'ex-formular-4',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل بقراءة النقطة',
      sentenceDe: 'omar ___ haddad at mail Punkt de',
      acceptedAnswers: ['Punkt'],
      hint: 'النقطة',
      explanationAr: 'النقطة في عنوان البريد تُقرأ Punkt.',
    },
    {
      id: 'ex-formular-5',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'أيّ خاتمة تناسب رسالة لصديقة؟',
      questionDe: '',
      options: ['Mit freundlichen Grüßen', 'Liebe Grüße', 'Sehr geehrte Damen und Herren', 'Guten Tag'],
      correctIndex: 1,
      explanationAr: 'Liebe Grüße (أو LG) للأصدقاء. أما Mit freundlichen Grüßen فللرسائل الرسمية.',
    },
    {
      id: 'ex-formular-6',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: 'Nach „Hallo Anna,“ schreibt man das nächste Wort klein, zum Beispiel „ich“.',
      isTrue: true,
      explanationAr: 'صحيح. بعد فاصلة التحية نبدأ بحرف صغير ما لم تكن الكلمة اسماً.',
    },
    {
      id: 'ex-formular-7',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل بالفعل المنفصل',
      sentenceDe: 'Ich fülle das Formular ___.',
      acceptedAnswers: ['aus'],
      hint: 'ausfüllen',
      explanationAr: 'ausfüllen فعل منفصل: Ich fülle das Formular aus.',
    },
    {
      id: 'ex-formular-8',
      type: 'ordering',
      level: 'A1',
      promptAr: 'رتّب الكلمات',
      words: ['Nachricht', 'schreibe', 'eine', 'Ich'],
      correctOrder: [3, 1, 2, 0],
      explanationAr: 'Ich schreibe eine Nachricht.',
    },
    {
      id: 'ex-formular-9',
      type: 'translation',
      level: 'A1',
      promptAr: 'ترجم إلى الألمانية',
      direction: 'ar-to-de',
      sourceText: 'اسمي الأول عمر واسم عائلتي حداد.',
      acceptedAnswers: ['Mein Vorname ist Omar und mein Nachname ist Haddad.', 'Mein Vorname ist Omar und mein Nachname ist Haddad'],
      explanationAr: 'Mein Vorname ist Omar und mein Nachname ist Haddad.',
    },
  ],
  commonMistakes: [
    {
      wrong: 'Hallo Anna, Ich komme um 18 Uhr.',
      correct: 'Hallo Anna, ich komme um 18 Uhr.',
      explanationAr: 'بعد فاصلة التحية نكتب ich بحرف صغير.',
    },
    {
      wrong: 'Sehr geehrte Frau Klein, ... LG Omar',
      correct: 'Sehr geehrte Frau Klein, ... Mit freundlichen Grüßen, Omar Haddad',
      explanationAr: 'LG للأصدقاء فقط. الرسالة الرسمية تنتهي بـ Mit freundlichen Grüßen.',
    },
    {
      wrong: 'Name: Omar (في خانة Nachname)',
      correct: 'Vorname: Omar / Nachname: Haddad',
      explanationAr: 'في النماذج الألمانية خانتان منفصلتان: الاسم الأول واسم العائلة.',
    },
  ],
}
