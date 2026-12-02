import type { Dialogue } from '@/types'

export const conversationImSupermarkt: Dialogue = {
  id: 'dialogue-a1-im-supermarkt',
  level: 'A1',
  moduleId: 'a1-m14',
  titleDe: 'Was darf es sein?',
  titleAr: 'ماذا تريد؟ عند البائعة',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Frau Berg', de: 'Guten Tag! Was darf es sein?', ar: 'مرحبًا! ماذا تريدون؟' },
    { speaker: 'b', name: 'Herr Haddad', de: 'Guten Tag. Ich möchte ein Kilo Äpfel, bitte.', ar: 'مرحبًا. أودّ كيلوغرامًا من التفاح من فضلكم.' },
    { speaker: 'a', name: 'Frau Berg', de: 'Gern. Die Äpfel sind ganz frisch. Möchten Sie auch einen Salat?', ar: 'بكل سرور. التفاح طازج جدًا. هل تريدون سلطة أيضًا؟' },
    { speaker: 'b', name: 'Herr Haddad', de: 'Ja, bitte. Was kostet der Salat?', ar: 'نعم من فضلكم. كم تكلّف السلطة؟' },
    { speaker: 'a', name: 'Frau Berg', de: 'Ein Salat kostet einen Euro neunzig. Die Äpfel kosten zwei Euro das Kilo.', ar: 'السلطة الواحدة تكلّف يورو وتسعين سنتًا. والتفاح يورو بسعر اثنين للكيلو.' },
    { speaker: 'b', name: 'Herr Haddad', de: 'Dann nehme ich zwei Salate. Haben Sie auch Tomaten und Gurken?', ar: 'إذًا آخذ سلطتين. هل عندكم طماطم وخيار أيضًا؟' },
    { speaker: 'a', name: 'Frau Berg', de: 'Ja, dort in der Kiste. Die Tomaten sind heute im Angebot: Ein Kilo kostet drei Euro.', ar: 'نعم، هناك في الصندوق. الطماطم اليوم في العرض: الكيلو بثلاثة يورو.' },
    { speaker: 'b', name: 'Herr Haddad', de: 'Gut, ich nehme ein Kilo Tomaten und eine Gurke. Brauche ich auch eine Tüte?', ar: 'حسنًا، آخذ كيلو طماطم وخيارة. هل أحتاج إلى كيس أيضًا؟' },
    { speaker: 'a', name: 'Frau Berg', de: 'Ja, hier ist eine Tüte. Möchten Sie noch etwas? Wir haben frisches Brot aus dem Ofen.', ar: 'نعم، هذا كيس. هل تريدون شيئًا آخر؟ عندنا خبز طازج من الفرن.' },
    { speaker: 'b', name: 'Herr Haddad', de: 'Oh, gern. Ich nehme einen Laib Brot, bitte.', ar: 'آه، بكل سرور. آخذ رغيف خبز من فضلكم.' },
    { speaker: 'a', name: 'Frau Berg', de: 'Das macht zusammen vierzehn Euro vierzig.', ar: 'المجموع أربعة عشر يورو وأربعون سنتًا.' },
    { speaker: 'b', name: 'Herr Haddad', de: 'Hier sind fünfzehn Euro.', ar: 'تفضّلي خمسة عشر يورو.' },
    { speaker: 'a', name: 'Frau Berg', de: 'Danke! Und hier sind sechzig Cent zurück. Schönen Tag noch!', ar: 'شكرًا! وهذه ستون سنتًا باقي الحساب. يومًا جميلًا!' },
    { speaker: 'b', name: 'Herr Haddad', de: 'Danke, Ihnen auch. Auf Wiedersehen!', ar: 'شكرًا، وأنتِ أيضًا. إلى اللقاء!' },
  ],
}
