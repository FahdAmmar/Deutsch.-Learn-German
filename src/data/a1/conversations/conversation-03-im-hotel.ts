import type { Dialogue } from '@/types'

export const conversationImHotel: Dialogue = {
  id: 'dialogue-a1-im-hotel',
  level: 'A1',
  moduleId: 'a1-m04',
  titleDe: 'Im Hotel',
  titleAr: 'تسجيل الوصول في الفندق',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Rezeption', de: 'Guten Abend! Willkommen im Hotel Sonne. Wie kann ich Ihnen helfen?', ar: 'مساء الخير! أهلًا بكم في فندق الشمس. كيف يمكنني مساعدتكم؟' },
    { speaker: 'b', name: 'Frau Nour', de: 'Guten Abend. Ich habe ein Zimmer reserviert. Mein Name ist Nour.', ar: 'مساء الخير. لقد حجزتُ غرفة. اسمي نور.' },
    { speaker: 'a', name: 'Rezeption', de: 'Einen Moment, bitte. Ja, Frau Nour: ein Einzelzimmer für drei Nächte. Stimmt das?', ar: 'لحظة من فضلكم. نعم يا سيدة نور: غرفة فردية لثلاث ليالٍ. هل هذا صحيح؟' },
    { speaker: 'b', name: 'Frau Nour', de: 'Ja, das stimmt. Hat das Zimmer ein Bad und einen Balkon?', ar: 'نعم، هذا صحيح. هل في الغرفة حمّام وشرفة؟' },
    { speaker: 'a', name: 'Rezeption', de: 'Ja, das Zimmer hat ein Bad mit Dusche und einen kleinen Balkon. Es liegt im dritten Stock.', ar: 'نعم، في الغرفة حمّام مع دُش وشرفة صغيرة. وهي في الطابق الثالث.' },
    { speaker: 'b', name: 'Frau Nour', de: 'Gibt es hier einen Aufzug?', ar: 'هل يوجد هنا مصعد؟' },
    { speaker: 'a', name: 'Rezeption', de: 'Ja, der Aufzug ist links neben der Rezeption. Hier ist Ihr Schlüssel.', ar: 'نعم، المصعد على اليسار بجانب الاستقبال. وهذا مفتاحكم.' },
    { speaker: 'b', name: 'Frau Nour', de: 'Danke. Wann gibt es Frühstück?', ar: 'شكرًا. متى يُقدَّم الفطور؟' },
    { speaker: 'a', name: 'Rezeption', de: 'Das Frühstück gibt es von sieben bis zehn Uhr im Restaurant, neben dem Eingang.', ar: 'يُقدَّم الفطور من السابعة حتى العاشرة في المطعم، بجانب المدخل.' },
    { speaker: 'b', name: 'Frau Nour', de: 'Perfekt. Ich habe ein Auto. Gibt es einen Parkplatz?', ar: 'ممتاز. عندي سيارة. هل يوجد موقف سيارات؟' },
    { speaker: 'a', name: 'Rezeption', de: 'Ja, hinter dem Hotel. Ein Platz kostet zehn Euro pro Nacht.', ar: 'نعم، خلف الفندق. المكان الواحد يكلّف عشرة يورو في الليلة.' },
    { speaker: 'b', name: 'Frau Nour', de: 'Gut, ich nehme den Parkplatz. Bis wann muss ich das Zimmer verlassen?', ar: 'حسنًا، سآخذ الموقف. حتى متى يجب أن أغادر الغرفة؟' },
    { speaker: 'a', name: 'Rezeption', de: 'Bis elf Uhr am Vormittag. Ich wünsche Ihnen einen schönen Aufenthalt!', ar: 'حتى الحادية عشرة قبل الظهر. أتمنى لكم إقامة جميلة!' },
    { speaker: 'b', name: 'Frau Nour', de: 'Vielen Dank. Gute Nacht!', ar: 'شكرًا جزيلًا. تصبحون على خير!' },
  ],
}
