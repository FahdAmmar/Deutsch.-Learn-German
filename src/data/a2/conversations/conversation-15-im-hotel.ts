import type { Dialogue } from '@/types'

export const conversationImHotel: Dialogue = {
  id: 'dialogue-a2-im-hotel',
  level: 'A2',
  moduleId: 'a2-m15',
  titleDe: 'Ein Zimmer reservieren',
  titleAr: 'حجز غرفة في الفندق',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Rezeption', de: 'Hotel Sonne, guten Tag. Wie kann ich Ihnen helfen?', ar: 'فندق الشمس، مرحبًا. كيف يمكنني مساعدتكم؟' },
    { speaker: 'b', name: 'Frau Kaya', de: 'Guten Tag. Haben Sie noch ein Doppelzimmer frei? Ich würde gern im Mai reservieren.', ar: 'مرحبًا. هل عندكم غرفة مزدوجة شاغرة؟ أودّ الحجز في مايو.' },
    { speaker: 'a', name: 'Rezeption', de: 'Für welche Nächte?', ar: 'لأي ليالٍ؟' },
    { speaker: 'b', name: 'Frau Kaya', de: 'Vom zweiten bis zum fünften Mai, also drei Nächte.', ar: 'من الثاني إلى الخامس من مايو، أي ثلاث ليالٍ.' },
    { speaker: 'a', name: 'Rezeption', de: 'Einen Moment, bitte. Ja, wir haben ein ruhiges Zimmer im vierten Stock mit Blick auf den Park.', ar: 'لحظة من فضلكم. نعم، عندنا غرفة هادئة في الطابق الرابع تطلّ على الحديقة.' },
    { speaker: 'b', name: 'Frau Kaya', de: 'Das klingt gut. Was kostet es pro Nacht?', ar: 'هذا جيد. كم تكلّف في الليلة؟' },
    { speaker: 'a', name: 'Rezeption', de: 'Das Zimmer kostet neunzig Euro pro Nacht, mit Frühstück.', ar: 'تكلّف الغرفة تسعين يورو في الليلة، مع الفطور.' },
    { speaker: 'b', name: 'Frau Kaya', de: 'Gibt es am Hotel einen Parkplatz? Ich komme mit dem Auto.', ar: 'هل يوجد عند الفندق موقف سيارات؟ سآتي بالسيارة.' },
    { speaker: 'a', name: 'Rezeption', de: 'Ja, hinter dem Hotel. Ein Parkplatz kostet zehn Euro pro Tag. Möchten Sie auch einen Tisch im Restaurant reservieren?', ar: 'نعم، خلف الفندق. الموقف يكلّف عشرة يورو في اليوم. هل تودّون أيضًا حجز طاولة في المطعم؟' },
    { speaker: 'b', name: 'Frau Kaya', de: 'Gern, für den ersten Abend. Ich hätte gern einen Tisch für zwei Personen um neunzehn Uhr.', ar: 'بكل سرور، لأول مساء. أودّ طاولة لشخصين في السابعة مساءً.' },
    { speaker: 'a', name: 'Rezeption', de: 'Das mache ich. Auf welchen Namen darf ich reservieren?', ar: 'سأفعل ذلك. على أي اسم أحجز؟' },
    { speaker: 'b', name: 'Frau Kaya', de: 'Auf den Namen Kaya, K-A-Y-A.', ar: 'على اسم كايا، K-A-Y-A.' },
    { speaker: 'a', name: 'Rezeption', de: 'Danke, Frau Kaya. Die Adresse des Hotels und die Anreise schicke ich Ihnen per E-Mail.', ar: 'شكرًا يا سيدة كايا. سأرسل لكم عنوان الفندق وتفاصيل الوصول بالبريد الإلكتروني.' },
    { speaker: 'b', name: 'Frau Kaya', de: 'Vielen Dank. Wie lange ist die Rezeption am Abend besetzt?', ar: 'شكرًا جزيلًا. حتى متى يكون الاستقبال مفتوحًا في المساء؟' },
    { speaker: 'a', name: 'Rezeption', de: 'Rund um die Uhr. Wir freuen uns auf Ihren Besuch!', ar: 'على مدار الساعة. نتطلّع إلى زيارتكم!' },
  ],
}
