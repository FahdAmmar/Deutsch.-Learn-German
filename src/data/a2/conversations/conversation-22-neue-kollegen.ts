import type { Dialogue } from '@/types'

export const conversationNeueKollegen: Dialogue = {
  id: 'dialogue-a2-neue-kollegen',
  level: 'A2',
  moduleId: 'a2-m21',
  titleDe: 'Die neuen Kollegen',
  titleAr: 'الزملاء الجدد',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Frau Berg', de: 'Guten Morgen, Herr Ali. Kennen Sie schon den Kollegen aus der Buchhaltung?', ar: 'صباح الخير يا سيد علي. هل تعرفون زميل قسم المحاسبة؟' },
    { speaker: 'b', name: 'Herr Ali', de: 'Guten Morgen, Frau Berg. Nein, ich kenne den Kollegen noch nicht.', ar: 'صباح الخير يا سيدة بيرغ. لا، لا أعرف هذا الزميل بعد.' },
    { speaker: 'a', name: 'Frau Berg', de: 'Das ist Herr Weber, ein freundlicher und hilfsbereiter Mann. Er arbeitet seit drei Jahren in der Firma.', ar: 'هذا السيد فيبر، رجل ودود ومتعاون. يعمل في الشركة منذ ثلاث سنوات.' },
    { speaker: 'b', name: 'Herr Ali', de: 'Freut mich. Ich habe gehört, dass er auch für den Kundenservice zuständig ist.', ar: 'تشرّفتُ. سمعتُ أنه مسؤول أيضًا عن خدمة العملاء.' },
    { speaker: 'a', name: 'Frau Berg', de: 'Ja, und die Leiterin des Teams, Frau Roth, ist eine sehr erfahrene Chefin.', ar: 'نعم، ومديرة الفريق، السيدة روت، رئيسة ذات خبرة كبيرة.' },
    { speaker: 'b', name: 'Herr Ali', de: 'Das ist gut. Ich hätte gern einen Termin mit ihr, um die Aufgaben zu besprechen.', ar: 'هذا جيد. أودّ موعدًا معها لمناقشة المهام.' },
    { speaker: 'a', name: 'Frau Berg', de: 'Das organisiere ich gern. Haben Sie schon Ihren neuen Arbeitsplatz gesehen?', ar: 'سأنظّم ذلك بكل سرور. هل رأيتم مكان عملكم الجديد؟' },
    { speaker: 'b', name: 'Herr Ali', de: 'Ja, er ist hell und sauber, mit einem großen Fenster. Das gefällt mir.', ar: 'نعم، إنه مضيء ونظيف، وفيه نافذة كبيرة. هذا يعجبني.' },
    { speaker: 'a', name: 'Frau Berg', de: 'Sehr gut. Das Teamfrühstück findet am Freitag statt.', ar: 'جيد جدًا. فطور الفريق يكون يوم الجمعة.' },
    { speaker: 'b', name: 'Herr Ali', de: 'Wunderbar. Gibt es auch einen Plan für die ersten Wochen?', ar: 'رائع. هل يوجد أيضًا برنامج للأسابيع الأولى؟' },
    { speaker: 'a', name: 'Frau Berg', de: 'Ja, den Plan schicke ich Ihnen heute noch per E-Mail.', ar: 'نعم، سأرسل لكم البرنامج اليوم بالبريد الإلكتروني.' },
    { speaker: 'b', name: 'Herr Ali', de: 'Vielen Dank, Frau Berg.', ar: 'شكرًا جزيلًا يا سيدة بيرغ.' },
  ],
}
