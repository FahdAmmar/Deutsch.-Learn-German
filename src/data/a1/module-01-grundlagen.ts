import type { Lesson } from '@/types'

import { lessonFragewoerter } from './lesson-fragewoerter'
import { lessonImKurs } from './lesson-im-kurs'
import { lessonFormularNachricht } from './lesson-formular-nachricht'
import { lessonLaender } from './lesson-laender'
import { lessonZahlen100 } from './lesson-zahlen-100'

export const lessonBegruessungen: Lesson = {
  id: 'a1-m01-l01',
  slug: 'begruessungen',
  level: 'A1',
  moduleId: 'a1-m01',
  title: 'Begrüßungen',
  titleAr: 'التحية',
  estimatedMinutes: 15,
  taglineAr:
    'عبارات التحية والوداع التي تحتاجها في أول دقيقة من أي لقاء: كيف تتغيّر بحسب الوقت، ومتى تكون رسمية ومتى ودّية.',
  heroExample: { de: 'Guten Tag, Frau Müller!', ar: 'نهارك سعيد يا سيدة مولر!' },
  objectivesAr: [
    'التعرف على أهم عبارات التحية في اللغة الألمانية',
    'التمييز بين التحية الرسمية وغير الرسمية',
    'استخدام عبارات الوداع المناسبة لكل موقف',
  ],
  explanation: [
    {
      kickerDe: 'Tageszeit',
      tone: 'accent',
      titleAr: 'التحية بحسب وقت اليوم',
      bodyAr:
        'تتبدّل التحية الألمانية مع ساعات اليوم، فاختر ما يناسب الوقت الذي تلتقي فيه بالشخص. الحدود بين الفترات تقريبية وتختلف قليلاً من منطقة لأخرى.',
      blocks: [
        {
          kind: 'formula',
          tags: [
            { text: 'Guten', tone: 'primary', noteAr: 'ثابتة دائماً' },
            { text: 'Morgen / Tag / Abend', tone: 'accent', noteAr: 'تتغيّر بحسب الوقت' },
          ],
        },
        {
          kind: 'patternCards',
          cards: [
            {
              titleAr: 'الصباح',
              subAr: 'حتى العاشرة أو الحادية عشرة تقريباً',
              formula: 'Guten Morgen',
              tone: 'highlight',
              items: [
                { de: 'Guten Morgen!', ar: 'صباح الخير' },
                { de: 'Guten Morgen, Herr Braun!', ar: 'صباح الخير يا سيد براون' },
              ],
            },
            {
              titleAr: 'النهار',
              subAr: 'من منتصف الصباح حتى العصر',
              formula: 'Guten Tag',
              tone: 'accent',
              items: [
                { de: 'Guten Tag!', ar: 'نهارك سعيد' },
                { de: 'Guten Tag, Frau Müller!', ar: 'نهارك سعيد يا سيدة مولر' },
              ],
            },
            {
              titleAr: 'المساء',
              subAr: 'من نحو الخامسة أو السادسة مساءً',
              formula: 'Guten Abend',
              tone: 'plum',
              items: [
                { de: 'Guten Abend!', ar: 'مساء الخير' },
                { de: 'Guten Abend, willkommen!', ar: 'مساء الخير، أهلاً بك' },
              ],
            },
          ],
        },
      ],
    },
    {
      kickerDe: 'Förmlich oder locker',
      tone: 'primary',
      titleAr: 'رسمي أم غير رسمي؟',
      bodyAr:
        'اختر التحية بحسب علاقتك بالشخص. [[Guten Tag]] محايدة وتناسب الجميع تقريباً، أما [[Hallo]] فغير رسمية وتصلح في أي وقت بين الأصدقاء والمعارف.',
      blocks: [
        {
          kind: 'compare',
          titleAr: 'جرّب بنفسك: اللقاء نفسه بأسلوبين',
          modes: [
            {
              labelAr: 'رسمي',
              captionAr: 'مع غريب أو في العمل أو مع من هو أكبر منك: تحية بحسب الوقت، ثم اللقب واسم العائلة.',
              parts: [
                { text: 'Guten Tag', tone: 'primary' },
                { text: 'Frau Müller', tone: 'accent' },
              ],
            },
            {
              labelAr: 'غير رسمي',
              captionAr: 'مع صديق أو قريب: Hallo ثم الاسم الأول.',
              parts: [
                { text: 'Hallo', tone: 'highlight' },
                { text: 'Lena', tone: 'plum' },
              ],
            },
          ],
        },
        {
          kind: 'table',
          wrap: true,
          captionAr: 'السؤال عن الحال',
          columns: [
            { header: 'الأسلوب', lang: 'ar' },
            { header: 'Deutsch', lang: 'de', tone: 'primary' },
            { header: 'المعنى', lang: 'ar' },
          ],
          rows: [
            ['غير رسمي', "Wie geht's?", 'كيف حالك؟'],
            ['رسمي', 'Wie geht es Ihnen?', 'كيف حالك؟'],
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'success',
          icon: 'check',
          titleAr: 'عند الشك، ابدأ بـ Guten Tag',
          bodyAr:
            'نهاراً، إذا لم تكن متأكداً من درجة الرسمية فابدأ بـ [[Guten Tag]]؛ فهي الأسلم مع من لا تعرفه، ثم اتبع أسلوب محدّثك.',
        },
      ],
    },
    {
      kickerDe: 'Abschied',
      tone: 'plum',
      titleAr: 'كيف تودّع',
      bodyAr: 'يتغيّر الوداع بحسب درجة الرسمية، وبحسب متى تتوقع أن تلتقي بالشخص مرة أخرى.',
      blocks: [
        {
          kind: 'patternCards',
          cards: [
            {
              titleAr: 'رسمي',
              subAr: 'مع الغرباء وفي العمل',
              tone: 'primary',
              items: [{ de: 'Auf Wiedersehen!', ar: 'إلى اللقاء' }],
            },
            {
              titleAr: 'غير رسمي',
              subAr: 'مع الأصدقاء والعائلة',
              tone: 'highlight',
              items: [{ de: 'Tschüss!', ar: 'وداعاً' }],
            },
            {
              titleAr: 'إلى متى؟',
              subAr: 'تُضاف إلى أي وداع، رسمياً كان أو لا',
              tone: 'plum',
              items: [
                { de: 'Bis bald!', ar: 'إلى اللقاء قريباً' },
                { de: 'Bis morgen!', ar: 'إلى الغد' },
              ],
            },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'error',
          icon: 'alert',
          titleAr: 'Gute Nacht ليست «مساء الخير»',
          bodyAr:
            'تُقال [[Gute Nacht]] عند الانصراف أو النوم فقط. للتحية عند اللقاء مساءً قل [[Guten Abend]].',
        },
      ],
    },
  ],
  examples: [
    { de: 'Guten Morgen!', ar: 'صباح الخير!' },
    { de: 'Guten Tag, Frau Müller!', ar: 'نهارك سعيد، سيدة مولر!' },
    { de: "Hallo, wie geht's?", ar: 'مرحباً، كيف حالك؟' },
    { de: 'Auf Wiedersehen!', ar: 'إلى اللقاء!' },
    { de: 'Tschüss! Bis morgen!', ar: 'وداعاً! إلى الغد!' },
  ],
  vocabulary: [
    { id: 'voc-begruessungen-hallo', word: 'Hallo', partOfSpeech: 'interjection', meaningAr: 'مرحباً', level: 'A1', category: 'Begrüßungen', example: { de: 'Hallo, ich bin Lena.', ar: 'مرحباً، أنا لينا.' } },
    { id: 'voc-begruessungen-guten-morgen', word: 'Guten Morgen', partOfSpeech: 'phrase', meaningAr: 'صباح الخير', level: 'A1', category: 'Begrüßungen', example: { de: 'Guten Morgen, Herr Braun!', ar: 'صباح الخير يا سيد براون!' } },
    { id: 'voc-begruessungen-guten-tag', word: 'Guten Tag', partOfSpeech: 'phrase', meaningAr: 'نهارك سعيد', level: 'A1', category: 'Begrüßungen', example: { de: 'Guten Tag, Frau Schmidt.', ar: 'نهارك سعيد يا سيدة شميدت.' } },
    { id: 'voc-begruessungen-guten-abend', word: 'Guten Abend', partOfSpeech: 'phrase', meaningAr: 'مساء الخير', level: 'A1', category: 'Begrüßungen', example: { de: 'Guten Abend, willkommen!', ar: 'مساء الخير، أهلاً بك!' } },
    { id: 'voc-begruessungen-auf-wiedersehen', word: 'Auf Wiedersehen', partOfSpeech: 'phrase', meaningAr: 'إلى اللقاء (رسمي)', level: 'A1', category: 'Begrüßungen', example: { de: 'Auf Wiedersehen, Herr Braun!', ar: 'إلى اللقاء يا سيد براون!' } },
    { id: 'voc-begruessungen-tschuess', word: 'Tschüss', partOfSpeech: 'interjection', meaningAr: 'وداعاً (غير رسمي)', level: 'A1', category: 'Begrüßungen', example: { de: 'Tschüss, bis morgen!', ar: 'وداعاً، أراك غداً!' } },
    {
      id: 'voc-begruessungen-wie-gehts',
      word: "Wie geht's?",
      partOfSpeech: 'phrase',
      meaningAr: 'كيف حالك؟ (غير رسمي)',
      level: 'A1',
      category: 'Begrüßungen',
      example: { de: "Hallo Tom, wie geht's?", ar: 'مرحباً توم، كيف حالك؟' },
    },
    { id: 'voc-begruessungen-danke', word: 'danke', partOfSpeech: 'adverb', meaningAr: 'شكراً', level: 'A1', category: 'Begrüßungen', example: { de: 'Danke, es geht mir gut.', ar: 'شكراً، أنا بخير.' } },
    { id: 'voc-begruessungen-bitte', word: 'bitte', partOfSpeech: 'adverb', meaningAr: 'من فضلك / عفواً', level: 'A1', category: 'Begrüßungen', example: { de: 'Einen Kaffee, bitte.', ar: 'قهوة من فضلك.' } },
  ],
  exercises: [
    {
      id: 'ex-begruessungen-1',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'أي عبارة تُستخدم للتحية في المساء؟',
      questionDe: '___ ! Wie war dein Tag?',
      options: ['Guten Morgen', 'Guten Abend', 'Gute Nacht', 'Guten Tag'],
      correctIndex: 1,
      explanationAr:
        '"Guten Abend" تُستخدم للتحية في المساء عند اللقاء، بينما "Gute Nacht" تُقال فقط عند النوم أو الوداع ليلاً وليست تحية عند اللقاء.',
    },
    {
      id: 'ex-begruessungen-2',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: '„Tschüss" ist eine formelle Verabschiedung.',
      isTrue: false,
      explanationAr:
        '"Tschüss" غير رسمية وتُستخدم بين الأصدقاء والمعارف، أما الوداع الرسمي فهو "Auf Wiedersehen".',
    },
    {
      id: 'ex-begruessungen-3',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل التحية الصباحية',
      sentenceDe: '___ Morgen! Wie geht\'s?',
      acceptedAnswers: ['Guten'],
      hint: 'التحية الصباحية تتكون من كلمتين: كلمة الوصف + Morgen',
      explanationAr: 'التحية الصباحية الكاملة هي "Guten Morgen".',
    },
    {
      id: 'ex-begruessungen-4',
      type: 'listening',
      level: 'A1',
      promptAr: 'استمع واختر ما سمعت',
      audioText: 'Guten Tag, wie geht es Ihnen?',
      options: ['Guten Tag, wie geht es Ihnen?', 'Guten Abend, bis morgen!', 'Hallo, wie heißt du?', 'Auf Wiedersehen!'],
      correctIndex: 0,
      explanationAr: 'الجملة المسموعة هي تحية رسمية نهارية مع سؤال عن الحال: "Guten Tag, wie geht es Ihnen?".',
    },
  ],
  commonMistakes: [
    {
      wrong: 'Gute Nacht! (عند اللقاء مساءً)',
      correct: 'Guten Abend!',
      explanationAr: 'تُستخدم "Gute Nacht" فقط عند النوم أو الانصراف ليلاً، وليست تحية تُقال عند اللقاء.',
    },
    {
      wrong: 'Tschüss (في نهاية رسالة عمل رسمية)',
      correct: 'Mit freundlichen Grüßen',
      explanationAr: 'تُختم الرسائل الرسمية بصيغة مكتوبة مثل "Mit freundlichen Grüßen"، ولا يناسبها "Tschüss".',
    },
  ],
}

export const lessonSichVorstellen: Lesson = {
  id: 'a1-m01-l02',
  slug: 'sich-vorstellen',
  level: 'A1',
  moduleId: 'a1-m01',
  title: 'Sich vorstellen',
  titleAr: 'التعريف بالنفس',
  estimatedMinutes: 15,
  taglineAr:
    'جمل التعريف الأولى: اسمك، ومن أين أنت، وكيف تسأل الآخرين السؤالين نفسيهما.',
  heroExample: { de: 'Ich heiße Omar und ich komme aus Jordanien.', ar: 'اسمي عمر وأنا من الأردن.' },
  objectivesAr: [
    'تكوين جمل بسيطة للتعريف بالنفس',
    'طرح أسئلة عن الاسم وبلد المنشأ',
    'استخدام الفعلين heißen و kommen في هذا السياق',
  ],
  explanation: [
    {
      icon: 'message',
      kickerDe: 'Der Name',
      tone: 'accent',
      titleAr: 'السؤال عن الاسم',
      bodyAr:
        'نستخدم الفعل [[heißen]] (يُدعى) للسؤال عن الاسم. للسؤال صيغتان بحسب درجة الرسمية، والجواب واحد: [[Ich heiße]] + الاسم.',
      blocks: [
        {
          kind: 'compare',
          titleAr: 'جرّب بنفسك: السؤال نفسه بأسلوبين',
          modes: [
            {
              labelAr: 'غير رسمي',
              captionAr: 'مع صديق أو من هو في عمرك: du.',
              parts: [
                { text: 'Wie heißt', tone: 'accent' },
                { text: 'du?', tone: 'highlight' },
              ],
            },
            {
              labelAr: 'رسمي',
              captionAr: 'مع غريب أو في العمل: Sie.',
              parts: [
                { text: 'Wie heißen', tone: 'accent' },
                { text: 'Sie?', tone: 'primary' },
              ],
            },
          ],
        },
        {
          kind: 'formula',
          tags: [
            { text: 'Ich heiße', tone: 'primary', noteAr: 'الجواب' },
            { text: 'Anna', tone: 'accent', noteAr: 'اسمك' },
          ],
        },
      ],
    },
    {
      icon: 'globe',
      kickerDe: 'Das Land',
      tone: 'primary',
      titleAr: 'التعريف بالبلد',
      bodyAr:
        'للسؤال عن بلد المنشأ نقول [[Woher kommst du?]] (من أين أنتَ؟) والجواب [[Ich komme aus]] + اسم البلد. لاحظ أننا نستخدم حرف الجر [[aus]] مع الفعل [[kommen]] في هذا السياق.',
      blocks: [
        {
          kind: 'formula',
          tags: [
            { text: 'Ich komme', tone: 'primary' },
            { text: 'aus', tone: 'accent', noteAr: 'من' },
            { text: 'Ägypten', tone: 'highlight', noteAr: 'البلد' },
          ],
        },
        {
          kind: 'examples',
          columns: 2,
          items: [
            { de: 'Woher kommst du?', ar: 'من أين أنتَ؟', badge: 'سؤال' },
            { de: 'Ich komme aus Jordanien.', ar: 'أنا من الأردن.', badge: 'جواب' },
          ],
        },
      ],
    },
    {
      icon: 'sparkles',
      kickerDe: 'Die Verben',
      tone: 'plum',
      titleAr: 'الفعلان heißen وkommen: الصيغ التي تحتاجها الآن',
      bodyAr:
        'يتغيّر آخر الفعل بحسب من يتكلم أو من نخاطب. هذه هي الصيغ الثلاث التي تكفيك في التعريف بالنفس، وستتعلم بقية التصريف لاحقاً.',
      blocks: [
        {
          kind: 'table',
          wrap: true,
          columns: [
            { header: 'Pronomen', lang: 'de' },
            { header: 'heißen', lang: 'de', tone: 'accent' },
            { header: 'kommen', lang: 'de', tone: 'primary' },
          ],
          rows: [
            ['ich', 'heiße', 'komme'],
            ['du', 'heißt', 'kommst'],
            ['Sie', 'heißen', 'kommen'],
          ],
        },
      ],
    },
  ],
  examples: [
    { de: 'Wie heißt du?', ar: 'ما اسمك؟' },
    { de: 'Ich heiße Anna.', ar: 'اسمي آنا.' },
    { de: 'Woher kommst du?', ar: 'من أين أنتَ؟' },
    { de: 'Ich komme aus Ägypten.', ar: 'أنا من مصر.' },
    { de: 'Ich bin Student.', ar: 'أنا طالب.' },
  ],
  vocabulary: [
    { id: 'voc-sich-vorstellen-heissen', word: 'heißen', partOfSpeech: 'verb', meaningAr: 'يُدعى / اسمه', level: 'A1', category: 'Sich vorstellen', verb: { praeteritum: 'hieß', partizip: 'geheißen', auxiliary: 'haben' }, example: { de: 'Ich heiße Omar.', ar: 'اسمي عمر.' } },
    { id: 'voc-sich-vorstellen-kommen', word: 'kommen', partOfSpeech: 'verb', meaningAr: 'يأتي / قادم من', level: 'A1', category: 'Sich vorstellen', verb: { praeteritum: 'kam', partizip: 'gekommen', auxiliary: 'sein' }, example: { de: 'Ich komme aus Jordanien.', ar: 'أنا من الأردن.' } },
    { id: 'voc-sich-vorstellen-name', word: 'Name', article: 'der', plural: 'Namen', partOfSpeech: 'noun', meaningAr: 'الاسم', level: 'A1', category: 'Sich vorstellen', example: { de: 'Mein Name ist Samir.', ar: 'اسمي سمير.' } },
    { id: 'voc-sich-vorstellen-land', word: 'Land', article: 'das', plural: 'Länder', partOfSpeech: 'noun', meaningAr: 'البلد', level: 'A1', category: 'Sich vorstellen', example: { de: 'Deutschland ist ein Land in Europa.', ar: 'ألمانيا بلد في أوروبا.' } },
    { id: 'voc-sich-vorstellen-woher', word: 'Woher?', partOfSpeech: 'phrase', meaningAr: 'من أين؟', level: 'A1', category: 'Sich vorstellen', example: { de: 'Woher kommst du?', ar: 'من أين أنت؟' } },
  ],
  exercises: [
    {
      id: 'ex-sich-vorstellen-1',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل الجملة',
      sentenceDe: 'Ich ___ Sara.',
      acceptedAnswers: ['heiße'],
      hint: 'تصريف heißen مع "ich"',
      explanationAr: 'مع الضمير "ich" يُصرَّف الفعل heißen إلى "heiße".',
    },
    {
      id: 'ex-sich-vorstellen-2',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'أي سؤال يناسب الإجابة التالية؟',
      questionDe: '„Ich komme aus Marokko."',
      options: ['Wie heißt du?', 'Woher kommst du?', "Wie geht's?", 'Was ist das?'],
      correctIndex: 1,
      explanationAr: 'الإجابة تتحدث عن بلد المنشأ، لذا السؤال المناسب هو "Woher kommst du?".',
    },
    {
      id: 'ex-sich-vorstellen-3',
      type: 'ordering',
      level: 'A1',
      promptAr: 'رتب الكلمات لتكوين سؤال صحيح',
      words: ['heißt', '?', 'Wie', 'du'],
      correctOrder: [2, 0, 3, 1],
      explanationAr: 'الترتيب الصحيح: "Wie heißt du?" — أداة الاستفهام أولاً، ثم الفعل، ثم الفاعل.',
    },
    {
      id: 'ex-sich-vorstellen-4',
      type: 'vocab-recall',
      level: 'A1',
      promptAr: 'ما معنى هذه الكلمة؟',
      vocabularyId: 'voc-sich-vorstellen-name',
      questionDe: 'der Name',
      correctAnswerAr: 'الاسم',
      distractorsAr: ['البلد', 'السؤال', 'الصديق'],
      explanationAr: '"der Name" تعني "الاسم"، وهي اسم مذكر (der).',
    },
  ],
  commonMistakes: [
    {
      wrong: 'Ich bin heiße Tom.',
      correct: 'Ich heiße Tom.',
      explanationAr: 'لا يجوز الجمع بين "bin" و"heiße" في الجملة نفسها؛ استخدم فعلاً واحداً فقط للتعريف بالاسم.',
    },
    {
      wrong: 'Ich komme Ägypten.',
      correct: 'Ich komme aus Ägypten.',
      explanationAr: 'يجب استخدام حرف الجر "aus" مع الفعل kommen عند ذكر بلد المنشأ.',
    },
  ],
}

export const lessonAlphabet: Lesson = {
  id: 'a1-m01-l03',
  slug: 'alphabet',
  level: 'A1',
  moduleId: 'a1-m01',
  title: 'Alphabet',
  titleAr: 'الأبجدية',
  estimatedMinutes: 12,
  objectivesAr: [
    'التعرف على الحروف الأبجدية الألمانية ونطقها',
    'التعرف على الحروف المتحولة (Umlaute: ä ö ü) وحرف ß',
    'تهجئة الكلمات والأسماء بالألمانية',
  ],
  explanation: [
    {
      icon: 'type',
      kickerDe: 'Das Alphabet',
      tone: 'accent',
      titleAr: 'الأبجدية الألمانية: 26 حرفاً',
      bodyAr:
        'تستخدم الألمانية الحروف اللاتينية الـ26 نفسها، ولكل حرف اسم نقوله عند التهجئة. اضغط على أي بطاقة لتسمع اسم الحرف، وانظر إلى الكلمة التي تبدأ به. الحروف المصوِّتة ([[a e i o u]]) لها لون مختلف عن بقية الحروف.',
      blocks: [
        {
          kind: 'tileGrid',
          columns: 5,
          ltr: true,
          tone: 'primary',
          items: [
            { mark: 'Aa', de: 'a', ar: 'تفاحة', exampleDe: 'der Apfel', tone: 'highlight' },
            { mark: 'Bb', de: 'be', ar: 'كرة', exampleDe: 'der Ball' },
            { mark: 'Cc', de: 'ce', speakDe: 'tse', ar: 'حاسوب', exampleDe: 'der Computer' },
            { mark: 'Dd', de: 'de', ar: 'سقف', exampleDe: 'das Dach' },
            { mark: 'Ee', de: 'e', ar: 'بيضة', exampleDe: 'das Ei', tone: 'highlight' },
            { mark: 'Ff', de: 'ef', ar: 'سمكة', exampleDe: 'der Fisch' },
            { mark: 'Gg', de: 'ge', ar: 'حديقة', exampleDe: 'der Garten' },
            { mark: 'Hh', de: 'ha', ar: 'بيت', exampleDe: 'das Haus' },
            { mark: 'Ii', de: 'i', ar: 'جزيرة', exampleDe: 'die Insel', tone: 'highlight' },
            { mark: 'Jj', de: 'jot', ar: 'سنة', exampleDe: 'das Jahr' },
            { mark: 'Kk', de: 'ka', ar: 'قطة', exampleDe: 'die Katze' },
            { mark: 'Ll', de: 'el', ar: 'مصباح', exampleDe: 'die Lampe' },
            { mark: 'Mm', de: 'em', ar: 'رجل', exampleDe: 'der Mann' },
            { mark: 'Nn', de: 'en', ar: 'أنف', exampleDe: 'die Nase' },
            { mark: 'Oo', de: 'o', ar: 'فاكهة', exampleDe: 'das Obst', tone: 'highlight' },
            { mark: 'Pp', de: 'pe', ar: 'حديقة عامة', exampleDe: 'der Park' },
            { mark: 'Qq', de: 'ku', ar: 'مربّع', exampleDe: 'das Quadrat' },
            { mark: 'Rr', de: 'er', ar: 'راديو', exampleDe: 'das Radio' },
            { mark: 'Ss', de: 'es', ar: 'شمس', exampleDe: 'die Sonne' },
            { mark: 'Tt', de: 'te', ar: 'طاولة', exampleDe: 'der Tisch' },
            { mark: 'Uu', de: 'u', ar: 'ساعة', exampleDe: 'die Uhr', tone: 'highlight' },
            { mark: 'Vv', de: 'vau', speakDe: 'fau', ar: 'أب', exampleDe: 'der Vater' },
            { mark: 'Ww', de: 'we', ar: 'ماء', exampleDe: 'das Wasser' },
            { mark: 'Xx', de: 'ix', speakDe: 'iks', ar: 'إكسيليفون', exampleDe: 'das Xylophon' },
            { mark: 'Yy', de: 'ypsilon', speakDe: 'Ypsilon', ar: 'يوغا', exampleDe: 'das Yoga' },
            { mark: 'Zz', de: 'zett', speakDe: 'tset', ar: 'قطار', exampleDe: 'der Zug' },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'highlight',
          icon: 'lightbulb',
          titleAr: 'اسم الحرف ليس صوته داخل الكلمة',
          bodyAr:
            'اسم الحرف [[v]] هو «فاو» (vau)، لكنه في [[Vater]] يُنطق كـ «ف»؛ واسم الحرف [[w]] هو «ڤه» (we) وهو في [[Wasser]] «ڤ». وفي [[Zug]] يُنطق [[z]] «تس». تعلّم الأسماء للتهجئة، وتعلّم الأصوات مع الكلمات.',
        },
      ],
    },
    {
      icon: 'sparkles',
      kickerDe: 'Umlaute und ß',
      tone: 'highlight',
      titleAr: 'الحروف الخاصة: [[ä]] و[[ö]] و[[ü]] و[[ß]]',
      bodyAr:
        'هذه أربعة حروف إضافية لا مقابل لها في العربية. النقطتان فوق الحرف (Umlaut) تغيّران صوته، وقد تغيّران معنى الكلمة كلها. اضغط على كل حرف لتسمعه.',
      blocks: [
        {
          kind: 'tileGrid',
          columns: 4,
          ltr: true,
          tone: 'highlight',
          items: [
            { mark: 'Ää', de: 'ä', ar: 'قريب من e', exampleDe: 'der Bär' },
            { mark: 'Öö', de: 'ö', ar: 'e بشفتين مستديرتين', exampleDe: 'das Öl' },
            { mark: 'Üü', de: 'ü', ar: 'i بشفتين مستديرتين', exampleDe: 'die Übung' },
            { mark: 'ß', de: 'Eszett', ar: 'صوت «س»', exampleDe: 'die Straße' },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'primary',
          icon: 'compass',
          titleAr: 'كيف تنطق ö وü؟',
          bodyAr:
            'لنطق [[ö]] قل [[e]] ثم دوِّر شفتيك كما تفعل عند قول «و» **دون أن يتغيّر الصوت**. ولنطق [[ü]] قل [[i]] وشفتاك مستديرتان بالطريقة نفسها. أما [[ä]] فيُنطق قريباً من [[e]].',
        },
        {
          kind: 'table',
          captionAr: 'النقطتان تغيّران المعنى',
          wrap: true,
          columns: [
            { header: 'ohne Umlaut', lang: 'de' },
            { header: 'المعنى', lang: 'ar' },
            { header: 'mit Umlaut', lang: 'de', tone: 'highlight' },
            { header: 'المعنى', lang: 'ar' },
          ],
          rows: [
            ['schon', 'بالفعل', 'schön', 'جميل'],
            ['zahlen', 'يدفع', 'zählen', 'يَعُدّ'],
          ],
        },
        {
          kind: 'patternCards',
          cards: [
            {
              titleAr: 'ß بعد صوت طويل',
              subAr: 'الصوت قبله طويل أو مركّب (ei، au …)',
              formula: 'طويل + ß',
              tone: 'highlight',
              items: [
                { de: 'die Straße', ar: 'الشارع' },
                { de: 'der Fuß', ar: 'القدم' },
                { de: 'groß', ar: 'كبير' },
                { de: 'heiß', ar: 'ساخن' },
              ],
            },
            {
              titleAr: 'ss بعد صوت قصير',
              subAr: 'الصوت قبله قصير',
              formula: 'قصير + ss',
              tone: 'accent',
              items: [
                { de: 'das Wasser', ar: 'الماء' },
                { de: 'er muss', ar: 'عليه أن' },
                { de: 'der Fluss', ar: 'النهر' },
              ],
            },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'accent',
          icon: 'alert',
          titleAr: 'قواعد صغيرة عن ß',
          bodyAr:
            'يُنطق [[ß]] كحرف «س» المهموس، ولا يأتي **أبداً في أول الكلمة**. وفي سويسرا يُكتب [[ss]] دائماً بدلاً منه، فلا تستغرب إن رأيت [[Strasse]] هناك.',
        },
      ],
    },
    {
      icon: 'phone',
      kickerDe: 'Buchstabieren',
      tone: 'primary',
      titleAr: 'التهجئة: كيف تقول اسمك حرفاً حرفاً',
      bodyAr:
        'نستخدم التهجئة (Buchstabieren) لتوضيح الأسماء، خاصة عبر الهاتف وعند الحجز والتسجيل. نقرأ الحروف واحداً بعد الآخر بأسمائها، وإذا اختلط عليك حرفان متشابهان نقول اسماً لكل حرف.',
      blocks: [
        {
          kind: 'examples',
          titleAr: 'جمل التهجئة',
          columns: 1,
          items: [
            { de: 'Wie schreibt man das?', ar: 'كيف تُكتب هذه الكلمة؟' },
            { de: 'Können Sie das buchstabieren?', ar: 'هل يمكنك تهجئتها؟ (رسمي)', badge: 'Sie' },
            { de: 'Kannst du das buchstabieren?', ar: 'هل يمكنك تهجئتها؟ (غير رسمي)', badge: 'du' },
          ],
        },
        {
          kind: 'table',
          captionAr: 'مثال: الاسم Müller',
          wrap: true,
          columns: [
            { header: 'Buchstabe', lang: 'de', tone: 'primary' },
            { header: 'wie …', lang: 'de' },
          ],
          rows: [
            ['M', 'wie Martha'],
            ['Ü', 'wie Übermut'],
            ['L', 'wie Ludwig'],
            ['L', 'wie Ludwig'],
            ['E', 'wie Emil'],
            ['R', 'wie Richard'],
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'highlight',
          icon: 'lightbulb',
          titleAr: 'جدولان للتهجئة، وكلاهما مستعمل',
          bodyAr:
            'الجدول التقليدي يستخدم أسماء أشخاص ([[A wie Anton]]، [[B wie Berta]]). وصدر في 2022 جدول رسمي جديد (DIN 5009) يستخدم أسماء مدن ([[A wie Aachen]]، [[B wie Berlin]]). كثيرون ما زالوا يقولون Anton وBerta، وإن سمعت اسماً لا تعرفه فاطلب منه أن يعيد الحرف.',
        },
      ],
    },
  ],
  examples: [
    { de: 'Wie schreibt man das?', ar: 'كيف تُكتب هذه الكلمة؟' },
    { de: 'Können Sie das buchstabieren?', ar: 'هل يمكنك تهجئتها؟' },
    { de: 'Das Wort „schön" hat einen Umlaut.', ar: 'كلمة "schön" تحتوي على حرف متحول.' },
  ],
  vocabulary: [
    { id: 'voc-alphabet-buchstabe', word: 'Buchstabe', article: 'der', plural: 'Buchstaben', partOfSpeech: 'noun', meaningAr: 'الحرف', level: 'A1', category: 'Alphabet', example: { de: 'Das Wort „Haus“ hat vier Buchstaben.', ar: 'كلمة «Haus» فيها أربعة أحرف.' } },
    { id: 'voc-alphabet-buchstabieren', word: 'buchstabieren', partOfSpeech: 'verb', meaningAr: 'يتهجّى', level: 'A1', category: 'Alphabet', verb: { praeteritum: 'buchstabierte', partizip: 'buchstabiert', auxiliary: 'haben' }, example: { de: 'Ich buchstabiere: H-A-U-S.', ar: 'أتهجّى: H-A-U-S.' } },
    { id: 'voc-alphabet-alphabet', word: 'Alphabet', article: 'das', plural: 'Alphabete', partOfSpeech: 'noun', meaningAr: 'الأبجدية', level: 'A1', category: 'Alphabet', example: { de: 'Das Alphabet hat 26 Buchstaben.', ar: 'الأبجدية فيها 26 حرفاً (إضافةً إلى ä وö وü وß).' } },
    { id: 'voc-alphabet-umlaut', word: 'Umlaut', article: 'der', plural: 'Umlaute', partOfSpeech: 'noun', meaningAr: 'الحرف المتحول (ä, ö, ü)', level: 'A1', category: 'Alphabet', example: { de: 'Das „ü“ in „Tür“ ist ein Umlaut.', ar: 'حرف «ü» في كلمة «Tür» حرف متحوّل (Umlaut).' } },
  ],
  exercises: [
    {
      id: 'ex-alphabet-1',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: 'Der Buchstabe „ß" steht am Wortanfang.',
      isTrue: false,
      explanationAr: 'حرف "ß" لا يظهر أبداً في بداية الكلمة في اللغة الألمانية.',
    },
    {
      id: 'ex-alphabet-2',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'أي كلمة تحتوي على حرف متحول (Umlaut)؟',
      questionDe: '',
      options: ['Haus', 'Straße', 'schön', 'Buch'],
      correctIndex: 2,
      explanationAr: 'كلمة "schön" تحتوي على الحرف المتحول "ö".',
    },
    {
      id: 'ex-alphabet-3',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'أكمل الجملة',
      sentenceDe: 'Ä, Ö und Ü heißen ___.',
      acceptedAnswers: ['Umlaute', 'Umlaut'],
      explanationAr: 'تُسمى هذه الحروف الثلاثة "Umlaute" (حروف متحولة).',
    },
  ],
  commonMistakes: [
    {
      wrong: 'نطق "ß" مثل حرف B',
      correct: 'ينطق "ß" مثل حرف "s" مشددة (كما في كلمة Straße)',
      explanationAr: 'حرف ß يُنطق دائماً كصوت "س" وليس "ب"، رغم تشابه شكله مع حرف B في بعض الخطوط.',
    },
  ],
}

export const lessonZahlen: Lesson = {
  id: 'a1-m01-l04',
  slug: 'zahlen',
  level: 'A1',
  moduleId: 'a1-m01',
  title: 'Zahlen',
  titleAr: 'الأرقام',
  estimatedMinutes: 18,
  taglineAr:
    'من الصفر إلى المئة: الأرقام الأساسية أولاً، ثم القواعد التي تُبنى بها بقية الأرقام، وأخيراً الأرقام المركّبة.',
  heroExample: { de: 'Ich bin zwanzig Jahre alt.', ar: 'عمري عشرون عاماً.' },
  objectivesAr: [
    'عد الأرقام من صفر إلى عشرين، والعشرات حتى المئة',
    'تكوين الأرقام المركبة مثل 21 و23',
    'استخدام الأرقام في جمل بسيطة عن العمر والكمية',
  ],
  explanation: [
    {
      icon: 'hash',
      kickerDe: 'Null bis zwölf',
      tone: 'accent',
      titleAr: 'الأرقام من 0 إلى 12',
      bodyAr:
        'هذه الأرقام لا تجمعها قاعدة، فاحفظها كما هي؛ كل ما بعدها يُبنى منها. اضغط على أي بطاقة لتسمع نطقها.',
      blocks: [
        {
          kind: 'tileGrid',
          columns: 5,
          items: [
            { mark: '0', de: 'null', ar: 'صفر' },
            { mark: '1', de: 'eins', ar: 'واحد' },
            { mark: '2', de: 'zwei', ar: 'اثنان' },
            { mark: '3', de: 'drei', ar: 'ثلاثة' },
            { mark: '4', de: 'vier', ar: 'أربعة' },
            { mark: '5', de: 'fünf', ar: 'خمسة' },
            { mark: '6', de: 'sechs', ar: 'ستة' },
            { mark: '7', de: 'sieben', ar: 'سبعة' },
            { mark: '8', de: 'acht', ar: 'ثمانية' },
            { mark: '9', de: 'neun', ar: 'تسعة' },
            { mark: '10', de: 'zehn', ar: 'عشرة' },
            { mark: '11', de: 'elf', ar: 'أحد عشر', tone: 'plum' },
            { mark: '12', de: 'zwölf', ar: 'اثنا عشر', tone: 'plum' },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'accent',
          icon: 'lightbulb',
          titleAr: 'eins عند العدّ فقط',
          bodyAr:
            'نقول [[Eins, zwei, drei …]] عند العدّ. أما قبل الاسم فيصير [[ein]]، مثل [[ein Euro]] و[[ein Uhr]].',
        },
      ],
    },
    {
      icon: 'hash',
      kickerDe: 'Dreizehn bis neunzehn',
      tone: 'highlight',
      titleAr: 'من 13 إلى 19: الرقم + zehn',
      bodyAr:
        'تُبنى بإضافة [[zehn]] (عشرة) إلى الرقم الأساسي، فيُقال الرقم أولاً ثم العشرة. وفيها استثناءان يجب حفظهما.',
      blocks: [
        {
          kind: 'formula',
          tags: [
            { text: 'drei', tone: 'primary', noteAr: 'الرقم' },
            { text: '+ zehn', tone: 'accent', noteAr: 'عشرة' },
            { text: '= dreizehn', tone: 'success', noteAr: '13' },
          ],
        },
        {
          kind: 'tileGrid',
          columns: 4,
          tone: 'highlight',
          items: [
            { mark: '13', de: 'dreizehn', ar: 'ثلاثة عشر' },
            { mark: '14', de: 'vierzehn', ar: 'أربعة عشر' },
            { mark: '15', de: 'fünfzehn', ar: 'خمسة عشر' },
            { mark: '16', de: 'sechzehn', ar: 'ستة عشر', tone: 'error' },
            { mark: '17', de: 'siebzehn', ar: 'سبعة عشر', tone: 'error' },
            { mark: '18', de: 'achtzehn', ar: 'ثمانية عشر' },
            { mark: '19', de: 'neunzehn', ar: 'تسعة عشر' },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'error',
          icon: 'alert',
          titleAr: 'استثناءان: 16 و17',
          bodyAr:
            '[[sechs]] تفقد حرف الـ s فتصير [[sechzehn]]، و[[sieben]] تفقد [[en]] فتصير [[siebzehn]].',
        },
      ],
    },
    {
      icon: 'hash',
      kickerDe: 'Zwanzig bis hundert',
      tone: 'primary',
      titleAr: 'العشرات والأرقام المركّبة',
      bodyAr:
        'تُبنى العشرات بإضافة [[-zig]] إلى الرقم الأساسي، إلا [[dreißig]] فتنتهي بـ [[-ßig]]. وفي بعضها تغيّر إملائي: [[zwei → zwanzig]]، [[sechs → sechzig]]، [[sieben → siebzig]].',
      blocks: [
        {
          kind: 'tileGrid',
          columns: 5,
          tone: 'primary',
          items: [
            { mark: '20', de: 'zwanzig', ar: 'عشرون' },
            { mark: '30', de: 'dreißig', ar: 'ثلاثون', tone: 'plum' },
            { mark: '40', de: 'vierzig', ar: 'أربعون' },
            { mark: '50', de: 'fünfzig', ar: 'خمسون' },
            { mark: '60', de: 'sechzig', ar: 'ستون', tone: 'plum' },
            { mark: '70', de: 'siebzig', ar: 'سبعون', tone: 'plum' },
            { mark: '80', de: 'achtzig', ar: 'ثمانون' },
            { mark: '90', de: 'neunzig', ar: 'تسعون' },
            { mark: '100', de: 'hundert', ar: 'مئة' },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'accent',
          icon: 'lightbulb',
          titleAr: 'الآحاد أولاً، كما في العربية',
          bodyAr:
            'في الأرقام المركّبة نقرأ الآحاد قبل العشرات ونربطهما بـ [[und]]: [[einundzwanzig]] = «واحد وعشرون». الترتيب نفسه الذي تعرفه من العربية.',
        },
        {
          kind: 'table',
          wrap: true,
          captionAr: 'كيف يُبنى الرقم المركّب',
          columns: [
            { header: 'الرقم', lang: 'ar' },
            { header: 'Deutsch', lang: 'de', tone: 'primary' },
            { header: 'التحليل', lang: 'ar' },
          ],
          rows: [
            ['21', 'einundzwanzig', 'ein + und + zwanzig'],
            ['35', 'fünfunddreißig', 'fünf + und + dreißig'],
            ['48', 'achtundvierzig', 'acht + und + vierzig'],
            ['73', 'dreiundsiebzig', 'drei + und + siebzig'],
            ['99', 'neunundneunzig', 'neun + und + neunzig'],
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'error',
          icon: 'alert',
          titleAr: 'كلمة واحدة، و eins تصير ein',
          bodyAr:
            'يُكتب الرقم المركّب كلمة واحدة بلا مسافات، ويتحوّل [[eins]] إلى [[ein]]: [[einundzwanzig]] وليس [[einsundzwanzig]].',
        },
      ],
    },
  ],
  examples: [
    { de: 'Ich bin zwanzig Jahre alt.', ar: 'عمري عشرون عاماً.' },
    { de: 'Er hat drei Kinder.', ar: 'لديه ثلاثة أطفال.' },
    { de: 'Die Zahl einundzwanzig kommt nach zwanzig.', ar: 'الرقم واحد وعشرون يأتي بعد عشرين.' },
  ],
  vocabulary: [
    { id: 'voc-zahlen-eins', word: 'eins', partOfSpeech: 'number', meaningAr: 'واحد', level: 'A1', category: 'Zahlen', example: { de: 'Eins plus eins ist zwei.', ar: 'واحد زائد واحد يساوي اثنين.' } },
    { id: 'voc-zahlen-zwei', word: 'zwei', partOfSpeech: 'number', meaningAr: 'اثنان', level: 'A1', category: 'Zahlen', example: { de: 'Zwei Kaffee, bitte.', ar: 'قهوتان من فضلك.' } },
    { id: 'voc-zahlen-drei', word: 'drei', partOfSpeech: 'number', meaningAr: 'ثلاثة', level: 'A1', category: 'Zahlen', example: { de: 'Drei Äpfel, bitte.', ar: 'ثلاث تفاحات من فضلك.' } },
    { id: 'voc-zahlen-zehn', word: 'zehn', partOfSpeech: 'number', meaningAr: 'عشرة', level: 'A1', category: 'Zahlen', example: { de: 'Zehn Euro, bitte.', ar: 'عشرة يورو من فضلك.' } },
    { id: 'voc-zahlen-zwanzig', word: 'zwanzig', partOfSpeech: 'number', meaningAr: 'عشرون', level: 'A1', category: 'Zahlen', example: { de: 'Ich bin zwanzig Jahre alt.', ar: 'عمري عشرون عاماً.' } },
    { id: 'voc-zahlen-hundert', word: 'hundert', partOfSpeech: 'number', meaningAr: 'مئة', level: 'A1', category: 'Zahlen', example: { de: 'Das Zimmer kostet hundert Euro.', ar: 'الغرفة تكلّف مئة يورو.' } },
    { id: 'voc-zahlen-die-zahl', word: 'Zahl', article: 'die', plural: 'Zahlen', partOfSpeech: 'noun', meaningAr: 'الرقم', level: 'A1', category: 'Zahlen', example: { de: 'Welche Zahl ist das?', ar: 'أي رقم هذا؟' } },
    { id: 'voc-zahlen-jahr', word: 'Jahr', article: 'das', plural: 'Jahre', partOfSpeech: 'noun', meaningAr: 'السنة/العام', level: 'A1', category: 'Zahlen', example: { de: 'Ein Jahr hat zwölf Monate.', ar: 'السنة فيها اثنا عشر شهراً.' } },
  ],
  exercises: [
    {
      id: 'ex-zahlen-1',
      type: 'fill-blank',
      level: 'A1',
      promptAr: 'اكتب الرقم 23 بالألمانية',
      sentenceDe: 'Ich bin ___ Jahre alt.',
      acceptedAnswers: ['dreiundzwanzig'],
      hint: 'الآحاد أولاً (drei) ثم und ثم العشرات (zwanzig)',
      explanationAr: 'الرقم 23 يُكتب "dreiundzwanzig" (drei + und + zwanzig).',
    },
    {
      id: 'ex-zahlen-2',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'كيف يُكتب الرقم 16 بالألمانية؟',
      questionDe: '',
      options: ['sechzehn', 'sechszehn', 'sechsehn', 'sechzen'],
      correctIndex: 0,
      explanationAr: 'الرقم 16 هو استثناء: تُحذف حرف "s" من "sechs" فيصبح "sechzehn" وليس "sechszehn".',
    },
    {
      id: 'ex-zahlen-3',
      type: 'ordering',
      level: 'A1',
      promptAr: 'رتب الأرقام تصاعدياً',
      words: ['zehn', 'zwei', 'fünf', 'acht'],
      correctOrder: [1, 2, 3, 0],
      explanationAr: 'الترتيب التصاعدي: zwei (2)، fünf (5)، acht (8)، zehn (10).',
    },
  ],
  commonMistakes: [
    {
      wrong: 'sechszehn',
      correct: 'sechzehn',
      explanationAr: 'الرقم 16 استثناء: تُحذف حرف s من "sechs" قبل إضافة "-zehn".',
    },
    {
      wrong: 'siebenzehn',
      correct: 'siebzehn',
      explanationAr: 'الرقم 17 استثناء: تُحذف "en" من "sieben" قبل إضافة "-zehn".',
    },
    {
      wrong: 'zwanzigeins (لكتابة 21)',
      correct: 'einundzwanzig',
      explanationAr: 'في الأرقام المركبة تُقرأ الآحاد قبل العشرات دائماً، وتُربط بأداة "und".',
    },
  ],
}

export const lessonPersonalpronomen: Lesson = {
  id: 'a1-m01-l05',
  slug: 'personalpronomen',
  level: 'A1',
  moduleId: 'a1-m01',
  title: 'Personalpronomen',
  titleAr: 'ضمائر الفاعل',
  estimatedMinutes: 15,
  objectivesAr: [
    'التعرف على جميع ضمائر الفاعل في اللغة الألمانية',
    'التمييز بين صيغة "du" غير الرسمية وصيغة "Sie" الرسمية',
    'استخدام الضمير المناسب حسب الموقف',
  ],
  explanation: [
    {
      icon: 'users',
      kickerDe: 'Personalpronomen',
      tone: 'accent',
      titleAr: 'ضمائر الفاعل ([[Personalpronomen]])',
      bodyAr:
        'الضمير يحلّ محل الاسم ويقول من يقوم بالفعل. في الألمانية تسعة أشكال: المتكلم والمخاطب والغائب، في المفرد والجمع، وللمخاطب صيغة رسمية. اضغط على أي بطاقة لتسمع جملة بها.',
      blocks: [
        {
          kind: 'table',
          captionAr: 'الأشخاص والعدد',
          wrap: true,
          columns: [
            { header: 'الشخص', lang: 'ar' },
            { header: 'Singular', lang: 'de', tone: 'accent' },
            { header: 'Plural', lang: 'de', tone: 'primary' },
          ],
          rows: [
            ['المتكلم', 'ich', 'wir'],
            ['المخاطب (غير رسمي)', 'du', 'ihr'],
            ['الغائب', 'er / sie / es', 'sie'],
            ['المخاطب (رسمي)', 'Sie', 'Sie'],
          ],
        },
        {
          kind: 'tileGrid',
          columns: 3,
          items: [
            { mark: 'ich', de: 'Ich lerne Deutsch.', ar: 'أنا', tone: 'accent' },
            { mark: 'du', de: 'Du lernst Deutsch.', ar: 'أنتَ / أنتِ — غير رسمي', tone: 'primary' },
            { mark: 'er', de: 'Er lernt Deutsch.', ar: 'هو', tone: 'der' },
            { mark: 'sie', de: 'Sie lernt Deutsch.', ar: 'هي', tone: 'die' },
            { mark: 'es', de: 'Es lernt Deutsch.', ar: 'ضمير المحايد (مثل das Kind)', tone: 'das' },
            { mark: 'wir', de: 'Wir lernen Deutsch.', ar: 'نحن', tone: 'accent' },
            { mark: 'ihr', de: 'Ihr lernt Deutsch.', ar: 'أنتم / أنتن — غير رسمي', tone: 'primary' },
            { mark: 'sie', de: 'Sie wohnen in Köln.', ar: 'هم / هن', tone: 'plum' },
            { mark: 'Sie', de: 'Wo wohnen Sie?', ar: 'حضرتك / حضراتكم — رسمي', tone: 'highlight' },
          ],
        },
      ],
    },
    {
      icon: 'sparkles',
      kickerDe: 'er · sie · es',
      tone: 'primary',
      titleAr: '[[er]] و[[sie]] و[[es]]: الضمير يتبع جنس الاسم',
      bodyAr:
        'مثل العربية، تقول الألمانية «هو» للاسم المذكّر و«هي» للمؤنث حتى مع الأشياء، ولها جنس ثالث هو المحايد وضميره es. الجنس تحدّده أداة الاسم (der / die / das) وليس معنى الكلمة في العربية.',
      blocks: [
        {
          kind: 'examples',
          columns: 1,
          items: [
            {
              badge: 'der → er',
              tone: 'der',
              de: 'Der Tisch ist neu. **Er** ist groß.',
              ar: 'الطاولة جديدة. هي كبيرة.',
              noteAr: 'der Tisch مذكّر في الألمانية، مع أن «الطاولة» مؤنثة في العربية.',
            },
            {
              badge: 'die → sie',
              tone: 'die',
              de: 'Die Lampe ist neu. **Sie** ist schön.',
              ar: 'المصباح جديد. هو جميل.',
              noteAr: 'die Lampe مؤنث في الألمانية، مع أن «المصباح» مذكّر في العربية.',
            },
            {
              badge: 'das → es',
              tone: 'das',
              de: 'Das Buch ist neu. **Es** ist gut.',
              ar: 'الكتاب جديد. هو جيد.',
            },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'highlight',
          icon: 'alert',
          titleAr: 'لا تعتمد على جنس الكلمة في العربية',
          bodyAr:
            'اسأل دائماً: ما أداة الاسم؟ [[der]] ← [[er]]، [[die]] ← [[sie]]، [[das]] ← [[es]]. لذلك تعلّم كل اسم مع أداته منذ الآن، وسنتعلم الأدوات بالتفصيل في درس «Artikel».',
        },
      ],
    },
    {
      icon: 'message',
      kickerDe: 'sie · sie · Sie',
      tone: 'plum',
      titleAr: 'ثلاث كلمات بالشكل نفسه: [[sie]] و[[sie]] و[[Sie]]',
      bodyAr:
        'تُكتب [[sie]] للمفردة المؤنثة (هي) وللجمع (هم / هن) بالشكل نفسه، وتُكتب [[Sie]] بحرف كبير للمخاطب الرسمي. الفرق يظهر في نهاية الفعل وفي الحرف الكبير.',
      blocks: [
        {
          kind: 'compare',
          titleAr: 'جرّب بنفسك: من المقصود؟',
          modes: [
            {
              labelAr: 'هي',
              captionAr: 'مفردة: الفعل ينتهي بـ -t.',
              parts: [
                { text: 'Sie', tone: 'die' },
                { text: 'kommt', tone: 'primary' },
                { text: 'aus Syrien.' },
              ],
            },
            {
              labelAr: 'هم / هن',
              captionAr: 'جمع: الفعل ينتهي بـ -en.',
              parts: [
                { text: 'Sie', tone: 'plum' },
                { text: 'kommen', tone: 'primary' },
                { text: 'aus Syrien.' },
              ],
            },
            {
              labelAr: 'حضرتك (رسمي)',
              captionAr: 'الفعل ينتهي بـ -en مثل «هم»، والحرف S كبير في كل مكان من الجملة.',
              parts: [
                { text: 'Kommen', tone: 'primary' },
                { text: 'Sie', tone: 'highlight' },
                { text: 'aus Syrien?' },
              ],
            },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'error',
          icon: 'alert',
          titleAr: 'في أول الجملة قد يلتبس الأمر',
          bodyAr:
            'كل جملة تبدأ بحرف كبير، فتبدو [[sie]] و[[Sie]] متشابهتين. هنا يحسم **الفعل** والسياق: [[Sie kommt]] تعني «هي تأتي»، أما [[Sie kommen]] فقد تعني «هم يأتون» أو «حضراتكم تأتون» حسب الموقف.',
        },
      ],
    },
    {
      icon: 'compass',
      kickerDe: 'du oder Sie?',
      tone: 'highlight',
      titleAr: '[[du]] أم [[Sie]]؟ اختر حسب الموقف',
      bodyAr:
        'العلاقة بين المتحدثين هي التي تحدّد الضمير. مع الأصدقاء والعائلة والأطفال نقول [[du]]، ومع الغرباء وفي المواقف الرسمية نقول [[Sie]]. ومع عدة أشخاص: [[ihr]] لمن نخاطبهم بـ du، و[[Sie]] لمن نخاطبهم بـ Sie.',
      blocks: [
        {
          kind: 'table',
          captionAr: 'من تخاطب؟',
          wrap: true,
          columns: [
            { header: 'الموقف', lang: 'ar' },
            { header: 'Pronomen', lang: 'de', tone: 'accent' },
            { header: 'Beispiel', lang: 'de' },
          ],
          rows: [
            ['صديق أو فرد من العائلة أو طفل', 'du', 'Wie heißt du?'],
            ['عدة أصدقاء أو أطفال', 'ihr', 'Wo wohnt ihr?'],
            ['شخص غريب أو موظف أو طبيب', 'Sie', 'Wie heißen Sie?'],
            ['عدة أشخاص في موقف رسمي', 'Sie', 'Woher kommen Sie?'],
          ],
          emphasisRows: [2, 3],
        },
        {
          kind: 'compare',
          titleAr: 'الفعل يتغيّر مع الضمير',
          modes: [
            {
              labelAr: 'du — غير رسمي',
              captionAr: 'مع du ينتهي الفعل بـ -st أو -t.',
              parts: [{ text: 'Wie' }, { text: 'heißt', tone: 'primary' }, { text: 'du?', tone: 'accent' }],
            },
            {
              labelAr: 'Sie — رسمي',
              captionAr: 'مع Sie ينتهي الفعل بـ -en.',
              parts: [{ text: 'Wie' }, { text: 'heißen', tone: 'primary' }, { text: 'Sie?', tone: 'highlight' }],
            },
          ],
        },
        {
          kind: 'ruleBox',
          tone: 'success',
          icon: 'check',
          titleAr: 'إذا لم تكن متأكداً فابدأ بـ Sie',
          bodyAr:
            'استخدام [[du]] مع شخص غريب قد يبدو غير مهذَّب، أما [[Sie]] فلا يزعج أحداً. وعادةً يعرض عليك الطرف الأكبر سناً أو الأعلى مقاماً الانتقال إلى [[du]] متى أراد.',
        },
      ],
    },
  ],
  examples: [
    { de: 'Ich lerne Deutsch.', ar: 'أنا أتعلم الألمانية.' },
    { de: 'Du bist mein Freund.', ar: 'أنتَ صديقي.' },
    { de: 'Wir kommen aus Syrien.', ar: 'نحن من سوريا.' },
    { de: 'Sprechen Sie Englisch?', ar: 'هل تتحدث الإنجليزية؟ (رسمي)' },
  ],
  vocabulary: [
    { id: 'voc-personalpronomen-ich', word: 'ich', partOfSpeech: 'pronoun', meaningAr: 'أنا', level: 'A1', category: 'Personalpronomen', example: { de: 'Ich lerne Deutsch.', ar: 'أنا أتعلّم الألمانية.' } },
    { id: 'voc-personalpronomen-du', word: 'du', partOfSpeech: 'pronoun', meaningAr: 'أنتَ/أنتِ (غير رسمي)', level: 'A1', category: 'Personalpronomen', example: { de: 'Wie heißt du?', ar: 'ما اسمك؟' } },
    { id: 'voc-personalpronomen-er', word: 'er', partOfSpeech: 'pronoun', meaningAr: 'هو', level: 'A1', category: 'Personalpronomen', example: { de: 'Er heißt Paul.', ar: 'اسمه باول.' } },
    { id: 'voc-personalpronomen-sie', word: 'sie', partOfSpeech: 'pronoun', meaningAr: 'هي / هم', level: 'A1', category: 'Personalpronomen', example: { de: 'Sie heißt Anna.', ar: 'اسمها آنا.' } },
    { id: 'voc-personalpronomen-wir', word: 'wir', partOfSpeech: 'pronoun', meaningAr: 'نحن', level: 'A1', category: 'Personalpronomen', example: { de: 'Wir lernen Deutsch.', ar: 'نحن نتعلّم الألمانية.' } },
    { id: 'voc-personalpronomen-ihr', word: 'ihr', partOfSpeech: 'pronoun', meaningAr: 'أنتم (جمع غير رسمي)', level: 'A1', category: 'Personalpronomen', example: { de: 'Wo wohnt ihr?', ar: 'أين تسكنون؟' } },
    { id: 'voc-personalpronomen-Sie', word: 'Sie', partOfSpeech: 'pronoun', meaningAr: 'حضرتك/حضرتكم (صيغة الاحترام)', level: 'A1', category: 'Personalpronomen', example: { de: 'Wie heißen Sie?', ar: 'ما اسمك؟ (بصيغة الاحترام)' } },
  ],
  grammarTopics: [
    {
      id: 'gr-a1-personalpronomen',
      slug: 'personalpronomen',
      level: 'A1',
      titleDe: 'Personalpronomen',
      titleAr: 'ضمائر الفاعل',
      conceptAr: 'ضمائر تحل محل الفاعل في الجملة، ولكل منها استخدام محدد حسب العدد ودرجة الرسمية.',
      ruleAr:
        'يوجد في الألمانية 9 صيغ لضمائر الفاعل. صيغة الاحترام "Sie" تُكتب دائماً بحرف كبير للتمييز بينها وبين "sie" (هي/هم).',
      tables: [
        {
          caption: 'ضمائر الفاعل في الألمانية',
          headers: ['الضمير', 'المعنى بالعربية'],
          rows: [
            { label: 'ich', values: ['أنا'] },
            { label: 'du', values: ['أنتَ/أنتِ (غير رسمي)'] },
            { label: 'er / sie / es', values: ['هو / هي / ضمير المحايد — حسب جنس الاسم، أشخاصاً كان أو شيئاً'] },
            { label: 'wir', values: ['نحن'] },
            { label: 'ihr', values: ['أنتم (جمع، غير رسمي)'] },
            { label: 'sie', values: ['هم/هن'] },
            { label: 'Sie', values: ['حضرتك/حضرتكم (رسمي، بحرف كبير دائماً)'] },
          ],
        },
      ],
      examples: [
        { de: 'Ich lerne Deutsch.', ar: 'أنا أتعلم الألمانية.' },
        { de: 'Sprechen Sie Englisch?', ar: 'هل تتحدث الإنجليزية؟ (رسمي)' },
      ],
      commonMistakes: [
        {
          wrong: 'sie (بحرف صغير) بمعنى صيغة الاحترام',
          correct: 'Sie (بحرف كبير دائماً)',
          explanationAr: 'صيغة المخاطب الرسمي "Sie" تُكتب دائماً بحرف كبير في بداية الكلمة، أينما وردت في الجملة.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ex-personalpronomen-1',
      type: 'multiple-choice',
      level: 'A1',
      promptAr: 'أي ضمير يُستخدم في المواقف الرسمية؟',
      questionDe: '',
      options: ['du', 'ihr', 'Sie', 'er'],
      correctIndex: 2,
      explanationAr: 'يُستخدم ضمير "Sie" (بحرف كبير) في المواقف الرسمية بغض النظر عن عدد المخاطَبين.',
    },
    {
      id: 'ex-personalpronomen-2',
      type: 'true-false',
      level: 'A1',
      promptAr: 'صح أم خطأ؟',
      statementDe: '„sie" (klein geschrieben) kann sowohl „sie" (Einzahl, feminin) als auch „sie" (Mehrzahl) bedeuten.',
      isTrue: true,
      explanationAr: 'صحيح، الضمير "sie" بحرف صغير له معنيان حسب السياق: هي (مفرد مؤنث) أو هم/هن (جمع).',
    },
    {
      id: 'ex-personalpronomen-3',
      type: 'matching',
      level: 'A1',
      promptAr: 'صل كل ضمير بمعناه',
      pairs: [
        { de: 'ich', ar: 'أنا' },
        { de: 'wir', ar: 'نحن' },
        { de: 'du', ar: 'أنتَ' },
        { de: 'ihr', ar: 'أنتم' },
      ],
      explanationAr: 'كل ضمير من ضمائر الفاعل له مقابل واحد محدد بالعربية.',
    },
    {
      id: 'ex-personalpronomen-4',
      type: 'translation',
      level: 'A1',
      direction: 'ar-to-de',
      promptAr: 'ترجم الجملة التالية إلى الألمانية',
      sourceText: 'نحن نتعلم الألمانية.',
      acceptedAnswers: ['Wir lernen Deutsch', 'Wir lernen Deutsch.'],
      explanationAr: '"نحن" = wir، والفعل lernen يُصرَّف مع wir بدون تغيير عن صيغة المصدر: "Wir lernen Deutsch."',
    },
  ],
  commonMistakes: [
    {
      wrong: 'sie sind Lehrer (بمعنى: حضرتك معلم)',
      correct: 'Sie sind Lehrer.',
      explanationAr: 'يجب كتابة "Sie" بحرف كبير دائماً عند استخدامها كصيغة مخاطب رسمي، حتى في وسط الجملة.',
    },
    {
      wrong: 'استخدام "du" مع شخص غريب في موقف رسمي',
      correct: 'استخدام "Sie" في المواقف الرسمية أو مع الغرباء',
      explanationAr: 'اختيار الضمير الخاطئ قد يبدو غير مهذَّب في الثقافة الألمانية؛ "du" تقتصر على العلاقات القريبة أو غير الرسمية.',
    },
  ],
}

export const module01Grundlagen = {
  id: 'a1-m01',
  slug: 'grundlagen',
  level: 'A1' as const,
  title: 'Grundlagen',
  titleAr: 'الأساسيات',
  order: 1,
  lessons: [
    lessonBegruessungen,
    lessonSichVorstellen,
    lessonAlphabet,
    lessonZahlen,
    lessonPersonalpronomen,
    lessonFragewoerter,
    lessonLaender,
    lessonImKurs,
    lessonZahlen100,
    lessonFormularNachricht,
  ],
}
