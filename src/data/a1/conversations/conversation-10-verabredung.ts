import type { Dialogue } from '@/types'

export const conversationVerabredung: Dialogue = {
  id: 'dialogue-a1-verabredung',
  level: 'A1',
  moduleId: 'a1-m06',
  titleDe: 'Wollen wir ins Kino gehen?',
  titleAr: 'هل نذهب إلى السينما؟',
  register: 'informal',
  lines: [
    { speaker: 'a', name: 'Anna', de: 'Hallo Omar! Was machst du am Samstag?', ar: 'مرحبًا عمر! ماذا ستفعل يوم السبت؟' },
    { speaker: 'b', name: 'Omar', de: 'Hallo Anna. Am Samstag muss ich am Vormittag lernen. Warum?', ar: 'مرحبًا آنا. يوم السبت يجب أن أدرس قبل الظهر. لماذا؟' },
    { speaker: 'a', name: 'Anna', de: 'Ich möchte am Abend ins Kino gehen. Möchtest du mitkommen?', ar: 'أودّ الذهاب إلى السينما في المساء. هل تودّ أن تأتي معي؟' },
    { speaker: 'b', name: 'Omar', de: 'Gern! Welchen Film willst du sehen?', ar: 'بكل سرور! أيّ فيلم تريدين مشاهدته؟' },
    { speaker: 'a', name: 'Anna', de: 'Ich will den neuen Film sehen. Er beginnt um zwanzig Uhr in der Innenstadt.', ar: 'أريد مشاهدة الفيلم الجديد. يبدأ في الثامنة مساءً في وسط المدينة.' },
    { speaker: 'b', name: 'Omar', de: 'Das passt gut. Wollen wir vorher einen Kaffee trinken? Ich kenne ein nettes Café neben dem Kino.', ar: 'هذا مناسب. هل نشرب قهوة قبل ذلك؟ أعرف مقهى لطيفًا بجانب السينما.' },
    { speaker: 'a', name: 'Anna', de: 'Gute Idee! Um wie viel Uhr kommst du?', ar: 'فكرة جيدة! في أي ساعة ستأتي؟' },
    { speaker: 'b', name: 'Omar', de: 'Ich kann um sechs Uhr am Café sein. Geht das für dich?', ar: 'أستطيع أن أكون عند المقهى في السادسة. هل يناسبك ذلك؟' },
    { speaker: 'a', name: 'Anna', de: 'Ja, das geht. Soll ich die Karten kaufen?', ar: 'نعم، يناسبني. هل أشتري التذاكر؟' },
    { speaker: 'b', name: 'Omar', de: 'Ja, bitte. Und ich bezahle den Kaffee. Dann haben wir einen schönen Abend.', ar: 'نعم من فضلك. وأنا أدفع ثمن القهوة. وهكذا تكون لدينا أمسية جميلة.' },
    { speaker: 'a', name: 'Anna', de: 'Abgemacht! Bis Samstag!', ar: 'اتفقنا! إلى السبت!' },
    { speaker: 'b', name: 'Omar', de: 'Bis Samstag, Anna! Tschüss!', ar: 'إلى السبت يا آنا! إلى اللقاء!' },
  ],
}
