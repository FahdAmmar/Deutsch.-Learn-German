import type { Dialogue } from '@/types'

export const conversationBeimBuergeramt: Dialogue = {
  id: 'dialogue-a2-beim-buergeramt',
  level: 'A2',
  moduleId: 'a2-m13',
  titleDe: 'Beim Bürgeramt',
  titleAr: 'في مكتب شؤون المواطنين: تسجيل السكن',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Sachbearbeiterin', de: 'Guten Morgen! Wie kann ich Ihnen helfen?', ar: 'صباح الخير! كيف يمكنني مساعدتكم؟' },
    { speaker: 'b', name: 'Herr Amin', de: 'Guten Morgen. Ich bin vor drei Tagen umgezogen und möchte mich anmelden.', ar: 'صباح الخير. انتقلتُ قبل ثلاثة أيام وأودّ تسجيل إقامتي.' },
    { speaker: 'a', name: 'Sachbearbeiterin', de: 'Dafür brauche ich Ihren Mietvertrag oder die Bestätigung des Vermieters.', ar: 'لهذا أحتاج إلى عقد إيجاركم أو تأكيد المؤجّر.' },
    { speaker: 'b', name: 'Herr Amin', de: 'Ich habe beides dabei. Hier ist der Vertrag, und hier ist die Bestätigung.', ar: 'معي كلاهما. هذا هو العقد، وهذا هو التأكيد.' },
    { speaker: 'a', name: 'Sachbearbeiterin', de: 'Danke. Füllen Sie bitte dieses Formular aus. Wie lange haben Sie die Wohnung gesucht?', ar: 'شكرًا. املؤوا هذه الاستمارة من فضلكم. كم من الوقت بحثتم عن الشقة؟' },
    { speaker: 'b', name: 'Herr Amin', de: 'Ungefähr vier Monate. Ich würde gern in einer ruhigeren Gegend wohnen, aber diese Wohnung hat einen großen Balkon und einen günstigen Preis.', ar: 'نحو أربعة أشهر. كنتُ أودّ السكن في منطقة أهدأ، لكن هذه الشقة فيها شرفة كبيرة وسعرها مناسب.' },
    { speaker: 'a', name: 'Sachbearbeiterin', de: 'Dann sind Sie sicher zufrieden. Würden Sie auch Ihr Auto anmelden?', ar: 'إذًا أنتم راضون بالتأكيد. هل ستسجّلون سيارتكم أيضًا؟' },
    { speaker: 'b', name: 'Herr Amin', de: 'Nein, ich habe kein Auto. Ich fahre mit dem Fahrrad zur Arbeit.', ar: 'لا، ليست عندي سيارة. أذهب بالدراجة إلى العمل.' },
    { speaker: 'a', name: 'Sachbearbeiterin', de: 'Gut. Haben Sie schon einen Termin für den Ausweis? Der Personalausweis des alten Wohnorts muss geändert werden.', ar: 'حسنًا. هل عندكم موعد للهوية؟ يجب تعديل بطاقة الهوية الخاصة بمكان السكن القديم.' },
    { speaker: 'b', name: 'Herr Amin', de: 'Nein. Ich würde den Ausweis gern gleich ändern lassen.', ar: 'لا. أودّ تعديل الهوية فورًا.' },
    { speaker: 'a', name: 'Sachbearbeiterin', de: 'Das dauert etwa zwanzig Minuten. Bitte warten Sie im Flur vor Zimmer vier.', ar: 'يستغرق ذلك نحو عشرين دقيقة. انتظروا من فضلكم في الممرّ أمام الغرفة أربعة.' },
    { speaker: 'b', name: 'Herr Amin', de: 'Vielen Dank. Wäre es möglich, einen Meldebescheid zu bekommen?', ar: 'شكرًا جزيلًا. هل يمكنني الحصول على شهادة تسجيل؟' },
    { speaker: 'a', name: 'Sachbearbeiterin', de: 'Selbstverständlich. Sie bekommen ihn zusammen mit dem Ausweis.', ar: 'بالتأكيد. ستحصلون عليها مع الهوية.' },
  ],
}
