import type { Dialogue } from '@/types'

export const conversationEinGeschenk: Dialogue = {
  id: 'dialogue-a2-ein-geschenk',
  level: 'A2',
  moduleId: 'a2-m05',
  titleDe: 'Ein Geschenk für die Mutter',
  titleAr: 'هدية لأمي',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Verkäuferin', de: 'Guten Tag! Kann ich Ihnen helfen?', ar: 'مرحبًا! هل يمكنني مساعدتكم؟' },
    { speaker: 'b', name: 'Herr Said', de: 'Ja, ich suche ein Geschenk für meine Mutter. Sie hat bald Geburtstag.', ar: 'نعم، أبحث عن هدية لأمي. عيد ميلادها قريب.' },
    { speaker: 'a', name: 'Verkäuferin', de: 'Wie schön! Wie alt wird Ihre Mutter?', ar: 'جميل! كم سيكون عمر والدتكم؟' },
    { speaker: 'b', name: 'Herr Said', de: 'Sie wird sechzig. Ich hätte gern etwas Besonderes, aber nichts Teures.', ar: 'ستبلغ الستين. أودّ شيئًا مميزًا، لكن ليس غاليًا.' },
    { speaker: 'a', name: 'Verkäuferin', de: 'Dann zeige ich Ihnen einen warmen Schal aus Wolle oder eine kleine Vase aus Glas.', ar: 'إذًا أُريكم وشاحًا دافئًا من الصوف أو مزهرية صغيرة من الزجاج.' },
    { speaker: 'b', name: 'Herr Said', de: 'Der Schal ist schön. Welche Farben gibt es?', ar: 'الوشاح جميل. أي ألوان متوفرة؟' },
    { speaker: 'a', name: 'Verkäuferin', de: 'Wir haben ihn in einem hellen Blau, in einem dunklen Rot und in Grau.', ar: 'عندنا منه بلون أزرق فاتح، وأحمر داكن، ورمادي.' },
    { speaker: 'b', name: 'Herr Said', de: 'Meine Mutter liebt dunkles Rot, besonders die Farbe des Weines.', ar: 'أمي تحب الأحمر الداكن، خصوصًا لون النبيذ.' },
    { speaker: 'a', name: 'Verkäuferin', de: 'Dann passt dieser Schal perfekt. Er kostet neunundzwanzig Euro. Wenn Sie möchten, packe ich ihn als Geschenk ein.', ar: 'إذًا هذا الوشاح مناسب تمامًا. يكلّف تسعة وعشرين يورو. وإن شئتم أغلّفه كهدية.' },
    { speaker: 'b', name: 'Herr Said', de: 'Ja, gern. Haben Sie auch eine passende Karte dazu?', ar: 'نعم بكل سرور. هل عندكم بطاقة مناسبة معه أيضًا؟' },
    { speaker: 'a', name: 'Verkäuferin', de: 'Natürlich. Dort hinten liegen die schönen Karten. Den Text können Sie mit einem Stift selbst schreiben.', ar: 'بالطبع. هناك في الخلف توجد البطاقات الجميلة. ويمكنكم كتابة النص بأنفسكم بقلم.' },
    { speaker: 'b', name: 'Herr Said', de: 'Wunderbar. Dann nehme ich den dunklen Schal und diese Karte.', ar: 'رائع. إذًا آخذ الوشاح الداكن وهذه البطاقة.' },
    { speaker: 'a', name: 'Verkäuferin', de: 'Sehr gern. Das macht dreißig Euro fünfzig zusammen. Ihre Mutter wird sich bestimmt freuen!', ar: 'بكل سرور. المجموع ثلاثون يورو وخمسون سنتًا. ستفرح والدتكم بالتأكيد!' },
  ],
}
