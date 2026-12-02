import type { Dialogue } from '@/types'

export const conversationAmInformationsschalter: Dialogue = {
  id: 'dialogue-a2-am-informationsschalter',
  level: 'A2',
  moduleId: 'a2-m09',
  titleDe: 'Am Informationsschalter',
  titleAr: 'عند شباك المعلومات في المحطة',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Mitarbeiter', de: 'Guten Tag! Wie kann ich Ihnen helfen?', ar: 'مرحبًا! كيف يمكنني مساعدتكم؟' },
    { speaker: 'b', name: 'Frau Abdi', de: 'Guten Tag. Können Sie mir sagen, wann der nächste Zug nach München fährt?', ar: 'مرحبًا. هل يمكنكم أن تخبروني متى يغادر القطار التالي إلى ميونخ؟' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Einen Moment. Der nächste Zug fährt um vierzehn Uhr zehn von Gleis sieben ab.', ar: 'لحظة. القطار التالي يغادر في الثانية وعشر دقائق ظهرًا من الرصيف سبعة.' },
    { speaker: 'b', name: 'Frau Abdi', de: 'Wissen Sie auch, ob dieser Zug in Augsburg hält?', ar: 'وهل تعرفون أيضًا إن كان هذا القطار يتوقف في أوغسبورغ؟' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Ja, er hält in Augsburg und in Nürnberg. Die Fahrt dauert etwa vier Stunden.', ar: 'نعم، يتوقف في أوغسبورغ وفي نورنبرغ. وتستغرق الرحلة أربع ساعات تقريبًا.' },
    { speaker: 'b', name: 'Frau Abdi', de: 'Könnten Sie mir bitte auch sagen, wo ich eine Fahrkarte kaufen kann?', ar: 'هل يمكنكم أن تخبروني أيضًا أين يمكنني شراء تذكرة؟' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Am Schalter drei oder am Automaten neben dem Eingang.', ar: 'عند الشباك ثلاثة أو عند الجهاز بجانب المدخل.' },
    { speaker: 'b', name: 'Frau Abdi', de: 'Ich möchte wissen, wie viel die Fahrkarte kostet. Und ob es einen Sparpreis gibt.', ar: 'أريد أن أعرف كم تكلّف التذكرة. وهل يوجد سعر مخفّض.' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Mit dem Sparpreis kostet die Fahrt neunundvierzig Euro. Ohne den Sparpreis zahlen Sie einundachtzig Euro.', ar: 'بالسعر المخفّض تكلّف الرحلة تسعة وأربعين يورو. وبدونه تدفعون واحدًا وثمانين يورو.' },
    { speaker: 'b', name: 'Frau Abdi', de: 'Das ist günstig. Ich möchte auch wissen, ob ich den Zug später wechseln darf.', ar: 'هذا رخيص. وأريد أن أعرف أيضًا إن كان يمكنني تغيير القطار لاحقًا.' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Der Sparpreis gilt nur für den gebuchten Zug. Wegen des günstigen Preises ist ein Umtausch nicht möglich.', ar: 'السعر المخفّض صالح للقطار المحجوز فقط. وبسبب السعر المنخفض لا يمكن الاستبدال.' },
    { speaker: 'b', name: 'Frau Abdi', de: 'Ich verstehe. Dann nehme ich die Fahrkarte mit Sparpreis.', ar: 'أفهم. إذًا آخذ التذكرة بالسعر المخفّض.' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Bitte schön. Hier sind Ihre Fahrkarte und der Platzzettel. Eine gute Reise!', ar: 'تفضّلوا. هذه تذكرتكم وبطاقة المقعد. رحلة سعيدة!' },
  ],
}
