import type { Dialogue } from '@/types'

export const conversationAmFlughafen: Dialogue = {
  id: 'dialogue-a2-am-flughafen',
  level: 'A2',
  moduleId: 'a2-m11',
  titleDe: 'Beim Check-in am Flughafen',
  titleAr: 'تسجيل الوصول في المطار',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Mitarbeiterin', de: 'Guten Morgen! Ihren Pass und Ihr Ticket, bitte.', ar: 'صباح الخير! جواز سفركم وتذكرتكم من فضلكم.' },
    { speaker: 'b', name: 'Herr Kamal', de: 'Bitte schön. Ich fliege nach Wien.', ar: 'تفضّلي. أنا مسافر إلى فيينا.' },
    { speaker: 'a', name: 'Mitarbeiterin', de: 'Danke. Haben Sie Gepäck aufzugeben?', ar: 'شكرًا. هل عندكم أمتعة لتسليمها؟' },
    { speaker: 'b', name: 'Herr Kamal', de: 'Ja, einen großen Koffer. Als ich das letzte Mal geflogen bin, war mein Koffer zu schwer.', ar: 'نعم، حقيبة كبيرة. في المرة الماضية التي سافرتُ فيها كانت حقيبتي ثقيلة جدًا.' },
    { speaker: 'a', name: 'Mitarbeiterin', de: 'Dann stellen Sie ihn bitte auf die Waage. Der Koffer wiegt dreiundzwanzig Kilo. Das ist erlaubt.', ar: 'إذًا ضعوها من فضلكم على الميزان. وزن الحقيبة ثلاثة وعشرون كيلوغرامًا. هذا مسموح.' },
    { speaker: 'b', name: 'Herr Kamal', de: 'Wunderbar. Darf ich das Handgepäck mit in die Kabine nehmen?', ar: 'رائع. هل يمكنني أخذ حقيبة اليد معي إلى المقصورة؟' },
    { speaker: 'a', name: 'Mitarbeiterin', de: 'Ja, aber nur einen Rucksack oder eine kleine Tasche, bis acht Kilo.', ar: 'نعم، لكن حقيبة ظهر أو حقيبة صغيرة فقط، حتى ثمانية كيلوغرامات.' },
    { speaker: 'b', name: 'Herr Kamal', de: 'Ich habe einen kleinen Rucksack. Könnten Sie mir bitte einen Fensterplatz geben?', ar: 'عندي حقيبة ظهر صغيرة. هل يمكنكم أن تعطوني مقعدًا بجانب النافذة؟' },
    { speaker: 'a', name: 'Mitarbeiterin', de: 'Ich schaue nach. Ja, Sitz zwölf A am Fenster ist frei. Hier ist Ihre Bordkarte. Das Boarding beginnt um halb zehn an Gate B sieben.', ar: 'سأتحقق. نعم، المقعد اثنا عشر A عند النافذة متاح. هذه بطاقة صعودكم. يبدأ الصعود في التاسعة والنصف عند البوابة B سبعة.' },
    { speaker: 'b', name: 'Herr Kamal', de: 'Wie lange dauert der Flug? Wenn ich mich richtig erinnere, dauert er etwa eine Stunde fünfzig.', ar: 'كم تستغرق الرحلة؟ إن كنتُ أتذكر جيدًا فهي ساعة وخمسون دقيقة تقريبًا.' },
    { speaker: 'a', name: 'Mitarbeiterin', de: 'Genau. Wegen des guten Wetters rechnen wir mit einer pünktlichen Landung.', ar: 'بالضبط. وبسبب الطقس الجيد نتوقع هبوطًا في موعده.' },
    { speaker: 'b', name: 'Herr Kamal', de: 'Sehr schön. Wenn der Flug pünktlich ankommt, erreiche ich meinen Anschlusszug.', ar: 'جميل جدًا. إن وصلت الرحلة في موعدها فسألحق بقطار الاتصال.' },
    { speaker: 'a', name: 'Mitarbeiterin', de: 'Dann wünsche ich Ihnen einen angenehmen Flug!', ar: 'إذًا أتمنى لكم رحلة طيران مريحة!' },
    { speaker: 'b', name: 'Herr Kamal', de: 'Vielen Dank. Auf Wiedersehen!', ar: 'شكرًا جزيلًا. إلى اللقاء!' },
  ],
}
