import type { Lesson } from '@/types'

import { lessonDatum } from './lesson-datum'
import { lessonWochentage } from './lesson-wochentage'

export const lessonFamilie: Lesson = {
  id: 'a1-m02-l01',
  slug: 'familie',
  level: 'A1',
  moduleId: 'a1-m02',
  title: 'Familie',
  titleAr: 'العائلة',
  estimatedMinutes: 15,
  objectivesAr: [
    'تسمية أفراد العائلة الأساسيين بالألمانية',
    'التعرف على الجنس النحوي (der/die/das) لأسماء أفراد العائلة',
    'استخدام صفتَي الملكية "mein" و"meine" في جمل بسيطة',
  ],
  explanation: [
    {
      icon: 'users',
      kickerDe: 'Die Familie',
      tone: 'accent',
      titleAr: 'أفراد العائلة ([[die Familie]])',
      bodyAr:
        'لكل اسم في الألمانية جنس نحوي يجب أن تحفظه معه. لذلك نتعلم كل كلمة مع أداتها: اللون يدلّ على الأداة، واضغط على أي بطاقة لتسمع الكلمة مع أداتها. وتحت كل كلمة صيغة الجمع.',
      blocks: [
        {
          kind: 'tileGrid',
          columns: 4,
          items: [
            { mark: 'die', de: 'Mutter', speakDe: 'die Mutter', ar: 'الأم', exampleDe: 'die Mütter', tone: 'die' },
            { mark: 'der', de: 'Vater', speakDe: 'der Vater', ar: 'الأب', exampleDe: 'die Väter', tone: 'der' },
            { mark: 'der', de: 'Bruder', speakDe: 'der Bruder', ar: 'الأخ', exampleDe: 'die Brüder', tone: 'der' },
            { mark: 'die', de: 'Schwester', speakDe: 'die Schwester', ar: 'الأخت', exampleDe: 'die Schwestern', tone: 'die' },
            { mark: 'das', de: 'Kind', speakDe: 'das Kind', ar: 'الطفل', exampleDe: 'die Kinder', tone: 'das' },
            { mark: 'die', de: 'Eltern', speakDe: 'die Eltern', ar: 'الوالدان — جمع فقط', tone: 'plum' },
            { mark: 'die', de: 'Geschwister', speakDe: 'die Geschwister', ar: 'الإخوة والأخوات — جمع فقط', tone: 'plum' },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'primary',
          icon: 'lightbulb',
          titleAr: 'Eltern وGeschwister بصيغة الجمع فقط',
          bodyAr:
            'نستخدم [[die Eltern]] و[[die Geschwister]] غالباً بصيغة الجمع فقط، فنقول [[Meine Eltern wohnen in Köln.]] مع فعل الجمع، ولا نجمعهما مرة ثانية.',
        },
      ],
    },
    {
      icon: 'sparkles',
      kickerDe: 'mein / meine',
      tone: 'highlight',
      titleAr: 'صفة الملكية [[mein]] و[[meine]]',
      bodyAr:
        'تعني [[mein]] و[[meine]] «my»، أي «ـي» في العربية («أبي»، «أمي»). الصيغة تتبع **جنس الاسم** وعدده: [[mein]] مع المذكر والمحايد، و[[meine]] مع المؤنث ومع الجمع. هذا في حالة الفاعل (Nominativ)، وسنتعلم بقية الحالات في درس صفات الملكية.',
      blocks: [
        {
          kind: 'patternCards',
          cards: [
            {
              titleAr: 'der → mein',
              subAr: 'مذكر',
              formula: 'mein + der-Wort',
              tone: 'der',
              items: [
                { de: 'mein Vater', ar: 'أبي' },
                { de: 'mein Bruder', ar: 'أخي' },
              ],
            },
            {
              titleAr: 'das → mein',
              subAr: 'محايد',
              formula: 'mein + das-Wort',
              tone: 'das',
              items: [{ de: 'mein Kind', ar: 'طفلي' }],
            },
            {
              titleAr: 'die → meine',
              subAr: 'مؤنث',
              formula: 'meine + die-Wort',
              tone: 'die',
              items: [
                { de: 'meine Mutter', ar: 'أمي' },
                { de: 'meine Schwester', ar: 'أختي' },
              ],
            },
            {
              titleAr: 'Plural → meine',
              subAr: 'الجمع',
              formula: 'meine + Plural',
              tone: 'plum',
              items: [
                { de: 'meine Eltern', ar: 'والداي' },
                { de: 'meine Geschwister', ar: 'إخوتي وأخواتي' },
              ],
            },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'accent',
          icon: 'alert',
          titleAr: 'احفظ الجنس مع الكلمة',
          bodyAr:
            'لا تعرف [[mein]] أم [[meine]] إلا إذا عرفت أداة الاسم. لذلك احفظ [[der Vater]] و[[die Mutter]] معاً، ولا تعتمد على الجنس في العربية.',
        },
      ],
    },
  ],
  examples: [
    { de: 'Das ist meine Mutter.', ar: 'هذه أمي.' },
    { de: 'Mein Vater ist 50 Jahre alt.', ar: 'عمر أبي 50 عاماً.' },
    { de: 'Ich habe einen Bruder und zwei Schwestern.', ar: 'لدي أخ وأختان.' },
    { de: 'Wie viele Geschwister hast du?', ar: 'كم عدد إخوتك وأخواتك؟' },
  ],
  vocabulary: [
    { id: 'voc-familie-familie', word: 'Familie', article: 'die', plural: 'Familien', partOfSpeech: 'noun', meaningAr: 'العائلة', level: 'A1', category: 'Familie', example: { de: 'Das ist meine Familie.', ar: 'هذه عائلتي.' } },
    { id: 'voc-familie-mutter', word: 'Mutter', article: 'die', plural: 'Mütter', partOfSpeech: 'noun', meaningAr: 'الأم', level: 'A1', category: 'Familie', example: { de: 'Meine Mutter heißt Laila.', ar: 'اسم أمي ليلى.' } },
    { id: 'voc-familie-vater', word: 'Vater', article: 'der', plural: 'Väter', partOfSpeech: 'noun', meaningAr: 'الأب', level: 'A1', category: 'Familie', example: { de: 'Mein Vater ist Lehrer.', ar: 'أبي معلّم.' } },
    { id: 'voc-familie-bruder', word: 'Bruder', article: 'der', plural: 'Brüder', partOfSpeech: 'noun', meaningAr: 'الأخ', level: 'A1', category: 'Familie', example: { de: 'Mein Bruder heißt Omar.', ar: 'اسم أخي عمر.' } },
    { id: 'voc-familie-schwester', word: 'Schwester', article: 'die', plural: 'Schwestern', partOfSpeech: 'noun', meaningAr: 'الأخت', level: 'A1', category: 'Familie', example: { de: 'Meine Schwester ist Studentin.', ar: 'أختي طالبة جامعية.' } },
    { id: 'voc-familie-kind', word: 'Kind', article: 'das', plural: 'Kinder', partOfSpeech: 'noun', meaningAr: 'الطفل', level: 'A1', category: 'Familie', example: { de: 'Das Kind heißt Mia.', ar: 'اسم الطفلة ميا.' } },
    { id: 'voc-familie-eltern', word: 'Eltern', article: 'die', numberUse: 'only', partOfSpeech: 'noun', meaningAr: 'الوالدان (جمع فقط)', level: 'A1', category: 'Familie', example: { de: 'Meine Eltern wohnen in Köln.', ar: 'والداي يسكنان في كولونيا.' } },
    { id: 'voc-familie-geschwister', word: 'Geschwister', article: 'die', numberUse: 'only', partOfSpeech: 'noun', meaningAr: 'الإخوة والأخوات (جمع فقط)', level: 'A1', category: 'Familie', example: { de: 'Ich habe zwei Geschwister.', ar: 'عندي أخوان اثنان (إخوة أو أخوات).' } },
  ],
  exercises: [
    {
      id: 'ex-familie-1',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'اختر الأداة الصحيحة',
      questionDe: '___ Mutter ist Lehrerin.',
      options: ['Mein', 'Meine', 'Meinen', 'Meins'],
      correctIndex: 1,
      explanationAr: '"Mutter" اسم مؤنث (die)، لذا تُستخدم معها "meine" وليس "mein".',
    },
    {
      id: 'ex-familie-2',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل بصفة الملكية المناسبة',
      sentenceDe: 'Das ist ___ Bruder.',
      acceptedAnswers: ['mein'],
      hint: '"Bruder" اسم مذكر (der)',
      explanationAr: '"Bruder" مذكر، لذا نستخدم "mein" وليس "meine".',
    },
    {
      id: 'ex-familie-3',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: '„Geschwister" wird nur im Plural benutzt.',
      isTrue: true,
      explanationAr: 'صحيح، كلمة "Geschwister" تُستخدم دائماً بصيغة الجمع، ولا يوجد لها مفرد منفصل بهذا اللفظ.',
    },
  ],
  commonMistakes: [
    {
      wrong: 'der Mutter',
      correct: 'die Mutter',
      explanationAr: 'كلمة "Mutter" مؤنثة دائماً، فأداتها الصحيحة هي "die" وليس "der".',
    },
    {
      wrong: 'mein Schwester',
      correct: 'meine Schwester',
      explanationAr: 'بما أن "Schwester" اسم مؤنث، يجب استخدام "meine" بدلاً من "mein".',
    },
  ],
}

export const lessonBerufe: Lesson = {
  id: 'a1-m02-l02',
  slug: 'berufe',
  level: 'A1',
  moduleId: 'a1-m02',
  title: 'Berufe',
  titleAr: 'المهن',
  estimatedMinutes: 15,
  objectivesAr: [
    'تسمية المهن الشائعة بصيغتيها المذكرة والمؤنثة',
    'السؤال عن مهنة شخص والإجابة عنها',
    'استخدام أسماء المهن بدون أداة نكرة بعد الفعل sein',
  ],
  explanation: [
    {
      icon: 'briefcase',
      kickerDe: 'Die Berufe',
      tone: 'accent',
      titleAr: 'المهنة للرجل وللمرأة',
      bodyAr:
        'للمهن صيغتان: مذكّرة بأداة [[der]]، ومؤنثة بأداة [[die]]. وفي معظم المهن نبني المؤنث بإضافة [[-in]] إلى المذكر. اضغط على أي كلمة في الجدول لتسمعها.',
      blocks: [
        {
          kind: 'formula',
          tags: [
            { text: 'der Lehrer', tone: 'der', noteAr: 'معلّم' },
            { text: '+ -in', tone: 'accent', noteAr: 'للمؤنث' },
            { text: 'die Lehrerin', tone: 'die', noteAr: 'معلّمة' },
          ],
        },
        {
          kind: 'table',
          captionAr: 'مهن مألوفة',
          wrap: true,
          columns: [
            { header: 'maskulin', lang: 'de', tone: 'der' },
            { header: 'feminin', lang: 'de', tone: 'die' },
            { header: 'المعنى', lang: 'ar' },
          ],
          rows: [
            ['der Lehrer', 'die Lehrerin', 'معلّم / معلّمة'],
            ['der Student', 'die Studentin', 'طالب / طالبة جامعية'],
            ['der Ingenieur', 'die Ingenieurin', 'مهندس / مهندسة'],
            ['der Arzt', 'die Ärztin', 'طبيب / طبيبة'],
          ],
          emphasisRows: [3],
        },
        {
          kind: 'ruleBox',
          tone: 'highlight',
          icon: 'alert',
          titleAr: 'أحياناً يتغيّر الحرف أيضاً',
          bodyAr:
            'في بعض المهن يتغيّر الحرف مع إضافة -in، مثل [[der Arzt]] ← [[die Ärztin]] حيث يصبح [[a]] إلى [[ä]]. ولهذا تعلّم الصيغتين معاً.',
        },
      ],
    },
    {
      icon: 'message',
      kickerDe: 'Ohne Artikel',
      tone: 'primary',
      titleAr: 'بلا [[ein]] / [[eine]] مع المهنة',
      bodyAr:
        'خلافاً للتعبير المألوف في العربية والإنجليزية، لا نضع [[ein]] أو [[eine]] قبل اسم المهنة بعد [[sein]]. نقول [[Ich bin Lehrer.]] ولا نقول [[Ich bin ein Lehrer.]] للتعريف بمهنتنا. وتعود الأداة عادةً عندما توصَف المهنة بصفة.',
      blocks: [
        {
          kind: 'compare',
          titleAr: 'جرّب بنفسك: هل نضع الأداة؟',
          modes: [
            {
              labelAr: 'مهنة بلا وصف',
              captionAr: 'بلا أداة: الجملة تعرّف بالمهنة مباشرة.',
              parts: [{ text: 'Ich', tone: 'accent' }, { text: 'bin', tone: 'primary' }, { text: 'Lehrer.' }],
            },
            {
              labelAr: 'مهنة موصوفة',
              captionAr: 'مع الصفة تعود الأداة: ein guter Lehrer.',
              parts: [
                { text: 'Ich', tone: 'accent' },
                { text: 'bin', tone: 'primary' },
                { text: 'ein guter', tone: 'highlight' },
                { text: 'Lehrer.' },
              ],
            },
          ],
        },
        {
          kind: 'mistakes',
          items: [
            {
              wrong: 'Ich bin ein Lehrer.',
              correct: 'Ich bin Lehrer.',
              explanationAr: 'عند التعريف بمهنتك نحذف [[ein]]. وللمرأة نقول [[Ich bin Lehrerin.]]',
            },
          ],
        },
      ],
    },
    {
      icon: 'message',
      kickerDe: 'Nach dem Beruf fragen',
      tone: 'success',
      titleAr: 'كيف نسأل عن المهنة ونجيب؟',
      bodyAr:
        'نسأل بصيغة [[Was … von Beruf?]]، فنقول [[Was bist du von Beruf?]] مع [[du]]، و[[Was sind Sie von Beruf?]] مع [[Sie]]. ونجيب بـ [[sein]] أو [[arbeiten als]].',
      blocks: [
        {
          kind: 'examples',
          columns: 1,
          items: [
            { de: 'Was bist du von Beruf?', ar: 'ما مهنتك؟ (غير رسمي)', badge: 'du' },
            { de: 'Was sind Sie von Beruf?', ar: 'ما مهنتك؟ (رسمي)', badge: 'Sie' },
            { de: 'Ich bin **Ärztin**.', ar: 'أنا طبيبة.', badge: 'Antwort', tone: 'success' },
            { de: 'Sie arbeitet **als Krankenschwester**.', ar: 'هي تعمل كممرضة.', badge: 'Antwort', tone: 'success' },
          ],
        },
      ],
    },
  ],
  examples: [
    { de: 'Was bist du von Beruf?', ar: 'ما مهنتك؟' },
    { de: 'Ich bin Ärztin.', ar: 'أنا طبيبة.' },
    { de: 'Er ist Ingenieur.', ar: 'هو مهندس.' },
    { de: 'Sie arbeitet als Krankenschwester.', ar: 'هي تعمل كممرضة.' },
  ],
  vocabulary: [
    { id: 'voc-berufe-beruf', word: 'Beruf', article: 'der', plural: 'Berufe', partOfSpeech: 'noun', meaningAr: 'المهنة', level: 'A1', category: 'Berufe', example: { de: 'Was ist dein Beruf?', ar: 'ما هي مهنتك؟' } },
    { id: 'voc-berufe-lehrer', word: 'Lehrer / Lehrerin', article: 'der', plural: 'Lehrer / Lehrerinnen', partOfSpeech: 'noun', meaningAr: 'معلّم / معلّمة', level: 'A1', category: 'Berufe', example: { de: 'Er ist Lehrer, sie ist Lehrerin.', ar: 'هو معلّم وهي معلّمة.' } },
    { id: 'voc-berufe-arzt', word: 'Arzt / Ärztin', article: 'der', plural: 'Ärzte / Ärztinnen', partOfSpeech: 'noun', meaningAr: 'طبيب / طبيبة', level: 'A1', category: 'Berufe', example: { de: 'Meine Schwester ist Ärztin.', ar: 'أختي طبيبة.' } },
    { id: 'voc-berufe-ingenieur', word: 'Ingenieur / Ingenieurin', article: 'der', plural: 'Ingenieure / Ingenieurinnen', partOfSpeech: 'noun', meaningAr: 'مهندس / مهندسة', level: 'A1', category: 'Berufe', example: { de: 'Mein Bruder ist Ingenieur.', ar: 'أخي مهندس.' } },
    { id: 'voc-berufe-student', word: 'Student / Studentin', article: 'der', plural: 'Studenten / Studentinnen', partOfSpeech: 'noun', meaningAr: 'طالب / طالبة (جامعي)', level: 'A1', category: 'Berufe', example: { de: 'Ich bin Student in Berlin.', ar: 'أنا طالب جامعي في برلين.' } },
    { id: 'voc-berufe-arbeiten', word: 'arbeiten', partOfSpeech: 'verb', meaningAr: 'يعمل', level: 'A1', category: 'Berufe', verb: { praeteritum: 'arbeitete', partizip: 'gearbeitet', auxiliary: 'haben' }, example: { de: 'Ich arbeite in Berlin.', ar: 'أعمل في برلين.' } },
  ],
  exercises: [
    {
      id: 'ex-berufe-1',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'ما الصيغة المؤنثة لكلمة "Lehrer"؟',
      questionDe: '',
      options: ['Lehrerin', 'Lehrerine', 'Lehrern', 'Lehrera'],
      correctIndex: 0,
      explanationAr: 'تُبنى الصيغة المؤنثة بإضافة "-in" إلى الصيغة المذكرة: Lehrer ← Lehrerin.',
    },
    {
      id: 'ex-berufe-2',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: '„Ich bin ein Lehrer" ist die typische Standardform.',
      isTrue: false,
      explanationAr: 'الصيغة المعتادة بدون صفة هي "Ich bin Lehrer" بدون أداة نكرة.',
    },
    {
      id: 'ex-berufe-3',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل الجملة',
      sentenceDe: 'Ich bin ___. (طبيبة)',
      acceptedAnswers: ['Ärztin'],
      explanationAr: 'الصيغة المؤنثة لكلمة "Arzt" هي "Ärztin".',
    },
  ],
  commonMistakes: [
    {
      wrong: 'Ich bin eine Lehrerin arbeiten.',
      correct: 'Ich bin Lehrerin. / Ich arbeite als Lehrerin.',
      explanationAr: 'لا يصح الجمع بين "sein" والفعل "arbeiten" في جملة واحدة دون رابط صحيح؛ استخدم إحدى الصيغتين المنفصلتين.',
    },
    {
      wrong: 'Er ist Krankenschwester.',
      correct: 'Er ist Krankenpfleger. / Sie ist Krankenschwester.',
      explanationAr: '"Krankenschwester" صيغة مؤنثة فقط؛ الصيغة المذكرة المقابلة هي "Krankenpfleger".',
    },
  ],
}

export const lessonTagesablauf: Lesson = {
  id: 'a1-m02-l03',
  slug: 'tagesablauf',
  level: 'A1',
  moduleId: 'a1-m02',
  title: 'Tagesablauf',
  titleAr: 'الروتين اليومي',
  estimatedMinutes: 18,
  objectivesAr: [
    'وصف روتين يومي بسيط باستخدام أفعال منفصلة (trennbare Verben)',
    'ترتيب الأحداث زمنياً باستخدام zuerst / dann / danach',
    'وضع الفعل المنفصل الملحق في نهاية الجملة بشكل صحيح',
  ],
  explanation: [
    {
      icon: 'clock',
      kickerDe: 'Trennbare Verben',
      tone: 'accent',
      titleAr: 'الأفعال المنفصلة ([[trennbare Verben]])',
      bodyAr:
        'بعض الأفعال الألمانية تتكوّن من بادئة وفعل أساسي. في المضارع ينفصل الجزءان: يبقى الفعل في المرتبة الثانية، وتنتقل البادئة إلى **آخر الجملة**.',
      blocks: [
        {
          kind: 'compare',
          titleAr: 'جرّب بنفسك: المصدر أم الجملة؟',
          modes: [
            {
              labelAr: 'المصدر',
              captionAr: 'في المصدر يبقى الجزءان معاً.',
              parts: [{ text: 'auf', tone: 'accent' }, { text: 'stehen', tone: 'primary' }],
            },
            {
              labelAr: 'في الجملة',
              captionAr: 'الفعل في المرتبة 2، والبادئة auf في النهاية.',
              parts: [
                { text: 'Ich', tone: 'highlight' },
                { text: 'stehe', tone: 'primary' },
                { text: 'um sieben Uhr' },
                { text: 'auf.', tone: 'accent' },
              ],
            },
          ],
        },
        {
          kind: 'sentence',
          tokens: [
            { text: 'Ich', role: 'الفاعل' },
            { text: 'stehe', role: 'الفعل: المرتبة 2' },
            { text: 'um sieben Uhr', role: 'الوقت' },
            { text: 'auf.', role: 'البادئة في النهاية' },
          ],
          ar: 'أستيقظ الساعة السابعة.',
        },
        {
          kind: 'sentence',
          tokens: [
            { text: 'Am Abend', role: 'الوقت: المرتبة 1' },
            { text: 'sehe', role: 'الفعل: المرتبة 2' },
            { text: 'ich', role: 'الفاعل' },
            { text: 'fern.', role: 'البادئة في النهاية' },
          ],
          ar: 'في المساء أشاهد التلفاز.',
        },
      ],
    },
    {
      icon: 'hash',
      kickerDe: 'Die Reihenfolge',
      tone: 'primary',
      titleAr: 'ترتيب الأحداث',
      bodyAr:
        'نربط أحداث اليوم بكلمات الترتيب. اضغط على أي بطاقة لتسمع الكلمة، وانظر إلى الجملة التي تحتها.',
      blocks: [
        {
          kind: 'tileGrid',
          columns: 3,
          tone: 'primary',
          items: [
            { mark: '1', de: 'zuerst', ar: 'أولاً', exampleDe: 'Zuerst stehe ich auf.', tone: 'accent' },
            { mark: '2', de: 'dann', ar: 'ثم', exampleDe: 'Dann frühstücke ich.', tone: 'primary' },
            { mark: '3', de: 'danach', ar: 'بعد ذلك', exampleDe: 'Danach arbeite ich.', tone: 'highlight' },
          ],
        },
        {
          kind: 'formula',
          tags: [
            { text: 'Zuerst', tone: 'accent', noteAr: 'المرتبة 1' },
            { text: 'stehe', tone: 'primary', noteAr: 'الفعل: المرتبة 2' },
            { text: 'ich', tone: 'highlight', noteAr: 'الفاعل' },
            { text: 'auf.', tone: 'plum', noteAr: 'البادئة' },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'highlight',
          icon: 'lightbulb',
          titleAr: 'بعد كلمة الترتيب يأتي الفعل ثم الفاعل',
          bodyAr:
            'عندما تبدأ الجملة بـ [[zuerst]] أو [[dann]] أو [[danach]] يبقى الفعل في **المرتبة الثانية**، ويتأخر الفاعل بعده: [[Dann frühstücke ich.]] وليس [[Dann ich frühstücke.]]',
        },
      ],
    },
  ],
  examples: [
    { de: 'Ich stehe um sieben Uhr auf.', ar: 'أستيقظ الساعة السابعة.' },
    { de: 'Dann frühstücke ich.', ar: 'ثم أتناول الفطور.' },
    { de: 'Danach arbeite ich bis fünf Uhr.', ar: 'بعد ذلك أعمل حتى الساعة الخامسة.' },
    { de: 'Am Abend sehe ich fern.', ar: 'في المساء أشاهد التلفاز.' },
  ],
  vocabulary: [
    { id: 'voc-tagesablauf-aufstehen', word: 'aufstehen', partOfSpeech: 'verb', meaningAr: 'يستيقظ / ينهض', level: 'A1', category: 'Tagesablauf', verb: { praeteritum: 'stand', partizip: 'aufgestanden', auxiliary: 'sein', separablePrefix: 'auf' }, example: { de: 'Ich stehe früh auf.', ar: 'أستيقظ باكراً.' } },
    { id: 'voc-tagesablauf-fruehstuecken', word: 'frühstücken', partOfSpeech: 'verb', meaningAr: 'يتناول الفطور', level: 'A1', category: 'Tagesablauf', verb: { praeteritum: 'frühstückte', partizip: 'gefrühstückt', auxiliary: 'haben' }, example: { de: 'Ich frühstücke um sieben Uhr.', ar: 'أتناول الفطور في الساعة السابعة.' } },
    { id: 'voc-tagesablauf-arbeiten', word: 'arbeiten', partOfSpeech: 'verb', meaningAr: 'يعمل', level: 'A1', category: 'Tagesablauf', verb: { praeteritum: 'arbeitete', partizip: 'gearbeitet', auxiliary: 'haben' }, example: { de: 'Er arbeitet von Montag bis Freitag.', ar: 'يعمل من الاثنين إلى الجمعة.' } },
    { id: 'voc-tagesablauf-schlafen', word: 'schlafen', partOfSpeech: 'verb', meaningAr: 'ينام', level: 'A1', category: 'Tagesablauf', verb: { present: ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen'], praeteritum: 'schlief', partizip: 'geschlafen', auxiliary: 'haben' }, example: { de: 'Das Kind schläft.', ar: 'الطفل نائم.' } },
    { id: 'voc-tagesablauf-morgen', word: 'Morgen', article: 'der', plural: 'Morgen', partOfSpeech: 'noun', meaningAr: 'الصباح', level: 'A1', category: 'Tagesablauf', example: { de: 'Am Morgen trinke ich Kaffee.', ar: 'في الصباح أشرب القهوة.' } },
    { id: 'voc-tagesablauf-abend', word: 'Abend', article: 'der', plural: 'Abende', partOfSpeech: 'noun', meaningAr: 'المساء', level: 'A1', category: 'Tagesablauf', example: { de: 'Am Abend sehe ich fern.', ar: 'في المساء أشاهد التلفاز.' } },
    { id: 'voc-tagesablauf-dann', word: 'dann', partOfSpeech: 'adverb', meaningAr: 'ثم', level: 'A1', category: 'Tagesablauf', example: { de: 'Zuerst esse ich, dann arbeite ich.', ar: 'أولاً آكل، ثم أعمل.' } },
  ],
  exercises: [
    {
      id: 'ex-tagesablauf-1',
      type: 'ordering',
      level: 'A1',
      promptAr: 'رتب الكلمات لتكوين جملة صحيحة',
      words: ['auf', 'Ich', 'sieben', 'um', 'Uhr', 'stehe'],
      correctOrder: [1, 5, 3, 2, 4, 0],
      explanationAr: 'الترتيب الصحيح: "Ich stehe um sieben Uhr auf." — البادئة المنفصلة "auf" تنتقل إلى نهاية الجملة.',
    },
    {
      id: 'ex-tagesablauf-2',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'أين تقع البادئة "auf" من فعل "aufstehen" في المضارع؟',
      questionDe: '',
      options: ['في بداية الجملة', 'في نهاية الجملة', 'قبل الفعل مباشرة', 'لا تنفصل أبداً'],
      correctIndex: 1,
      explanationAr: 'في الأفعال المنفصلة، تنتقل البادئة إلى نهاية الجملة الرئيسية عند تصريف الفعل في المضارع.',
    },
    {
      id: 'ex-tagesablauf-3',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل الجملة بالكلمة المناسبة',
      sentenceDe: 'Zuerst stehe ich auf, ___ frühstücke ich.',
      acceptedAnswers: ['dann'],
      explanationAr: '"dann" (ثم) تربط الحدث الثاني بالحدث الأول في تسلسل الروتين اليومي.',
    },
  ],
  commonMistakes: [
    {
      wrong: 'Ich aufstehe um sieben Uhr.',
      correct: 'Ich stehe um sieben Uhr auf.',
      explanationAr: 'لا يُستخدم الفعل المنفصل ككتلة واحدة في المضارع؛ يجب فصل البادئة "auf" ووضعها في نهاية الجملة.',
    },
    {
      wrong: 'Ich stehe auf um sieben Uhr.',
      correct: 'Ich stehe um sieben Uhr auf.',
      explanationAr: 'البادئة المنفصلة تنتقل إلى آخر الجملة تماماً، وليس مباشرة بعد الفعل.',
    },
  ],
}

export const lessonUhrzeit: Lesson = {
  id: 'a1-m02-l04',
  slug: 'uhrzeit',
  level: 'A1',
  moduleId: 'a1-m02',
  title: 'Uhrzeit',
  titleAr: 'الوقت',
  estimatedMinutes: 18,
  taglineAr:
    'كيف تسأل عن الوقت وتجيب عنه: الطريقة اليومية بـ nach وvor وhalb، والطريقة الرسمية بنظام الـ24 ساعة.',
  heroExample: { de: 'Es ist halb drei.', ar: 'الساعة الثانية والنصف (2:30).' },
  objectivesAr: [
    'السؤال عن الوقت والإجابة عنه',
    'التمييز بين الوقت الرسمي (24 ساعة) وغير الرسمي',
    'فهم استخدام "halb" بشكل صحيح في العد غير الرسمي',
  ],
  explanation: [
    {
      icon: 'clock',
      kickerDe: 'Wie spät ist es?',
      tone: 'accent',
      titleAr: 'السؤال عن الوقت',
      bodyAr: 'نسأل بإحدى صيغتين، والجواب يبدأ دائماً بـ [[Es ist …]].',
      blocks: [
        {
          kind: 'formula',
          tags: [
            { text: 'Es ist', tone: 'primary', noteAr: 'تبدأ بها الإجابة' },
            { text: 'drei Uhr', tone: 'accent', noteAr: 'الوقت' },
          ],
        },
        {
          kind: 'examples',
          columns: 2,
          items: [
            { de: 'Wie spät ist es?', ar: 'كم الساعة؟', badge: 'سؤال' },
            { de: 'Wie viel Uhr ist es?', ar: 'كم الساعة؟', badge: 'سؤال' },
          ],
        },
      ],
    },
    {
      icon: 'clock',
      kickerDe: 'Die Uhr lesen',
      tone: 'primary',
      titleAr: 'قراءة الساعة بطريقتين',
      bodyAr:
        'للوقت صيغتان: اليومية، وفيها [[Viertel]] و[[halb]] و[[nach]] و[[vor]]، والرسمية بنظام 24 ساعة، وتُستخدم في القطارات والإعلانات والمواعيد. غيّر الوقت على الساعة وشاهد كيف يُقال.',
      blocks: [
        {
          kind: 'clock',
          titleAr: 'اضبط الساعة',
          captionAr: 'اختر الساعة والدقيقة أو اضغط على وقت جاهز، ثم اضغط على الجملة لتسمعها.',
          presets: [
            { hour: 3, minute: 30 },
            { hour: 3, minute: 0 },
            { hour: 3, minute: 15 },
            { hour: 3, minute: 45 },
            { hour: 8, minute: 10 },
            { hour: 14, minute: 30 },
          ],
        },
        {
          kind: 'table',
          wrap: true,
          captionAr: 'الوقت نفسه بالصيغتين',
          columns: [
            { header: 'الوقت', lang: 'ar' },
            { header: 'Im Alltag', lang: 'de', tone: 'accent' },
            { header: 'Offiziell', lang: 'de', tone: 'primary' },
          ],
          rows: [
            ['8:00', 'acht Uhr', 'acht Uhr'],
            ['8:15', 'Viertel nach acht', 'acht Uhr fünfzehn'],
            ['8:30', 'halb neun', 'acht Uhr dreißig'],
            ['8:45', 'Viertel vor neun', 'acht Uhr fünfundvierzig'],
            ['8:50', 'zehn vor neun', 'acht Uhr fünfzig'],
          ],
          emphasisRows: [2],
        },
      ],
    },
    {
      icon: 'clock',
      kickerDe: 'Achtung: halb',
      tone: 'error',
      titleAr: 'تنبيه مهم: halb تعني نصف الطريق إلى الساعة القادمة',
      bodyAr:
        'في الألمانية، [[halb]] تشير إلى النصف المتبقي قبل الساعة القادمة، لا إلى ما بعد الساعة الحالية. فـ [[halb drei]] هي 2:30 وليست 3:30.',
      blocks: [
        {
          kind: 'compare',
          titleAr: 'جرّب بنفسك: انظر أي ساعة تُذكر',
          modes: [
            {
              labelAr: '2:15',
              captionAr: 'الساعة الثانية والربع: مضى ربع الساعة الثانية، فنذكر zwei.',
              parts: [
                { text: 'Viertel nach', tone: 'accent' },
                { text: 'zwei', tone: 'primary' },
              ],
            },
            {
              labelAr: '2:30',
              captionAr: 'نصف الطريق إلى الثالثة: لذلك نذكر drei لا zwei.',
              parts: [
                { text: 'halb', tone: 'error' },
                { text: 'drei', tone: 'primary' },
              ],
            },
            {
              labelAr: '2:45',
              captionAr: 'ربع ساعة قبل الثالثة: نذكر drei أيضاً.',
              parts: [
                { text: 'Viertel vor', tone: 'accent' },
                { text: 'drei', tone: 'primary' },
              ],
            },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'success',
          icon: 'check',
          titleAr: 'قاعدة الاختيار: أي ساعة أذكر؟',
          bodyAr:
            'مع [[nach]] أذكر الساعة التي مضت: [[Viertel nach zwei]] = 2:15. ومع [[vor]] و[[halb]] أذكر الساعة القادمة: [[Viertel vor drei]] = 2:45، و[[halb drei]] = 2:30.',
        },
      ],
    },
  ],
  examples: [
    { de: 'Wie spät ist es?', ar: 'كم الساعة؟' },
    { de: 'Es ist drei Uhr.', ar: 'الساعة الثالثة.' },
    { de: 'Es ist halb drei.', ar: 'الساعة الثانية والنصف (2:30).' },
    { de: 'Es ist Viertel nach zwei.', ar: 'الساعة الثانية والربع (2:15).' },
    { de: 'Der Zug fährt um vierzehn Uhr fünfzehn.', ar: 'ينطلق القطار الساعة 14:15.' },
  ],
  vocabulary: [
    { id: 'voc-uhrzeit-uhrzeit', word: 'Uhrzeit', article: 'die', plural: 'Uhrzeiten', partOfSpeech: 'noun', meaningAr: 'الوقت/التوقيت', level: 'A1', category: 'Uhrzeit', example: { de: 'Welche Uhrzeit steht auf dem Ticket?', ar: 'ما الوقت المكتوب على التذكرة؟' } },
    { id: 'voc-uhrzeit-stunde', word: 'Stunde', article: 'die', plural: 'Stunden', partOfSpeech: 'noun', meaningAr: 'الساعة (مدة زمنية)', level: 'A1', category: 'Uhrzeit', example: { de: 'Eine Stunde hat sechzig Minuten.', ar: 'الساعة (المدة) فيها ستون دقيقة.' } },
    { id: 'voc-uhrzeit-minute', word: 'Minute', article: 'die', plural: 'Minuten', partOfSpeech: 'noun', meaningAr: 'الدقيقة', level: 'A1', category: 'Uhrzeit', example: { de: 'Der Bus kommt in fünf Minuten.', ar: 'الحافلة تأتي بعد خمس دقائق.' } },
    { id: 'voc-uhrzeit-halb', word: 'halb', partOfSpeech: 'adverb', meaningAr: 'النصف (قبل الساعة القادمة)', level: 'A1', category: 'Uhrzeit', example: { de: 'Es ist halb vier.', ar: 'الساعة الثالثة والنصف. (halb vier = نصف ساعة قبل الرابعة)' } },
    { id: 'voc-uhrzeit-viertel', word: 'Viertel', article: 'das', plural: 'Viertel', partOfSpeech: 'noun', meaningAr: 'الربع', level: 'A1', category: 'Uhrzeit', example: { de: 'Es ist Viertel nach drei.', ar: 'الساعة الثالثة والربع.' } },
  ],
  exercises: [
    {
      id: 'ex-uhrzeit-1',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'ماذا تعني "halb drei"؟',
      questionDe: '',
      options: ['3:00', '3:30', '2:30', '2:15'],
      correctIndex: 2,
      explanationAr: '"halb drei" تعني النصف في طريقه إلى الثالثة، أي الساعة 2:30 وليس 3:30.',
    },
    {
      id: 'ex-uhrzeit-2',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: '„Viertel nach zwei" bedeutet 2:15 Uhr.',
      isTrue: true,
      explanationAr: 'صحيح، "viertel nach zwei" تعني ربع ساعة بعد الثانية، أي 2:15.',
    },
    {
      id: 'ex-uhrzeit-3',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل السؤال عن الوقت',
      sentenceDe: 'Wie ___ ist es?',
      acceptedAnswers: ['spät'],
      hint: 'السؤال غير الرسمي الشائع عن الوقت',
      explanationAr: 'السؤال المعتاد عن الوقت هو "Wie spät ist es?".',
    },
  ],
  commonMistakes: [
    {
      wrong: 'halb drei = 3:30',
      correct: 'halb drei = 2:30',
      explanationAr: 'هذا من أكثر الأخطاء شيوعاً لدى المتعلمين؛ "halb" تُحسب دائماً بالنسبة إلى الساعة القادمة وليس الحالية.',
    },
    {
      wrong: 'Es ist Uhr drei.',
      correct: 'Es ist drei Uhr.',
      explanationAr: 'الترتيب الصحيح في الألمانية هو الرقم أولاً ثم كلمة "Uhr".',
    },
  ],
}

export const module02Alltag = {
  id: 'a1-m02',
  slug: 'alltag',
  level: 'A1' as const,
  title: 'Alltag',
  titleAr: 'الحياة اليومية',
  order: 2,
  lessons: [lessonFamilie, lessonBerufe, lessonTagesablauf, lessonUhrzeit, lessonWochentage, lessonDatum],
}
