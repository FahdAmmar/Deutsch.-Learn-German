import type { Dialogue } from '@/types'

export const conversationArzttermin: Dialogue = {
  id: 'dialogue-a2-arzttermin',
  level: 'A2',
  moduleId: 'a2-m12',
  titleDe: 'Einen Arzttermin vereinbaren',
  titleAr: 'حجز موعد عند الطبيب',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Praxis', de: 'Praxis Doktor Berger, guten Tag.', ar: 'عيادة الدكتور بيرغر، مرحبًا.' },
    { speaker: 'b', name: 'Frau Yilmaz', de: 'Guten Tag, hier ist Yilmaz. Ich möchte gern einen Termin vereinbaren.', ar: 'مرحبًا، معكِ يلمظ. أودّ حجز موعد.' },
    { speaker: 'a', name: 'Praxis', de: 'Worum geht es denn? Haben Sie Beschwerden?', ar: 'ما الأمر؟ هل عندكِ أعراض؟' },
    { speaker: 'b', name: 'Frau Yilmaz', de: 'Ja, ich habe seit drei Tagen starke Rückenschmerzen. Ich schlafe seit einer Woche schlecht.', ar: 'نعم، عندي منذ ثلاثة أيام آلام شديدة في الظهر. وأنام بشكل سيئ منذ أسبوع.' },
    { speaker: 'a', name: 'Praxis', de: 'Das klingt unangenehm. Könnten Sie heute um fünfzehn Uhr kommen?', ar: 'هذا يبدو مزعجًا. هل يمكنكِ المجيء اليوم في الثالثة عصرًا؟' },
    { speaker: 'b', name: 'Frau Yilmaz', de: 'Heute geht es leider nicht, ich arbeite bis siebzehn Uhr. Haben Sie einen Termin am Vormittag?', ar: 'اليوم لا يمكنني للأسف، فأنا أعمل حتى الخامسة. هل عندكم موعد قبل الظهر؟' },
    { speaker: 'a', name: 'Praxis', de: 'Morgen um neun Uhr zehn. Das ist der erste Termin des Tages.', ar: 'غدًا في التاسعة وعشر دقائق. إنه أول موعد في اليوم.' },
    { speaker: 'b', name: 'Frau Yilmaz', de: 'Das passt gut. Muss ich etwas mitbringen?', ar: 'هذا مناسب. هل يجب أن أحضر شيئًا؟' },
    { speaker: 'a', name: 'Praxis', de: 'Bitte bringen Sie Ihre Versichertenkarte und, wenn Sie haben, einen alten Befund mit.', ar: 'أحضري من فضلكِ بطاقة التأمين، وإن وُجد، تقريرًا طبيًا قديمًا.' },
    { speaker: 'b', name: 'Frau Yilmaz', de: 'Ich habe einen Befund vom Orthopäden. Er ist seit zwei Monaten alt.', ar: 'عندي تقرير من طبيب العظام. عمره شهران.' },
    { speaker: 'a', name: 'Praxis', de: 'Sehr gut. Dann bis morgen, Frau Yilmaz. Ich würde Ihnen empfehlen, bis dahin nicht schwer zu heben.', ar: 'جيد جدًا. إذًا إلى الغد يا سيدة يلمظ. أنصحكِ بألّا ترفعي أشياء ثقيلة حتى ذلك الحين.' },
    { speaker: 'b', name: 'Frau Yilmaz', de: 'Danke für den Rat. Ich hätte gern einen Hinweis, welche Übungen helfen.', ar: 'شكرًا على النصيحة. أودّ إرشادًا عن التمارين التي تفيد.' },
    { speaker: 'a', name: 'Praxis', de: 'Das besprechen wir morgen in Ruhe. Gute Besserung!', ar: 'نتحدث عن ذلك غدًا بهدوء. الشفاء العاجل!' },
  ],
}
