import type { Dialogue } from '@/types'

export const conversationZahlenBitte: Dialogue = {
  id: 'dialogue-a1-zahlen-bitte',
  level: 'A1',
  moduleId: 'a1-m19',
  titleDe: 'Zahlen, bitte!',
  titleAr: 'الحساب من فضلك!',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Kellnerin', de: 'Hat es Ihnen geschmeckt? Sind Sie mit dem Essen zufrieden?', ar: 'هل أعجبكم الطعام؟ هل أنتم راضون عنه؟' },
    { speaker: 'b', name: 'Herr Braun', de: 'Ja, sehr gut, danke. Der Fisch ist ausgezeichnet. Wir möchten bitte zahlen.', ar: 'نعم، جيد جدًا، شكرًا. السمك ممتاز. نودّ أن ندفع من فضلكم.' },
    { speaker: 'a', name: 'Kellnerin', de: 'Gern. Zusammen oder getrennt? Sie können gern am Tisch zahlen.', ar: 'بكل سرور. معًا أم كلٌّ على حدة؟ يمكنكم الدفع على الطاولة.' },
    { speaker: 'b', name: 'Herr Braun', de: 'Zusammen, bitte. Wir haben den Fisch, die Suppe, zwei Getränke und einen Nachtisch.', ar: 'معًا من فضلكم. أخذنا السمك والشوربة ومشروبين وحلوى.' },
    { speaker: 'a', name: 'Kellnerin', de: 'Einen Moment, bitte. Der Fisch kostet sechzehn Euro, die Suppe fünf Euro. Die zwei Getränke kosten sieben Euro, und der Nachtisch kostet vier Euro.', ar: 'لحظة من فضلكم. السمك يكلّف ستة عشر يورو، والشوربة خمسة يورو. المشروبان يكلّفان سبعة يورو، والحلوى أربعة يورو.' },
    { speaker: 'b', name: 'Herr Braun', de: 'Wie viel macht das zusammen?', ar: 'كم المجموع؟' },
    { speaker: 'a', name: 'Kellnerin', de: 'Das macht zweiunddreißig Euro.', ar: 'المجموع اثنان وثلاثون يورو.' },
    { speaker: 'b', name: 'Herr Braun', de: 'Hier sind fünfunddreißig Euro. Das stimmt so.', ar: 'تفضّلوا خمسة وثلاثين يورو. الباقي لكم.' },
    { speaker: 'a', name: 'Kellnerin', de: 'Vielen Dank, das ist sehr freundlich! Möchten Sie eine Quittung?', ar: 'شكرًا جزيلًا، هذا لطف منكم! هل تريدون إيصالًا؟' },
    { speaker: 'b', name: 'Herr Braun', de: 'Ja, bitte. Ich brauche einen Beleg für die Firma.', ar: 'نعم من فضلكم. أحتاج إلى إيصال للشركة.' },
    { speaker: 'a', name: 'Kellnerin', de: 'Natürlich. Hier ist Ihr Beleg. Kommen Sie bald wieder!', ar: 'بالطبع. هذا إيصالكم. عودوا قريبًا!' },
    { speaker: 'b', name: 'Herr Braun', de: 'Gern. Auf Wiedersehen, und einen schönen Abend noch!', ar: 'بكل سرور. إلى اللقاء، وأمسية جميلة!' },
  ],
}
