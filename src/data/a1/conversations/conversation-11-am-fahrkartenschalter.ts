import type { Dialogue } from '@/types'

export const conversationAmFahrkartenschalter: Dialogue = {
  id: 'dialogue-a1-am-fahrkartenschalter',
  level: 'A1',
  moduleId: 'a1-m21',
  titleDe: 'Am Fahrkartenschalter',
  titleAr: 'عند شباك التذاكر',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Layla', de: 'Guten Tag. Eine Fahrkarte nach Köln, bitte.', ar: 'مرحبًا. تذكرة إلى كولن من فضلكم.' },
    { speaker: 'b', name: 'Angestellter', de: 'Guten Tag. Einfach oder hin und zurück?', ar: 'مرحبًا. ذهاب فقط أم ذهاب وإياب؟' },
    { speaker: 'a', name: 'Layla', de: 'Hin und zurück, bitte. Ich fahre am Freitag und komme am Sonntag zurück.', ar: 'ذهاب وإياب من فضلكم. أسافر يوم الجمعة وأعود يوم الأحد.' },
    { speaker: 'b', name: 'Angestellter', de: 'Gut. Möchten Sie den Zug um acht Uhr oder um zehn Uhr nehmen?', ar: 'حسنًا. هل تفضّلون القطار في الثامنة أم في العاشرة؟' },
    { speaker: 'a', name: 'Layla', de: 'Ich nehme den Zug um acht Uhr. Wie lange dauert die Fahrt?', ar: 'سآخذ قطار الثامنة. كم تستغرق الرحلة؟' },
    { speaker: 'b', name: 'Angestellter', de: 'Die Fahrt dauert zwei Stunden. Der Zug fährt von Gleis fünf ab.', ar: 'تستغرق الرحلة ساعتين. ينطلق القطار من الرصيف خمسة.' },
    { speaker: 'a', name: 'Layla', de: 'Und wie viel kostet die Fahrkarte?', ar: 'وكم تكلّف التذكرة؟' },
    { speaker: 'b', name: 'Angestellter', de: 'Hin und zurück kostet sie zweiunddreißig Euro. Haben Sie eine Bahncard?', ar: 'ذهابًا وإيابًا تكلّف اثنين وثلاثين يورو. هل عندكم بطاقة قطار؟' },
    { speaker: 'a', name: 'Layla', de: 'Nein, ich habe keine Bahncard. Gibt es einen Rabatt für Studenten?', ar: 'لا، ليست عندي بطاقة قطار. هل يوجد خصم للطلاب؟' },
    { speaker: 'b', name: 'Angestellter', de: 'Ja, mit einem Studentenausweis zahlen Sie nur vierundzwanzig Euro.', ar: 'نعم، ببطاقة طالب تدفعون أربعة وعشرين يورو فقط.' },
    { speaker: 'a', name: 'Layla', de: 'Ich habe meinen Ausweis dabei. Hier bitte.', ar: 'معي بطاقتي. تفضّلوا.' },
    { speaker: 'b', name: 'Angestellter', de: 'Danke. Das macht vierundzwanzig Euro. Zahlen Sie bar oder mit Karte?', ar: 'شكرًا. المجموع أربعة وعشرون يورو. هل تدفعون نقدًا أم بالبطاقة؟' },
    { speaker: 'a', name: 'Layla', de: 'Mit Karte, bitte.', ar: 'بالبطاقة من فضلكم.' },
    { speaker: 'b', name: 'Angestellter', de: 'Bitte schön. Hier ist Ihre Fahrkarte. Gute Reise!', ar: 'تفضّلوا. هذه تذكرتكم. رحلة سعيدة!' },
  ],
}
