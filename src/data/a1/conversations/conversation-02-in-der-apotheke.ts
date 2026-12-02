import type { Dialogue } from '@/types'

export const conversationInDerApotheke: Dialogue = {
  id: 'dialogue-a1-in-der-apotheke',
  level: 'A1',
  moduleId: 'a1-m05',
  titleDe: 'In der Apotheke',
  titleAr: 'في الصيدلية',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Apothekerin', de: 'Guten Tag! Wie kann ich Ihnen helfen?', ar: 'مرحبًا! كيف يمكنني مساعدتكم؟' },
    { speaker: 'b', name: 'Herr Hassan', de: 'Guten Tag. Ich habe Kopfschmerzen und Halsschmerzen.', ar: 'مرحبًا. عندي صداع وألم في الحلق.' },
    { speaker: 'a', name: 'Apothekerin', de: 'Haben Sie auch Fieber? Sind Sie schon zum Arzt gegangen?', ar: 'هل عندكم حرارة أيضًا؟ وهل ذهبتم إلى الطبيب؟' },
    { speaker: 'b', name: 'Herr Hassan', de: 'Nein, Fieber habe ich nicht. Aber mein Hals tut mir sehr weh.', ar: 'لا، ليست عندي حرارة. لكن حلقي يؤلمني كثيرًا.' },
    { speaker: 'a', name: 'Apothekerin', de: 'Seit wann haben Sie die Beschwerden?', ar: 'منذ متى تعانون من هذه الأعراض؟' },
    { speaker: 'b', name: 'Herr Hassan', de: 'Seit zwei Tagen. Ich schlafe auch schlecht.', ar: 'منذ يومين. وأنام بشكل سيئ أيضًا.' },
    { speaker: 'a', name: 'Apothekerin', de: 'Dann empfehle ich Ihnen diese Tabletten. Nehmen Sie dreimal am Tag eine Tablette.', ar: 'إذًا أنصحكم بهذه الأقراص. تناولوا قرصًا ثلاث مرات في اليوم.' },
    { speaker: 'b', name: 'Herr Hassan', de: 'Muss ich die Tabletten vor dem Essen nehmen?', ar: 'هل يجب أن أتناول الأقراص قبل الأكل؟' },
    { speaker: 'a', name: 'Apothekerin', de: 'Nein, nehmen Sie sie nach dem Essen, mit einem Glas Wasser.', ar: 'لا، تناولوها بعد الأكل مع كأس ماء.' },
    { speaker: 'b', name: 'Herr Hassan', de: 'Gut. Und was kann ich gegen den Husten tun?', ar: 'حسنًا. وماذا يمكنني أن أفعل ضد السعال؟' },
    { speaker: 'a', name: 'Apothekerin', de: 'Gegen den Husten empfehle ich Ihnen einen Tee mit Honig. Trinken Sie viel.', ar: 'ضد السعال أنصحكم بشاي مع العسل. اشربوا كثيرًا.' },
    { speaker: 'b', name: 'Herr Hassan', de: 'Danke. Was kostet das zusammen?', ar: 'شكرًا. كم يكلّف ذلك معًا؟' },
    { speaker: 'a', name: 'Apothekerin', de: 'Die Tabletten kosten acht Euro, und der Tee kostet vier Euro. Das macht zwölf Euro.', ar: 'تكلّف الأقراص ثمانية يورو، ويكلّف الشاي أربعة يورو. المجموع اثنا عشر يورو.' },
    { speaker: 'b', name: 'Herr Hassan', de: 'Bitte schön. Auf Wiedersehen!', ar: 'تفضّلي. إلى اللقاء!' },
    { speaker: 'a', name: 'Apothekerin', de: 'Gute Besserung, Herr Hassan!', ar: 'الشفاء العاجل يا سيد حسن!' },
  ],
}
