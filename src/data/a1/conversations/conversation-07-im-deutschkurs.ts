import type { Dialogue } from '@/types'

export const conversationImDeutschkurs: Dialogue = {
  id: 'dialogue-a1-im-deutschkurs',
  level: 'A1',
  moduleId: 'a1-m01',
  titleDe: 'Wie bitte?',
  titleAr: 'عفواً؟ في حصة الألمانية',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Frau Klein', de: 'Guten Morgen, Layla! Wie geht es Ihnen?', ar: 'صباح الخير يا ليلى! كيف حالكِ؟' },
    { speaker: 'b', name: 'Layla', de: 'Guten Morgen, Frau Klein. Gut, danke. Und Ihnen?', ar: 'صباح الخير يا سيدة كلاين. بخير، شكرًا. وأنتِ؟' },
    { speaker: 'a', name: 'Frau Klein', de: 'Auch gut, danke. Bitte öffnen Sie das Buch auf Seite zwölf. Dort steht ein Dialog.', ar: 'بخير أيضًا، شكرًا. افتحي الكتاب من فضلكِ على الصفحة اثنتي عشرة. فيها حوار.' },
    { speaker: 'b', name: 'Layla', de: 'Wie bitte? Ich habe das nicht verstanden.', ar: 'عفوًا؟ لم أفهم ذلك.' },
    { speaker: 'a', name: 'Frau Klein', de: 'Kein Problem. Öffnen Sie bitte das Buch auf Seite zwölf. Zwölf, eins-zwei.', ar: 'لا مشكلة. افتحي الكتاب من فضلكِ على الصفحة اثنتي عشرة. اثنتا عشرة: واحد واثنان.' },
    { speaker: 'b', name: 'Layla', de: 'Danke, jetzt verstehe ich. Soll ich den Dialog laut lesen?', ar: 'شكرًا، الآن فهمتُ. هل أقرأ الحوار بصوت عالٍ؟' },
    { speaker: 'a', name: 'Frau Klein', de: 'Ja, bitte. Lesen Sie den Dialog zusammen mit Ihrem Nachbarn.', ar: 'نعم من فضلكِ. اقرئي الحوار مع جارك في المقعد.' },
    { speaker: 'b', name: 'Layla', de: 'Mein Nachbar ist heute nicht da. Ich habe keinen Partner.', ar: 'جاري غائب اليوم. ليس عندي شريك.' },
    { speaker: 'a', name: 'Frau Klein', de: 'Dann arbeiten Sie mit mir. Kommen Sie bitte zu mir an den Tisch.', ar: 'إذًا اعملي معي. تعالي من فضلكِ إلى الطاولة عندي.' },
    { speaker: 'b', name: 'Layla', de: 'Gern. Ich lese den Text, und Sie korrigieren ihn.', ar: 'بكل سرور. أقرأ النص وأنتِ تصحّحينه.' },
    { speaker: 'a', name: 'Frau Klein', de: 'Sehr gut. Sie sprechen schon gut Deutsch. Üben Sie jeden Tag zu Hause!', ar: 'جيد جدًا. أنتِ تتكلمين الألمانية جيدًا بالفعل. تمرّني كل يوم في البيت!' },
    { speaker: 'b', name: 'Layla', de: 'Danke, Frau Klein. Ich übe jeden Abend nach der Arbeit.', ar: 'شكرًا يا سيدة كلاين. أتمرّن كل مساء بعد العمل.' },
    { speaker: 'a', name: 'Frau Klein', de: 'Wunderbar. Bis morgen im Kurs!', ar: 'رائع. إلى الغد في الدورة!' },
  ],
}
