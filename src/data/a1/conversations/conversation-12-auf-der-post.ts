import type { Dialogue } from '@/types'

export const conversationAufDerPost: Dialogue = {
  id: 'dialogue-a1-auf-der-post',
  level: 'A1',
  moduleId: 'a1-m21',
  titleDe: 'Auf der Post',
  titleAr: 'في مكتب البريد',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Herr Ali', de: 'Guten Tag. Ich möchte ein Paket nach Syrien schicken.', ar: 'مرحبًا. أودّ إرسال طرد إلى سوريا.' },
    { speaker: 'b', name: 'Angestellte', de: 'Guten Tag. Was ist in dem Paket, und wie schwer ist es?', ar: 'مرحبًا. ماذا في الطرد، وكم وزنه؟' },
    { speaker: 'a', name: 'Herr Ali', de: 'Im Paket sind Kleidung und Süßigkeiten. Es wiegt ungefähr drei Kilo. Es ist ein Geschenk für meinen Bruder.', ar: 'في الطرد ملابس وحلويات. وزنه ثلاثة كيلوغرامات تقريبًا. إنه هدية لأخي.' },
    { speaker: 'b', name: 'Angestellte', de: 'Dann wiegen wir es. Legen Sie das Paket bitte auf die Waage.', ar: 'إذًا نزنه. ضعوا الطرد من فضلكم على الميزان.' },
    { speaker: 'a', name: 'Herr Ali', de: 'Bitte schön.', ar: 'تفضّلوا.' },
    { speaker: 'b', name: 'Angestellte', de: 'Es wiegt drei Kilo und zweihundert Gramm. Möchten Sie das Paket als Standardpaket oder als Expresspaket schicken?', ar: 'وزنه ثلاثة كيلوغرامات ومئتا غرام. هل تريدون إرساله طردًا عاديًا أم سريعًا؟' },
    { speaker: 'a', name: 'Herr Ali', de: 'Was ist der Unterschied?', ar: 'ما الفرق؟' },
    { speaker: 'b', name: 'Angestellte', de: 'Das Standardpaket braucht zehn Tage. Das Expresspaket kommt in drei Tagen an.', ar: 'الطرد العادي يحتاج إلى عشرة أيام. والطرد السريع يصل في ثلاثة أيام.' },
    { speaker: 'a', name: 'Herr Ali', de: 'Und was kostet das?', ar: 'وكم يكلّف ذلك؟' },
    { speaker: 'b', name: 'Angestellte', de: 'Das Standardpaket kostet achtundzwanzig Euro, das Expresspaket fünfundvierzig Euro.', ar: 'الطرد العادي يكلّف ثمانية وعشرين يورو، والسريع خمسة وأربعين يورو.' },
    { speaker: 'a', name: 'Herr Ali', de: 'Dann nehme ich das Standardpaket. Brauche ich einen Zollzettel?', ar: 'إذًا آخذ الطرد العادي. هل أحتاج إلى بطاقة جمركية؟' },
    { speaker: 'b', name: 'Angestellte', de: 'Ja, bitte füllen Sie diesen Zettel aus. Schreiben Sie den Inhalt, den Wert und die Adresse.', ar: 'نعم، املؤوا هذه الورقة من فضلكم. اكتبوا المحتوى والقيمة والعنوان.' },
    { speaker: 'a', name: 'Herr Ali', de: 'Hier ist der Zettel. Ich möchte auch eine Briefmarke für einen Brief nach Deutschland kaufen.', ar: 'هذه الورقة. وأودّ أيضًا شراء طابع بريدي لرسالة إلى ألمانيا.' },
    { speaker: 'b', name: 'Angestellte', de: 'Natürlich. Ein Brief nach Deutschland kostet neunzig Cent. Das macht zusammen neunundzwanzig Euro neunzig.', ar: 'بالطبع. الرسالة إلى ألمانيا تكلّف تسعين سنتًا. المجموع تسعة وعشرون يورو وتسعون سنتًا.' },
    { speaker: 'a', name: 'Herr Ali', de: 'Hier sind dreißig Euro.', ar: 'تفضّلوا ثلاثين يورو.' },
    { speaker: 'b', name: 'Angestellte', de: 'Danke, hier ist Ihr Rückgeld und der Beleg. Auf Wiedersehen!', ar: 'شكرًا، هذا باقي الحساب والإيصال. إلى اللقاء!' },
  ],
}
