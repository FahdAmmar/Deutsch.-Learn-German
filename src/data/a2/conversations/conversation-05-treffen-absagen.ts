import type { Dialogue } from '@/types'

export const conversationTreffenAbsagen: Dialogue = {
  id: 'dialogue-a2-treffen-absagen',
  level: 'A2',
  moduleId: 'a2-m04',
  titleDe: 'Eine Verabredung absagen',
  titleAr: 'الاعتذار عن موعد',
  register: 'informal',
  lines: [
    { speaker: 'a', name: 'Mona', de: 'Hallo Jonas, ich habe leider schlechte Nachrichten.', ar: 'مرحبًا يوناس، عندي للأسف أخبار سيئة.' },
    { speaker: 'b', name: 'Jonas', de: 'Oje, was ist denn passiert?', ar: 'يا إلهي، ماذا حدث؟' },
    { speaker: 'a', name: 'Mona', de: 'Ich habe mich erkältet und fühle mich richtig schlecht. Ich kann heute Abend nicht zum Kino kommen.', ar: 'أصبتُ بنزلة برد وأشعر بسوء شديد. لا أستطيع المجيء إلى السينما هذا المساء.' },
    { speaker: 'b', name: 'Jonas', de: 'Schade! Aber ruh dich gut aus. Hast du schon einen Arzt angerufen?', ar: 'يا للأسف! لكن ارتاحي جيدًا. هل اتصلتِ بطبيب؟' },
    { speaker: 'a', name: 'Mona', de: 'Noch nicht, aber ich habe schon einen heißen Tee getrunken und Tabletten genommen.', ar: 'ليس بعد، لكنني شربتُ شايًا ساخنًا وتناولتُ أقراصًا.' },
    { speaker: 'b', name: 'Jonas', de: 'Gute Idee! Soll ich dir etwas vorbeibringen? Ich könnte nach der Arbeit bei dir vorbeikommen.', ar: 'فكرة جيدة! هل أحضر لك شيئًا؟ يمكنني المرور عليكِ بعد العمل.' },
    { speaker: 'a', name: 'Mona', de: 'Das wäre wirklich lieb, aber ich möchte dich nicht anstecken. Bleib lieber zu Hause.', ar: 'هذا لطيف حقًا، لكنني لا أريد أن أنقل إليك العدوى. من الأفضل أن تبقى في البيت.' },
    { speaker: 'b', name: 'Jonas', de: 'Du hast recht. Wir können uns nächste Woche treffen. Wie wäre es am Mittwoch?', ar: 'معكِ حق. يمكننا أن نلتقي الأسبوع القادم. ما رأيك يوم الأربعاء؟' },
    { speaker: 'a', name: 'Mona', de: 'Am Mittwoch geht es mir bestimmt wieder besser. Wegen des schlechten Wetters bleiben wir sowieso gern drinnen.', ar: 'يوم الأربعاء سأكون بالتأكيد أفضل. وبسبب الطقس السيئ نفضّل على أي حال البقاء في الداخل.' },
    { speaker: 'b', name: 'Jonas', de: 'Dann sehen wir uns am Mittwoch. Ich hole dich am Kino ab.', ar: 'إذًا نلتقي يوم الأربعاء. سأنتظرك عند السينما.' },
    { speaker: 'a', name: 'Mona', de: 'Perfekt! Und entschuldige dich bitte bei Lena, ich habe vergessen, ihr abzusagen.', ar: 'ممتاز! واعتذر من لينا من فضلك، فقد نسيتُ أن ألغي معها.' },
    { speaker: 'b', name: 'Jonas', de: 'Mach ich. Gute Besserung, Mona! Melde dich, wenn es dir schlecht geht.', ar: 'سأفعل. الشفاء العاجل يا منى! تواصلي معي إن ساءت حالتك.' },
  ],
}
