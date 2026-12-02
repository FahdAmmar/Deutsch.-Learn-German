import type { Dialogue } from '@/types'

export const conversationAufDerBank: Dialogue = {
  id: 'dialogue-a2-auf-der-bank',
  level: 'A2',
  moduleId: 'a2-m15',
  titleDe: 'Ein Konto eröffnen',
  titleAr: 'فتح حساب في البنك',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Bankangestellte', de: 'Guten Tag, wie kann ich Ihnen helfen?', ar: 'مرحبًا، كيف يمكنني مساعدتكم؟' },
    { speaker: 'b', name: 'Herr Ali', de: 'Guten Tag. Ich möchte ein Konto eröffnen.', ar: 'مرحبًا. أودّ فتح حساب.' },
    { speaker: 'a', name: 'Bankangestellte', de: 'Gern. Haben Sie Ihren Ausweis oder Reisepass dabei?', ar: 'بكل سرور. هل معكم بطاقة الهوية أو جواز السفر؟' },
    { speaker: 'b', name: 'Herr Ali', de: 'Ja, hier ist mein Reisepass. Brauche ich auch einen Nachweis über meine Adresse?', ar: 'نعم، هذا جواز سفري. هل أحتاج أيضًا إلى إثبات لعنواني؟' },
    { speaker: 'a', name: 'Bankangestellte', de: 'Ja, die Meldebescheinigung. Dann ist die Eröffnung ganz einfach.', ar: 'نعم، شهادة التسجيل. وبعدها يصبح فتح الحساب بسيطًا جدًا.' },
    { speaker: 'b', name: 'Herr Ali', de: 'Welches Konto empfehlen Sie mir? Ich möchte ein günstiges Konto ohne hohe Gebühren.', ar: 'أيّ حساب تنصحونني به؟ أريد حسابًا رخيصًا بلا رسوم مرتفعة.' },
    { speaker: 'a', name: 'Bankangestellte', de: 'Das Girokonto Basis kostet vier Euro im Monat. Der Preis des Kontos enthält eine Karte.', ar: 'الحساب الجاري الأساسي يكلّف أربعة يورو في الشهر. وسعر الحساب يشمل بطاقة.' },
    { speaker: 'b', name: 'Herr Ali', de: 'Das ist günstig. Wann bekomme ich meine Karte?', ar: 'هذا رخيص. متى سأحصل على بطاقتي؟' },
    { speaker: 'a', name: 'Bankangestellte', de: 'Die Karte kommt in etwa einer Woche mit der Post. Den PIN-Code bekommen Sie getrennt.', ar: 'تصلكم البطاقة بالبريد خلال أسبوع تقريبًا. والرقم السري يصلكم على حدة.' },
    { speaker: 'b', name: 'Herr Ali', de: 'Kann ich damit auch im Ausland Geld abheben?', ar: 'هل يمكنني بها سحب المال في الخارج أيضًا؟' },
    { speaker: 'a', name: 'Bankangestellte', de: 'Ja, aber manchmal kostet das eine Gebühr. Könnten Sie mir bitte sagen, wohin Sie fahren? Dann prüfe ich den Preis.', ar: 'نعم، لكن ذلك يكلّف رسومًا أحيانًا. هل يمكنكم أن تخبروني إلى أين تسافرون؟ عندها أتحقق من السعر.' },
    { speaker: 'b', name: 'Herr Ali', de: 'In die Türkei, zweimal im Jahr. Ich hätte gern eine Kreditkarte mit einem niedrigen Limit.', ar: 'إلى تركيا، مرتين في السنة. أودّ بطاقة ائتمان بحدّ منخفض.' },
    { speaker: 'a', name: 'Bankangestellte', de: 'Das ist möglich. Ich gebe Ihnen einen Antrag, den Sie in Ruhe ausfüllen können.', ar: 'هذا ممكن. سأعطيكم طلبًا يمكنكم ملؤه براحة.' },
    { speaker: 'b', name: 'Herr Ali', de: 'Wunderbar. Und wie überweise ich Geld?', ar: 'رائع. وكيف أحوّل المال؟' },
    { speaker: 'a', name: 'Bankangestellte', de: 'Das geht ganz einfach online oder mit einer Überweisung hier am Schalter.', ar: 'الأمر بسيط جدًا عبر الإنترنت أو بحوالة مصرفية هنا عند الشباك.' },
    { speaker: 'b', name: 'Herr Ali', de: 'Vielen Dank für Ihre Hilfe!', ar: 'شكرًا جزيلًا على مساعدتكم!' },
    { speaker: 'a', name: 'Bankangestellte', de: 'Gern geschehen. Einen schönen Tag noch!', ar: 'على الرحب والسعة. أتمنى لكم يومًا جميلًا!' },
  ],
}
