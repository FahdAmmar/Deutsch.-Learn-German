import type { Dialogue } from '@/types'

export const conversationNeueWohnung: Dialogue = {
  id: 'dialogue-a2-neue-wohnung',
  level: 'A2',
  moduleId: 'a2-m19',
  titleDe: 'Wie gefällt dir die Wohnung?',
  titleAr: 'كيف تعجبك الشقة؟',
  register: 'informal',
  lines: [
    { speaker: 'a', name: 'Sara', de: 'Wow, die Wohnung gefällt mir sehr! Seit wann wohnst du hier?', ar: 'رائع، الشقة تعجبني كثيرًا! منذ متى تسكن هنا؟' },
    { speaker: 'b', name: 'Jonas', de: 'Seit zwei Wochen. Das Sofa gehört meiner Schwester, aber es passt gut ins Wohnzimmer.', ar: 'منذ أسبوعين. الأريكة لأختي، لكنها تناسب غرفة الجلوس جيدًا.' },
    { speaker: 'a', name: 'Sara', de: 'Es passt wirklich gut zu dem hellen Teppich. Gehört der Teppich auch deiner Schwester?', ar: 'إنها تتناسب حقًا مع السجادة الفاتحة. هل السجادة أيضًا لأختك؟' },
    { speaker: 'b', name: 'Jonas', de: 'Nein, den Teppich habe ich selbst gekauft. Er hat nur dreißig Euro gekostet.', ar: 'لا، السجادة اشتريتُها بنفسي. كلّفت ثلاثين يورو فقط.' },
    { speaker: 'a', name: 'Sara', de: 'Und der Balkon? Hast du einen schönen Blick auf den Garten?', ar: 'وماذا عن الشرفة؟ هل عندك إطلالة جميلة على الحديقة؟' },
    { speaker: 'b', name: 'Jonas', de: 'Ja, am Morgen scheint die Sonne direkt in die Küche. Der Garten des Hauses gehört allen Mietern.', ar: 'نعم، في الصباح تشرق الشمس مباشرة في المطبخ. وحديقة البيت ملك لجميع المستأجرين.' },
    { speaker: 'a', name: 'Sara', de: 'Das gefällt mir. Hast du schon eine Einweihungsparty geplant?', ar: 'هذا يعجبني. هل خططتَ بعد لحفلة الانتقال؟' },
    { speaker: 'b', name: 'Jonas', de: 'Ja, ich würde gern am Samstag Freunde einladen. Es wäre schön, wenn du auch kommst.', ar: 'نعم، أودّ دعوة أصدقاء يوم السبت. وسيكون جميلًا لو جئتِ أنتِ أيضًا.' },
    { speaker: 'a', name: 'Sara', de: 'Natürlich komme ich! Ich kann einen Salat machen, der allen schmeckt.', ar: 'بالطبع سآتي! يمكنني أن أُعدّ سلطة تعجب الجميع.' },
    { speaker: 'b', name: 'Jonas', de: 'Super! Dann bringst du bitte noch einen Kuchen mit, der mir besonders gut schmeckt: Karottenkuchen.', ar: 'رائع! إذًا أحضري من فضلكِ أيضًا كعكة تعجبني خصوصًا: كعكة الجزر.' },
    { speaker: 'a', name: 'Sara', de: 'Abgemacht! Ich freue mich auf Samstag.', ar: 'اتفقنا! أتطلّع إلى يوم السبت.' },
    { speaker: 'b', name: 'Jonas', de: 'Ich mich auch!', ar: 'وأنا أيضًا!' },
  ],
}
