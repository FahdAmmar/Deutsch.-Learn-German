import type { Lesson } from '@/types'
import { lessonUndOderAber } from './lesson-und-oder-aber'

export const lessonSein: Lesson = {
  id: 'a1-m03-l01',
  slug: 'sein',
  level: 'A1',
  moduleId: 'a1-m03',
  title: 'sein',
  titleAr: 'فعل الكينونة sein',
  estimatedMinutes: 15,
  objectivesAr: [
    'حفظ تصريف الفعل الشاذ "sein" (يكون) في المضارع مع كل الضمائر',
    'استخدام "sein" لوصف الهوية، الصفات، والانتماء',
    'تمييز التصريف الصحيح لكل ضمير',
  ],
  explanation: [
    {
      icon: 'sparkles',
      kickerDe: 'Konjugation',
      tone: 'accent',
      titleAr: 'تصريف [[sein]] (يكون)',
      bodyAr:
        'فعل [[sein]] من أهم الأفعال الشاذة، وتصريفه لا يشبه أي فعل آخر، فاحفظه كاملاً لأنه يظهر في كل مكان تقريباً. اضغط على أي صيغة لتسمعها.',
      blocks: [
        {
          kind: 'table',
          captionAr: 'sein في المضارع',
          wrap: true,
          columns: [
            { header: 'Pronomen', lang: 'de' },
            { header: 'sein', lang: 'de', tone: 'accent' },
            { header: 'Beispiel', lang: 'de', tone: 'primary' },
          ],
          rows: [
            ['ich', 'bin', 'Ich bin Sara.'],
            ['du', 'bist', 'Du bist mein Freund.'],
            ['er / sie / es', 'ist', 'Er ist Arzt.'],
            ['wir', 'sind', 'Wir sind müde.'],
            ['ihr', 'seid', 'Ihr seid hier.'],
            ['sie / Sie', 'sind', 'Sie sind Lehrer.'],
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'highlight',
          icon: 'lightbulb',
          titleAr: 'لا بد من sein في الجملة',
          bodyAr:
            'في العربية نقول «أنا طالب» بلا فعل، أما في الألمانية فلا بد من [[sein]] حتى في هذه الجملة البسيطة: [[Ich bin Student.]]',
        },
        {
          kind: 'mistakes',
          items: [
            {
              wrong: 'Ich Student.',
              correct: 'Ich bin Student.',
              explanationAr: 'الجملة الألمانية تحتاج فعلاً، ولا تُحذف [[bin]] / [[ist]] / [[sind]] كما يُحذف «يكون» في العربية.',
            },
          ],
        },
      ],
    },
    {
      icon: 'compass',
      kickerDe: 'Verwendung',
      tone: 'primary',
      titleAr: 'متى نستخدم [[sein]]؟',
      bodyAr:
        'نستخدم [[sein]] لنقول من نحن، وما مهنتنا، وكيف الأشياء، وكيف حالنا. والجملة تتبع الصيغة: الفاعل ثم [[sein]] ثم الخبر.',
      blocks: [
        {
          kind: 'formula',
          tags: [
            { text: 'Subjekt', tone: 'accent', noteAr: 'الفاعل' },
            { text: 'sein', tone: 'primary', noteAr: 'مصرّف: المرتبة 2' },
            { text: 'Aussage', tone: 'highlight', noteAr: 'الخبر' },
          ],
        },
        {
          kind: 'patternCards',
          cards: [
            {
              titleAr: 'الهوية',
              tone: 'accent',
              items: [{ de: 'Ich bin Sara.', ar: 'أنا سارة.' }],
            },
            {
              titleAr: 'المهنة',
              tone: 'primary',
              items: [{ de: 'Er ist Arzt.', ar: 'هو طبيب.' }],
            },
            {
              titleAr: 'الصفة',
              tone: 'highlight',
              items: [{ de: 'Das Wetter ist schön.', ar: 'الطقس جميل.' }],
            },
            {
              titleAr: 'الحالة',
              tone: 'plum',
              items: [{ de: 'Wir sind müde.', ar: 'نحن متعبون.' }],
            },
          ],
        },
      ],
    },
  ],
  grammarTopics: [
    {
      id: 'gr-a1-sein',
      slug: 'sein-konjugation',
      level: 'A1',
      titleDe: 'sein — Präsens',
      titleAr: 'تصريف sein في المضارع',
      conceptAr: 'فعل شاذ يُصرَّف بشكل غير منتظم مع كل ضمير من ضمائر الفاعل.',
      ruleAr: 'يجب حفظ الصيغ الست لتصريف sein لأنها لا تتبع القاعدة العامة للأفعال المنتظمة.',
      tables: [
        {
          caption: 'تصريف sein في المضارع',
          headers: ['الضمير', 'التصريف'],
          rows: [
            { label: 'ich', values: ['bin'] },
            { label: 'du', values: ['bist'] },
            { label: 'er / sie / es', values: ['ist'] },
            { label: 'wir', values: ['sind'] },
            { label: 'ihr', values: ['seid'] },
            { label: 'sie / Sie', values: ['sind'] },
          ],
        },
      ],
      examples: [
        { de: 'Ich bin müde.', ar: 'أنا متعب.' },
        { de: 'Wir sind Freunde.', ar: 'نحن أصدقاء.' },
      ],
      commonMistakes: [
        {
          wrong: 'du ist',
          correct: 'du bist',
          explanationAr: 'مع الضمير "du" التصريف الصحيح هو "bist" وليس "ist".',
        },
      ],
    },
  ],
  examples: [
    { de: 'Ich bin Student.', ar: 'أنا طالب.' },
    { de: 'Du bist sehr nett.', ar: 'أنتَ لطيف جداً.' },
    { de: 'Sie ist Ärztin.', ar: 'هي طبيبة.' },
    { de: 'Wir sind aus Tunesien.', ar: 'نحن من تونس.' },
    { de: 'Seid ihr fertig?', ar: 'هل أنتم جاهزون؟' },
  ],
  vocabulary: [
    { id: 'voc-sein-sein', word: 'sein', partOfSpeech: 'verb', meaningAr: 'يكون', level: 'A1', category: 'Grundgrammatik', verb: { present: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], praeteritum: 'war', partizip: 'gewesen', auxiliary: 'sein' }, example: { de: 'Wir sind Freunde.', ar: 'نحن أصدقاء.' } },
    { id: 'voc-sein-mued', word: 'müde', partOfSpeech: 'adjective', meaningAr: 'متعب', level: 'A1', category: 'Grundgrammatik', example: { de: 'Ich bin müde.', ar: 'أنا متعب.' } },
    { id: 'voc-sein-nett', word: 'nett', partOfSpeech: 'adjective', meaningAr: 'لطيف', level: 'A1', category: 'Grundgrammatik', example: { de: 'Mein Lehrer ist nett.', ar: 'معلّمي لطيف.' } },
    { id: 'voc-sein-fertig', word: 'fertig', partOfSpeech: 'adjective', meaningAr: 'جاهز/منتهٍ', level: 'A1', category: 'Grundgrammatik', example: { de: 'Ich bin fertig!', ar: 'أنا جاهز! / انتهيت!' } },
  ],
  exercises: [
    {
      id: 'ex-sein-1',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل بتصريف sein المناسب',
      sentenceDe: 'Wir ___ Freunde.',
      acceptedAnswers: ['sind'],
      explanationAr: 'مع الضمير "wir" يُصرَّف sein إلى "sind".',
    },
    {
      id: 'ex-sein-2',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'اختر التصريف الصحيح',
      questionDe: 'Du ___ sehr freundlich.',
      options: ['bin', 'bist', 'ist', 'seid'],
      correctIndex: 1,
      explanationAr: 'مع "du" التصريف الصحيح هو "bist".',
    },
    {
      id: 'ex-sein-3',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: '„Ihr seid" ist die richtige Form für „ihr".',
      isTrue: true,
      explanationAr: 'صحيح، مع الضمير "ihr" التصريف الصحيح هو "seid".',
    },
  ],
  commonMistakes: [
    {
      wrong: 'Ich ist müde.',
      correct: 'Ich bin müde.',
      explanationAr: 'مع "ich" يُستخدم "bin" وليس "ist".',
    },
    {
      wrong: 'Sie (هي) bin Ärztin.',
      correct: 'Sie ist Ärztin.',
      explanationAr: 'مع "sie" (هي) التصريف الصحيح هو "ist".',
    },
  ],
}

export const lessonHaben: Lesson = {
  id: 'a1-m03-l02',
  slug: 'haben',
  level: 'A1',
  moduleId: 'a1-m03',
  title: 'haben',
  titleAr: 'فعل الامتلاك haben',
  estimatedMinutes: 15,
  objectivesAr: [
    'حفظ تصريف الفعل الشاذ "haben" (يملك) في المضارع',
    'استخدام haben للتعبير عن الامتلاك والعمر والحاجة',
    'صياغة أسئلة بسيطة باستخدام haben',
  ],
  explanation: [
    {
      icon: 'sparkles',
      kickerDe: 'Konjugation',
      tone: 'accent',
      titleAr: 'تصريف [[haben]] (يملك / لديه)',
      bodyAr:
        'فعل [[haben]] شبه منتظم: معظم صيغه عادية، لكنه **يفقد حرف b** مع [[du]] و[[er / sie / es]]. اضغط على أي صيغة لتسمعها.',
      blocks: [
        {
          kind: 'table',
          captionAr: 'haben في المضارع',
          wrap: true,
          columns: [
            { header: 'Pronomen', lang: 'de' },
            { header: 'haben', lang: 'de', tone: 'accent' },
            { header: 'Beispiel', lang: 'de', tone: 'primary' },
          ],
          rows: [
            ['ich', 'habe', 'Ich habe ein Auto.'],
            ['du', 'hast', 'Du hast Zeit.'],
            ['er / sie / es', 'hat', 'Er hat Hunger.'],
            ['wir', 'haben', 'Wir haben Zeit.'],
            ['ihr', 'habt', 'Ihr habt ein Auto.'],
            ['sie / Sie', 'haben', 'Sie haben Hunger.'],
          ],
          emphasisRows: [1, 2],
        },
        {
          kind: 'mistakes',
          items: [
            { wrong: 'du habst', correct: 'du hast', explanationAr: 'يسقط الحرف b مع [[du]]: [[du hast]].' },
            { wrong: 'er habt', correct: 'er hat', explanationAr: 'ويسقط مع [[er / sie / es]] أيضاً: [[er hat]]. أما [[habt]] فمع [[ihr]] فقط.' },
          ],
        },
      ],
    },
    {
      icon: 'compass',
      kickerDe: 'Verwendung',
      tone: 'primary',
      titleAr: 'متى نستخدم [[haben]]؟',
      bodyAr:
        'نستخدم [[haben]] للامتلاك، ومع كلمات مثل [[Hunger]] و[[Durst]] و[[Zeit]]. أما العمر فنقوله بـ [[sein]] لا بـ [[haben]].',
      blocks: [
        {
          kind: 'patternCards',
          cards: [
            {
              titleAr: 'الامتلاك',
              tone: 'accent',
              items: [{ de: 'Ich habe ein Auto.', ar: 'عندي سيارة.' }],
            },
            {
              titleAr: 'الإحساس والوقت',
              tone: 'primary',
              items: [
                { de: 'Ich habe Hunger.', ar: 'أنا جائع.' },
                { de: 'Ich habe Zeit.', ar: 'عندي وقت.' },
              ],
            },
          ],
        },
        {
          kind: 'compare',
          titleAr: 'جرّب بنفسك: العمر مع أي فعل؟',
          modes: [
            {
              labelAr: 'sein — صحيح',
              captionAr: 'العمر يُقال بـ sein.',
              parts: [
                { text: 'Ich', tone: 'accent' },
                { text: 'bin', tone: 'success' },
                { text: 'zwanzig Jahre alt.' },
              ],
            },
            {
              labelAr: 'haben — خطأ',
              captionAr: 'لا نقول «لدي عشرون سنة» في الألمانية.',
              parts: [
                { text: 'Ich', tone: 'accent' },
                { text: 'habe', tone: 'error' },
                { text: 'zwanzig Jahre.' },
              ],
            },
          ],
        },
      ],
    },
  ],
  grammarTopics: [
    {
      id: 'gr-a1-haben',
      slug: 'haben-konjugation',
      level: 'A1',
      titleDe: 'haben — Präsens',
      titleAr: 'تصريف haben في المضارع',
      conceptAr: 'فعل شبه منتظم مع تغيّر صغير في صيغتَي du وer/sie/es.',
      ruleAr: 'يفقد الفعل حرف "b" في صيغتَي "du" و"er/sie/es" فقط، بينما تبقى بقية الصيغ منتظمة.',
      tables: [
        {
          caption: 'تصريف haben في المضارع',
          headers: ['الضمير', 'التصريف'],
          rows: [
            { label: 'ich', values: ['habe'] },
            { label: 'du', values: ['hast'] },
            { label: 'er / sie / es', values: ['hat'] },
            { label: 'wir', values: ['haben'] },
            { label: 'ihr', values: ['habt'] },
            { label: 'sie / Sie', values: ['haben'] },
          ],
        },
      ],
      examples: [
        { de: 'Ich habe einen Hund.', ar: 'لدي كلب.' },
        { de: 'Hast du Geschwister?', ar: 'هل لديك إخوة؟' },
      ],
      commonMistakes: [
        {
          wrong: 'er habt',
          correct: 'er hat',
          explanationAr: 'مع "er/sie/es" التصريف الصحيح هو "hat" وليس "habt" (التي تخص "ihr").',
        },
      ],
    },
  ],
  examples: [
    { de: 'Ich habe Hunger.', ar: 'أنا جائع.' },
    { de: 'Hast du Zeit?', ar: 'هل لديك وقت؟' },
    { de: 'Er hat zwei Kinder.', ar: 'لديه طفلان.' },
    { de: 'Wir haben keine Zeit.', ar: 'ليس لدينا وقت.' },
  ],
  vocabulary: [
    { id: 'voc-haben-haben', word: 'haben', partOfSpeech: 'verb', meaningAr: 'يملك/لديه', level: 'A1', category: 'Grundgrammatik', verb: { present: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], praeteritum: 'hatte', partizip: 'gehabt', auxiliary: 'haben' }, example: { de: 'Ich habe eine Schwester.', ar: 'عندي أخت.' } },
    { id: 'voc-haben-hunger', word: 'Hunger', article: 'der', numberUse: 'none', partOfSpeech: 'noun', meaningAr: 'الجوع', level: 'A1', category: 'Grundgrammatik', example: { de: 'Ich habe Hunger.', ar: 'أنا جائع.' } },
    { id: 'voc-haben-zeit', word: 'Zeit', article: 'die', plural: 'Zeiten', partOfSpeech: 'noun', meaningAr: 'الوقت', level: 'A1', category: 'Grundgrammatik', example: { de: 'Hast du heute Zeit?', ar: 'هل عندك وقت اليوم؟' } },
    { id: 'voc-haben-hund', word: 'Hund', article: 'der', plural: 'Hunde', partOfSpeech: 'noun', meaningAr: 'الكلب', level: 'A1', category: 'Grundgrammatik', example: { de: 'Ich habe einen Hund.', ar: 'عندي كلب.' } },
  ],
  exercises: [
    {
      id: 'ex-haben-1',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل بتصريف haben المناسب',
      sentenceDe: 'Er ___ einen Bruder.',
      acceptedAnswers: ['hat'],
      explanationAr: 'مع "er" التصريف الصحيح هو "hat".',
    },
    {
      id: 'ex-haben-2',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'اختر التصريف الصحيح',
      questionDe: '___ du Geschwister?',
      options: ['Habst', 'Hast', 'Habt', 'Hat'],
      correctIndex: 1,
      explanationAr: 'مع "du" التصريف الصحيح هو "hast" (وليس "habst").',
    },
    {
      id: 'ex-haben-3',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: '„Wir haben" ist korrekt.',
      isTrue: true,
      explanationAr: 'صحيح، مع "wir" التصريف الصحيح هو "haben" بدون تغيير عن صيغة المصدر.',
    },
  ],
  commonMistakes: [
    {
      wrong: 'du habst',
      correct: 'du hast',
      explanationAr: 'التصريف مع "du" هو "hast"؛ حرف "b" يسقط من الجذع.',
    },
    {
      wrong: 'Ich bin zehn Jahre.',
      correct: 'Ich bin zehn Jahre alt.',
      explanationAr: 'للتعبير عن العمر تُستخدم "sein" وليس "haben"، ولا يجوز حذف كلمة "alt" في نهاية الجملة.',
    },
  ],
}

export const lessonRegelmaessigeVerben: Lesson = {
  id: 'a1-m03-l03',
  slug: 'regelmaessige-verben',
  level: 'A1',
  moduleId: 'a1-m03',
  title: 'Regelmäßige Verben',
  titleAr: 'الأفعال المنتظمة',
  estimatedMinutes: 18,
  objectivesAr: [
    'فهم نمط تصريف الأفعال المنتظمة في المضارع',
    'التعرف على استثناءات التهجئة (إضافة -e، حذف s)',
    'تصريف أفعال جديدة بالقياس على النمط العام',
  ],
  explanation: [
    {
      icon: 'sparkles',
      kickerDe: 'Regelmäßige Verben',
      tone: 'accent',
      titleAr: 'النمط العام: الجذع + النهاية',
      bodyAr:
        'نحذف [[-en]] من المصدر فيبقى **الجذع**، ثم نضيف نهاية تتبع الضمير. فمن [[lernen]] يبقى الجذع [[lern-]]. النهاية الملوَّنة هي ما يتغيّر.',
      blocks: [
        {
          kind: 'formula',
          tags: [
            { text: 'lernen', tone: 'primary', noteAr: 'المصدر' },
            { text: 'lern-', tone: 'accent', noteAr: 'الجذع' },
            { text: '+ النهاية', tone: 'highlight', noteAr: 'حسب الضمير' },
          ],
        },
        {
          kind: 'table',
          captionAr: 'النهايات الثابتة',
          wrap: true,
          columns: [
            { header: 'Pronomen', lang: 'de' },
            { header: 'Endung', lang: 'de', tone: 'plum' },
            { header: 'lernen', lang: 'de', tone: 'accent' },
            { header: 'wohnen', lang: 'de', tone: 'primary' },
          ],
          rows: [
            ['ich', '-e', 'lern**e**', 'wohn**e**'],
            ['du', '-st', 'lern**st**', 'wohn**st**'],
            ['er / sie / es', '-t', 'lern**t**', 'wohn**t**'],
            ['wir', '-en', 'lern**en**', 'wohn**en**'],
            ['ihr', '-t', 'lern**t**', 'wohn**t**'],
            ['sie / Sie', '-en', 'lern**en**', 'wohn**en**'],
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'success',
          icon: 'check',
          titleAr: 'wir وsie / Sie تساوي المصدر',
          bodyAr:
            'مع [[wir]] و[[sie / Sie]] يبقى الفعل كما هو في المصدر: [[Wir lernen Deutsch.]] [[Sie wohnen in Köln.]]',
        },
      ],
    },
    {
      icon: 'compass',
      kickerDe: 'Ausnahmen',
      tone: 'highlight',
      titleAr: 'استثناءات التهجئة',
      bodyAr:
        'في بعض الأفعال يتغيّر الجذع قليلاً لتسهيل النطق. لا يتغيّر المعنى ولا القاعدة، بل التهجئة فقط.',
      blocks: [
        {
          kind: 'patternCards',
          cards: [
            {
              titleAr: 'جذع ينتهي بـ t أو d',
              subAr: 'مثل arbeiten وfinden',
              formula: 'جذع + e + st / t',
              tone: 'accent',
              items: [
                { de: 'du arbeitest', ar: 'أنت تعمل' },
                { de: 'er arbeitet', ar: 'هو يعمل' },
                { de: 'ihr arbeitet', ar: 'أنتم تعملون' },
              ],
            },
            {
              titleAr: 'جذع ينتهي بـ s أو ß أو z',
              subAr: 'مثل heißen',
              formula: 'تسقط s من st',
              tone: 'primary',
              items: [
                { de: 'du heißt', ar: 'اسمك' },
                { de: 'du tanzt', ar: 'أنت ترقص' },
              ],
            },
          ],
        },
        {
          kind: 'table',
          captionAr: 'arbeiten وheißen',
          wrap: true,
          columns: [
            { header: 'Pronomen', lang: 'de' },
            { header: 'arbeiten', lang: 'de', tone: 'accent' },
            { header: 'heißen', lang: 'de', tone: 'primary' },
          ],
          rows: [
            ['ich', 'arbeit**e**', 'heiß**e**'],
            ['du', 'arbeit**est**', 'heiß**t**'],
            ['er / sie / es', 'arbeit**et**', 'heiß**t**'],
            ['wir', 'arbeit**en**', 'heiß**en**'],
            ['ihr', 'arbeit**et**', 'heiß**t**'],
            ['sie / Sie', 'arbeit**en**', 'heiß**en**'],
          ],
          emphasisRows: [1, 2, 4],
        },
        {
          kind: 'mistakes',
          items: [
            { wrong: 'du arbeitst', correct: 'du arbeitest', explanationAr: 'بعد جذع ينتهي بـ t نضيف [[e]] قبل [[st]]: [[du arbeitest]].' },
            { wrong: 'du heißst', correct: 'du heißt', explanationAr: 'الجذع ينتهي بـ ß، فتسقط الـ s من [[st]]: [[du heißt]].' },
          ],
        },
      ],
    },
  ],
  examples: [
    { de: 'Ich lerne Deutsch.', ar: 'أتعلّم الألمانية.' },
    { de: 'Du wohnst in Berlin.', ar: 'أنتَ تسكن في برلين.' },
    { de: 'Er arbeitet viel.', ar: 'هو يعمل كثيراً.' },
    { de: 'Wir spielen Fußball.', ar: 'نلعب كرة القدم.' },
  ],
  grammarTopics: [
    {
      id: 'gr-a1-regelmaessige-verben',
      slug: 'regelmaessige-verben-praesens',
      level: 'A1',
      titleDe: 'Regelmäßige Verben — Präsens',
      titleAr: 'تصريف الأفعال المنتظمة',
      conceptAr: 'نمط تصريف ثابت يُطبَّق على معظم الأفعال الألمانية عبر إضافة نهايات محددة إلى الجذع.',
      ruleAr: 'جذع الفعل + (e / st / t / en / t / en) حسب الضمير، مع مراعاة استثناءات التهجئة للجذوع المنتهية بـ t/d أو s/ß/z.',
      tables: [
        {
          caption: 'lernen (نموذج قياسي)',
          headers: ['الضمير', 'lernen', 'arbeiten (استثناء t)'],
          rows: [
            { label: 'ich', values: ['lerne', 'arbeite'] },
            { label: 'du', values: ['lernst', 'arbeitest'] },
            { label: 'er / sie / es', values: ['lernt', 'arbeitet'] },
            { label: 'wir', values: ['lernen', 'arbeiten'] },
            { label: 'ihr', values: ['lernt', 'arbeitet'] },
            { label: 'sie / Sie', values: ['lernen', 'arbeiten'] },
          ],
        },
      ],
      examples: [
        { de: 'Du arbeitest heute.', ar: 'أنتَ تعمل اليوم.' },
        { de: 'Er heißt Michael.', ar: 'اسمه مايكل.' },
        {
          de: 'Ich lerne Deutsch.',
          ar: 'أنا أتعلّم الألمانية. (الترتيب الأساسي: فاعل، فعل، مفعول به)',
          tokens: [
            { text: 'Ich', role: 'الفاعل' },
            { text: 'lerne', role: 'الفعل' },
            { text: 'Deutsch.', role: 'المفعول به' },
          ],
        },
      ],
      exceptionsAr: [
        'الجذوع المنتهية بـ t/d تضيف "e" إضافية: du arbeitest، er arbeitet.',
        'الجذوع المنتهية بـ s/ß/z تحذف الـs من صيغة du: du heißt (وليس heißst).',
      ],
      commonMistakes: [
        {
          wrong: 'du arbeitst',
          correct: 'du arbeitest',
          explanationAr: 'يجب إضافة "e" قبل "st" عندما ينتهي الجذع بـ t، تسهيلاً للنطق.',
        },
      ],
    },
  ],
  vocabulary: [
    { id: 'voc-regelmaessig-lernen', word: 'lernen', partOfSpeech: 'verb', meaningAr: 'يتعلّم', level: 'A1', category: 'Grundgrammatik', verb: { praeteritum: 'lernte', partizip: 'gelernt', auxiliary: 'haben' }, example: { de: 'Ich lerne jeden Tag Deutsch.', ar: 'أتعلّم الألمانية كل يوم.' } },
    { id: 'voc-regelmaessig-wohnen', word: 'wohnen', partOfSpeech: 'verb', meaningAr: 'يسكن', level: 'A1', category: 'Grundgrammatik', verb: { praeteritum: 'wohnte', partizip: 'gewohnt', auxiliary: 'haben' }, example: { de: 'Wir wohnen in Berlin.', ar: 'نحن نسكن في برلين.' } },
    { id: 'voc-regelmaessig-spielen', word: 'spielen', partOfSpeech: 'verb', meaningAr: 'يلعب', level: 'A1', category: 'Grundgrammatik', verb: { praeteritum: 'spielte', partizip: 'gespielt', auxiliary: 'haben' }, example: { de: 'Die Kinder spielen im Park.', ar: 'الأطفال يلعبون في الحديقة العامة.' } },
    { id: 'voc-regelmaessig-arbeiten', word: 'arbeiten', partOfSpeech: 'verb', meaningAr: 'يعمل', level: 'A1', category: 'Grundgrammatik', verb: { praeteritum: 'arbeitete', partizip: 'gearbeitet', auxiliary: 'haben' }, example: { de: 'Sie arbeitet in einer Bank.', ar: 'هي تعمل في بنك.' } },
  ],
  exercises: [
    {
      id: 'ex-regelmaessig-1',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل بتصريف الفعل arbeiten',
      sentenceDe: 'Du ___ heute lange.',
      acceptedAnswers: ['arbeitest'],
      hint: 'تذكّر إضافة "e" الإضافية لأن الجذع ينتهي بـ t',
      explanationAr: 'التصريف الصحيح هو "arbeitest" مع إضافة "e" قبل "st".',
    },
    {
      id: 'ex-regelmaessig-2',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'اختر التصريف الصحيح لفعل "wohnen" مع "wir"',
      questionDe: '',
      options: ['wohnt', 'wohnst', 'wohnen', 'wohne'],
      correctIndex: 2,
      explanationAr: 'مع "wir" تُضاف نهاية "-en" إلى الجذع: "wohnen".',
    },
    {
      id: 'ex-regelmaessig-3',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: '„du heißst" ist die korrekte Form.',
      isTrue: false,
      explanationAr: 'خطأ، الصيغة الصحيحة هي "du heißt" لأن الجذع ينتهي بحرف ß فتُحذف الـs الإضافية.',
    },
  ],
  commonMistakes: [
    {
      wrong: 'du arbeitst',
      correct: 'du arbeitest',
      explanationAr: 'الجذوع المنتهية بـ t أو d تحتاج إلى "e" إضافية قبل نهاية "du" و"er".',
    },
    {
      wrong: 'du heißst',
      correct: 'du heißt',
      explanationAr: 'الجذوع المنتهية بـ s/ß/z تفقد الـs الإضافية في صيغة "du".',
    },
  ],
}

export const lessonArtikel: Lesson = {
  id: 'a1-m03-l04',
  slug: 'artikel',
  level: 'A1',
  moduleId: 'a1-m03',
  title: 'Artikel',
  titleAr: 'أدوات التعريف والتنكير',
  estimatedMinutes: 15,
  objectivesAr: [
    'التعرف على أدوات التعريف الثلاث der/die/das',
    'التعرف على أدوات التنكير ein/eine/ein',
    'إدراك أهمية حفظ جنس كل اسم عند تعلّمه',
  ],
  explanation: [
    {
      icon: 'book',
      kickerDe: 'Drei Genera',
      tone: 'accent',
      titleAr: 'ثلاثة أجناس نحوية: [[der]] و[[die]] و[[das]]',
      bodyAr:
        'لكل اسم ألماني جنس ثابت: مذكر [[der]]، أو مؤنث [[die]]، أو محايد [[das]]. وليس هناك قاعدة تحدده دائماً، لذلك **احفظ الأداة مع كل اسم** كأنها جزء منه. الألوان هنا هي ألوان الأدوات في كل الموقع.',
      blocks: [
        {
          kind: 'tileGrid',
          columns: 3,
          items: [
            { mark: 'der', de: 'Tisch', speakDe: 'der Tisch', ar: 'الطاولة', exampleDe: 'ein Tisch', tone: 'der' },
            { mark: 'die', de: 'Lampe', speakDe: 'die Lampe', ar: 'المصباح', exampleDe: 'eine Lampe', tone: 'die' },
            { mark: 'das', de: 'Buch', speakDe: 'das Buch', ar: 'الكتاب', exampleDe: 'ein Buch', tone: 'das' },
            { mark: 'der', de: 'Mann', speakDe: 'der Mann', ar: 'الرجل', exampleDe: 'ein Mann', tone: 'der' },
            { mark: 'die', de: 'Frau', speakDe: 'die Frau', ar: 'المرأة', exampleDe: 'eine Frau', tone: 'die' },
            { mark: 'das', de: 'Kind', speakDe: 'das Kind', ar: 'الطفل', exampleDe: 'ein Kind', tone: 'das' },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'highlight',
          icon: 'alert',
          titleAr: 'الجنس لا يتبع المعنى دائماً',
          bodyAr:
            'كلمة [[der Tisch]] مذكرة مع أن «الطاولة» مؤنثة في العربية، وكلمة [[das Mädchen]] (الفتاة) محايدة. لذلك لا تخمّن الجنس من الكلمة العربية.',
        },
      ],
    },
    {
      icon: 'hash',
      kickerDe: 'Unbestimmter Artikel',
      tone: 'primary',
      titleAr: 'أدوات التنكير: [[ein]] و[[eine]]',
      bodyAr:
        'في العربية نعرّف بـ «ال» وننكّر بالتنوين («رجل»). وفي الألمانية للمعرَّف [[der / die / das]] وللنكرة [[ein / eine]]. وهي تتبع الجنس نفسه، ولا توجد أداة نكرة للجمع.',
      blocks: [
        {
          kind: 'patternCards',
          cards: [
            {
              titleAr: 'der → ein',
              subAr: 'مذكر',
              formula: 'ein + اسم',
              tone: 'der',
              items: [{ de: 'der Mann → ein Mann', ar: 'رجل' }],
            },
            {
              titleAr: 'die → eine',
              subAr: 'مؤنث',
              formula: 'eine + اسم',
              tone: 'die',
              items: [{ de: 'die Frau → eine Frau', ar: 'امرأة' }],
            },
            {
              titleAr: 'das → ein',
              subAr: 'محايد',
              formula: 'ein + اسم',
              tone: 'das',
              items: [{ de: 'das Kind → ein Kind', ar: 'طفل' }],
            },
            {
              titleAr: 'Plural → بلا أداة',
              subAr: 'الجمع',
              tone: 'plum',
              items: [
                { de: 'die Kinder', ar: 'الأطفال' },
                { de: 'Kinder', ar: 'أطفال' },
              ],
            },
          ],
        },
      ],
    },
  ],
  examples: [
    { de: 'der Tisch — die Tische', ar: 'الطاولة — الطاولات' },
    { de: 'die Lampe — die Lampen', ar: 'المصباح — المصابيح' },
    { de: 'das Buch — die Bücher', ar: 'الكتاب — الكتب' },
    { de: 'Ich sehe ein Buch.', ar: 'أرى كتاباً.' },
  ],
  grammarTopics: [
    {
      id: 'gr-a1-artikel',
      slug: 'bestimmte-unbestimmte-artikel',
      level: 'A1',
      titleDe: 'der/die/das — ein/eine/ein',
      titleAr: 'أدوات التعريف والتنكير',
      conceptAr: 'أداة تسبق الاسم وتدل على جنسه النحوي (مذكر/مؤنث/محايد) وعلى كونه معرَّفاً أو منكَّراً.',
      ruleAr: 'أداة التعريف تتغير حسب جنس الاسم: der (مذكر)، die (مؤنث)، das (محايد)، وفي الجمع تُستخدم "die" دائماً بغض النظر عن الجنس المفرد.',
      tables: [
        {
          caption: 'أدوات التعريف والتنكير',
          headers: ['الجنس', 'أداة التعريف', 'أداة التنكير'],
          rows: [
            { label: 'مذكر', values: ['der', 'ein'] },
            { label: 'مؤنث', values: ['die', 'eine'] },
            { label: 'محايد', values: ['das', 'ein'] },
            { label: 'جمع', values: ['die', '—'] },
          ],
        },
      ],
      examples: [
        { de: 'der Tisch, die Tische', ar: 'الطاولة، الطاولات' },
        { de: 'Das ist eine Lampe.', ar: 'هذا مصباح.' },
      ],
      exceptionsAr: ['لا توجد أداة تنكير في صيغة الجمع؛ يُستخدم الاسم مجرداً أو تُستخدم كلمة "keine" في النفي.'],
    },
  ],
  vocabulary: [
    { id: 'voc-artikel-tisch', word: 'Tisch', article: 'der', plural: 'Tische', partOfSpeech: 'noun', meaningAr: 'الطاولة', level: 'A1', category: 'Grundgrammatik', example: { de: 'Der Tisch ist groß.', ar: 'الطاولة كبيرة.' } },
    { id: 'voc-artikel-lampe', word: 'Lampe', article: 'die', plural: 'Lampen', partOfSpeech: 'noun', meaningAr: 'المصباح', level: 'A1', category: 'Grundgrammatik', example: { de: 'Die Lampe ist neu.', ar: 'المصباح جديد.' } },
    { id: 'voc-artikel-buch', word: 'Buch', article: 'das', plural: 'Bücher', partOfSpeech: 'noun', meaningAr: 'الكتاب', level: 'A1', category: 'Grundgrammatik', example: { de: 'Das Buch ist interessant.', ar: 'الكتاب ممتع.' } },
    { id: 'voc-artikel-stuhl', word: 'Stuhl', article: 'der', plural: 'Stühle', partOfSpeech: 'noun', meaningAr: 'الكرسي', level: 'A1', category: 'Grundgrammatik', example: { de: 'Der Stuhl ist braun.', ar: 'الكرسي بنّي اللون.' } },
  ],
  exercises: [
    {
      id: 'ex-artikel-1',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'اختر أداة التعريف الصحيحة لكلمة "Buch"',
      questionDe: '',
      options: ['der', 'die', 'das', 'den'],
      correctIndex: 2,
      explanationAr: 'كلمة "Buch" محايدة الجنس، لذا أداتها هي "das".',
    },
    {
      id: 'ex-artikel-2',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل بأداة التنكير المناسبة',
      sentenceDe: 'Ich sehe ___ Lampe.',
      acceptedAnswers: ['eine'],
      explanationAr: '"Lampe" اسم مؤنث، لذا تُستخدم أداة التنكير "eine".',
    },
    {
      id: 'ex-artikel-3',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: 'Im Plural benutzt man immer „die" als bestimmten Artikel.',
      isTrue: true,
      explanationAr: 'صحيح، في صيغة الجمع تُستخدم "die" دائماً بصرف النظر عن جنس الاسم في المفرد.',
    },
  ],
  commonMistakes: [
    {
      wrong: 'die Buch',
      correct: 'das Buch',
      explanationAr: 'كلمة "Buch" محايدة (das) وليست مؤنثة؛ يجب حفظ جنس كل اسم عند تعلّمه.',
    },
    {
      wrong: 'ein Bücher',
      correct: 'Bücher (بدون أداة تنكير)',
      explanationAr: 'لا توجد أداة تنكير في صيغة الجمع في الألمانية.',
    },
  ],
}

export const lessonAkkusativ: Lesson = {
  id: 'a1-m03-l05',
  slug: 'akkusativ',
  level: 'A1',
  moduleId: 'a1-m03',
  title: 'Akkusativ',
  titleAr: 'حالة المفعول به (الأكوزاتيف)',
  estimatedMinutes: 18,
  objectivesAr: [
    'فهم وظيفة حالة الأكوزاتيف كمفعول به مباشر',
    'تصريف أداة التعريف/التنكير المذكرة في الأكوزاتيف (der→den, ein→einen)',
    'استخدام الأكوزاتيف مع أفعال شائعة مثل haben وsehen وkaufen',
  ],
  explanation: [
    {
      icon: 'compass',
      kickerDe: 'Was ist der Akkusativ?',
      tone: 'accent',
      titleAr: 'الأكوزاتيف: المفعول به المباشر',
      bodyAr:
        'الأكوزاتيف (Akkusativ) هو حالة المفعول به، أي الشيء أو الشخص الذي يقع عليه الفعل مباشرة. نسأل عن الفاعل بـ [[Wer?]] أو [[Was?]]، ونسأل عن المفعول بـ [[Wen?]] للعاقل أو [[Was?]] لغير العاقل.',
      blocks: [
        {
          kind: 'sentence',
          tokens: [
            { text: 'Ich', role: 'الفاعل — Wer?' },
            { text: 'sehe', role: 'الفعل' },
            { text: 'den Mann.', role: 'المفعول — Wen?' },
          ],
          ar: 'أرى الرجل.',
        },
        {
          kind: 'sentence',
          tokens: [
            { text: 'Ich', role: 'الفاعل — Wer?' },
            { text: 'kaufe', role: 'الفعل' },
            { text: 'einen Apfel.', role: 'المفعول — Was?' },
          ],
          ar: 'أشتري تفاحة.',
        },
        {
          kind: 'examples',
          titleAr: 'الأسئلة',
          columns: 2,
          items: [
            { de: '**Wer** sieht den Mann?', ar: 'من يرى الرجل؟ — Ich.', badge: 'Nominativ', tone: 'accent' },
            { de: '**Wen** sehe ich?', ar: 'من أرى؟ — den Mann.', badge: 'Akkusativ', tone: 'primary' },
          ],
        },
      ],
    },
    {
      icon: 'sparkles',
      kickerDe: 'Nur Maskulin ändert sich',
      tone: 'primary',
      titleAr: 'التغيير الوحيد: المذكر فقط',
      bodyAr:
        'يتغيّر شيء واحد فقط: مع الاسم **المذكر** تصبح [[der]] إلى [[den]]، و[[ein]] إلى [[einen]]. أما المؤنث والمحايد والجمع فتبقى كما هي في حالة الفاعل (Nominativ).',
      blocks: [
        {
          kind: 'table',
          captionAr: 'من Nominativ إلى Akkusativ',
          wrap: true,
          columns: [
            { header: 'الجنس', lang: 'ar' },
            { header: 'Nominativ', lang: 'de', tone: 'accent' },
            { header: 'Akkusativ', lang: 'de', tone: 'primary' },
          ],
          rows: [
            ['مذكر', 'der / ein', '**den** / **einen**'],
            ['مؤنث', 'die / eine', 'die / eine'],
            ['محايد', 'das / ein', 'das / ein'],
            ['جمع', 'die', 'die'],
          ],
          emphasisRows: [0],
        },
        {
          kind: 'examples',
          titleAr: 'كل جنس في جملة',
          columns: 1,
          items: [
            { de: 'Ich sehe **den** Mann.', ar: 'أرى الرجل.', badge: 'der → den', tone: 'der' },
            { de: 'Ich sehe die Frau.', ar: 'أرى المرأة.', badge: 'die → die', tone: 'die' },
            { de: 'Ich sehe das Kind.', ar: 'أرى الطفل.', badge: 'das → das', tone: 'das' },
            { de: 'Ich habe **einen** Bruder.', ar: 'عندي أخ.', badge: 'ein → einen', tone: 'der' },
          ],
        },
        {
          kind: 'mistakes',
          items: [
            {
              wrong: 'Ich habe ein Bruder.',
              correct: 'Ich habe einen Bruder.',
              explanationAr: '[[Bruder]] مذكر وهو مفعول به بعد [[haben]]، فنقول [[einen]].',
            },
          ],
        },
      ],
    },
  ],
  examples: [
    { de: 'Ich habe einen Bruder.', ar: 'لدي أخ. (Bruder مذكر: ein → einen)' },
    { de: 'Ich sehe den Lehrer.', ar: 'أرى المعلّم. (Lehrer مذكر: der → den)' },
    { de: 'Sie kauft eine Tasche.', ar: 'هي تشتري حقيبة. (Tasche مؤنث: بلا تغيير)' },
    { de: 'Wir brauchen ein Buch.', ar: 'نحتاج كتاباً. (Buch محايد: بلا تغيير)' },
  ],
  grammarTopics: [
    {
      id: 'gr-a1-akkusativ',
      slug: 'akkusativ-artikel',
      level: 'A1',
      titleDe: 'Akkusativ — Artikel',
      titleAr: 'أدوات التعريف في حالة الأكوزاتيف',
      conceptAr: 'حالة نحوية للمفعول به المباشر؛ يتغيّر شكل الأداة مع المذكر فقط.',
      ruleAr: 'Wer/Was? = Nominativ (فاعل) — Wen/Was? = Akkusativ (مفعول به). التغيير يقتصر على المذكر: der→den، ein→einen.',
      tables: [
        {
          caption: 'مقارنة Nominativ و Akkusativ',
          headers: ['الجنس', 'Nominativ', 'Akkusativ'],
          rows: [
            { label: 'مذكر', values: ['der / ein', 'den / einen'] },
            { label: 'مؤنث', values: ['die / eine', 'die / eine'] },
            { label: 'محايد', values: ['das / ein', 'das / ein'] },
            { label: 'جمع', values: ['die', 'die'] },
          ],
        },
      ],
      examples: [
        { de: 'Der Lehrer ist nett. (Nominativ)', ar: 'المعلّم لطيف. (فاعل)' },
        {
          de: 'Ich sehe den Lehrer.',
          ar: 'أرى المعلّم. (المفعول به في حالة الأكوزاتيف)',
          tokens: [
            { text: 'Ich', role: 'الفاعل — Nominativ' },
            { text: 'sehe', role: 'الفعل' },
            { text: 'den Lehrer.', role: 'المفعول به — Akkusativ' },
          ],
        },
      ],
      commonMistakes: [
        {
          wrong: 'Ich habe ein Bruder.',
          correct: 'Ich habe einen Bruder.',
          explanationAr: '"Bruder" مذكر، فيجب تحويل "ein" إلى "einen" في حالة الأكوزاتيف.',
        },
      ],
    },
  ],
  vocabulary: [
    { id: 'voc-akkusativ-sehen', word: 'sehen', partOfSpeech: 'verb', meaningAr: 'يرى', level: 'A1', category: 'Grundgrammatik', verb: { present: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'], praeteritum: 'sah', partizip: 'gesehen', auxiliary: 'haben' }, example: { de: 'Ich sehe einen Hund.', ar: 'أرى كلباً.' } },
    { id: 'voc-akkusativ-kaufen', word: 'kaufen', partOfSpeech: 'verb', meaningAr: 'يشتري', level: 'A1', category: 'Grundgrammatik', verb: { praeteritum: 'kaufte', partizip: 'gekauft', auxiliary: 'haben' }, example: { de: 'Ich kaufe ein Brot.', ar: 'أشتري رغيف خبز.' } },
    { id: 'voc-akkusativ-brauchen', word: 'brauchen', partOfSpeech: 'verb', meaningAr: 'يحتاج', level: 'A1', category: 'Grundgrammatik', verb: { praeteritum: 'brauchte', partizip: 'gebraucht', auxiliary: 'haben' }, example: { de: 'Ich brauche einen Stuhl.', ar: 'أحتاج إلى كرسي.' } },
    { id: 'voc-akkusativ-tasche', word: 'Tasche', article: 'die', plural: 'Taschen', partOfSpeech: 'noun', meaningAr: 'الحقيبة', level: 'A1', category: 'Grundgrammatik', example: { de: 'Ich habe eine Tasche.', ar: 'عندي حقيبة.' } },
  ],
  exercises: [
    {
      id: 'ex-akkusativ-1',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل بالأداة الصحيحة في حالة الأكوزاتيف',
      sentenceDe: 'Ich habe ___ Bruder.',
      acceptedAnswers: ['einen'],
      hint: '"Bruder" اسم مذكر',
      explanationAr: 'في الأكوزاتيف، تتحول "ein" إلى "einen" مع الأسماء المذكرة.',
    },
    {
      id: 'ex-akkusativ-2',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'اختر الترجمة الصحيحة لسؤال المفعول به عن العاقل',
      questionDe: '',
      options: ['Wer?', 'Wen?', 'Wem?', 'Wessen?'],
      correctIndex: 1,
      explanationAr: 'نسأل عن المفعول به المباشر للعاقل في حالة الأكوزاتيف بأداة "Wen?".',
    },
    {
      id: 'ex-akkusativ-3',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: 'Feminine Artikel ändern sich im Akkusativ.',
      isTrue: false,
      explanationAr: 'خطأ، أدوات التعريف والتنكير المؤنثة (die/eine) لا تتغير في حالة الأكوزاتيف.',
    },
  ],
  commonMistakes: [
    {
      wrong: 'Ich habe ein Bruder.',
      correct: 'Ich habe einen Bruder.',
      explanationAr: 'يجب تحويل أداة التنكير المذكرة "ein" إلى "einen" عندما يكون الاسم مفعولاً به مباشراً.',
    },
    {
      wrong: 'Ich sehe der Lehrer.',
      correct: 'Ich sehe den Lehrer.',
      explanationAr: 'أداة التعريف المذكرة "der" تتحول إلى "den" في حالة الأكوزاتيف.',
    },
  ],
}

export const module03Grundgrammatik = {
  id: 'a1-m03',
  slug: 'grundgrammatik',
  level: 'A1' as const,
  title: 'Grundgrammatik',
  titleAr: 'القواعد الأساسية',
  order: 3,
  lessons: [lessonSein, lessonHaben, lessonRegelmaessigeVerben, lessonArtikel, lessonAkkusativ, lessonUndOderAber],
}
