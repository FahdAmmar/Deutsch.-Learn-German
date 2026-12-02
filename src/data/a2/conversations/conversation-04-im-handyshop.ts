import type { Dialogue } from '@/types'

export const conversationImHandyshop: Dialogue = {
  id: 'dialogue-a2-im-handyshop',
  level: 'A2',
  moduleId: 'a2-m08',
  titleDe: 'Im Handyshop',
  titleAr: 'في محل الهواتف',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Verkäufer', de: 'Guten Tag! Kann ich Ihnen helfen?', ar: 'مرحبًا! هل يمكنني مساعدتكم؟' },
    { speaker: 'b', name: 'Frau Hamdi', de: 'Ja, mein Handy funktioniert nicht mehr. Der Bildschirm ist kaputt.', ar: 'نعم، هاتفي لم يعد يعمل. الشاشة مكسورة.' },
    { speaker: 'a', name: 'Verkäufer', de: 'Das sehe ich. Hat es einen Sturz gegeben?', ar: 'أرى ذلك. هل حدثت سقطة؟' },
    { speaker: 'b', name: 'Frau Hamdi', de: 'Ja, es ist mir vom Tisch gefallen. Das Handy, das ich seit zwei Jahren benutze, hatte noch nie ein Problem.', ar: 'نعم، سقط مني عن الطاولة. الهاتف الذي أستعمله منذ سنتين لم تكن فيه مشكلة قط.' },
    { speaker: 'a', name: 'Verkäufer', de: 'Ich kann den Bildschirm reparieren. Der Preis hängt vom Modell ab. Welches Modell haben Sie?', ar: 'يمكنني إصلاح الشاشة. السعر يعتمد على الطراز. أيّ طراز عندكم؟' },
    { speaker: 'b', name: 'Frau Hamdi', de: 'Es ist das Modell, das meine Schwester mir geschenkt hat.', ar: 'إنه الطراز الذي أهدتني إياه أختي.' },
    { speaker: 'a', name: 'Verkäufer', de: 'Dann kostet die Reparatur neunzig Euro. Die Reparatur, die wir heute beginnen, dauert zwei Stunden.', ar: 'إذًا يكلّف الإصلاح تسعين يورو. والإصلاح الذي نبدأ به اليوم يستغرق ساعتين.' },
    { speaker: 'b', name: 'Frau Hamdi', de: 'Könnten Sie mir bitte einen Kostenvoranschlag schreiben?', ar: 'هل يمكنكم أن تكتبوا لي من فضلكم عرض سعر؟' },
    { speaker: 'a', name: 'Verkäufer', de: 'Natürlich. Der Preis des Displays ist siebzig Euro, die Arbeit kostet zwanzig Euro.', ar: 'بالطبع. سعر الشاشة سبعون يورو، والعمل يكلّف عشرين يورو.' },
    { speaker: 'b', name: 'Frau Hamdi', de: 'Das ist in Ordnung. Ich möchte den neuen Bildschirm in Schwarz.', ar: 'هذا مناسب. أريد الشاشة الجديدة باللون الأسود.' },
    { speaker: 'a', name: 'Verkäufer', de: 'Gut. Sie können morgen am Nachmittag wiederkommen. Ich rufe Sie an, sobald das Handy fertig ist.', ar: 'حسنًا. يمكنكم العودة غدًا بعد الظهر. سأتصل بكم فور أن يصبح الهاتف جاهزًا.' },
    { speaker: 'b', name: 'Frau Hamdi', de: 'Wunderbar. Ich hätte gern auch eine Schutzhülle, die nicht zu teuer ist.', ar: 'رائع. وأودّ أيضًا غلاف حماية لا يكون غاليًا جدًا.' },
  ],
}
