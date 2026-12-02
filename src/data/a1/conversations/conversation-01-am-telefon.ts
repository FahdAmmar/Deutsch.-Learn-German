import type { Dialogue } from '@/types'

export const conversationAmTelefon: Dialogue = {
  id: 'dialogue-a1-am-telefon',
  level: 'A1',
  moduleId: 'a1-m17',
  titleDe: 'Am Telefon',
  titleAr: 'مكالمة هاتفية لترتيب موعد',
  register: 'informal',
  lines: [
    { speaker: 'a', name: 'Sami', de: 'Hallo Lea, hier ist Sami. Hast du am Samstag Zeit?', ar: 'مرحبًا ليا، معكِ سامي. هل عندكِ وقت يوم السبت؟' },
    { speaker: 'b', name: 'Lea', de: 'Hallo Sami! Ja, am Samstag habe ich Zeit. Was machen wir?', ar: 'مرحبًا سامي! نعم، يوم السبت عندي وقت. ماذا سنفعل؟' },
    { speaker: 'a', name: 'Sami', de: 'Ich möchte gern einen Ausflug zum See machen. Kommst du mit?', ar: 'أودّ القيام برحلة قصيرة إلى البحيرة. هل تأتين معي؟' },
    { speaker: 'b', name: 'Lea', de: 'Gern! Fährst du mit dem Auto oder mit dem Zug?', ar: 'بكل سرور! هل ستذهب بالسيارة أم بالقطار؟' },
    { speaker: 'a', name: 'Sami', de: 'Ich nehme den Zug. Er fährt um neun Uhr vom Hauptbahnhof ab.', ar: 'سآخذ القطار. ينطلق في التاسعة من محطة القطار الرئيسية.' },
    { speaker: 'b', name: 'Lea', de: 'Gut. Um Viertel vor neun bin ich am Bahnhof, vor dem Eingang.', ar: 'جيد. في التاسعة إلا ربعًا أكون في المحطة، أمام المدخل.' },
    { speaker: 'a', name: 'Sami', de: 'Perfekt! Soll ich etwas zu essen mitbringen?', ar: 'ممتاز! هل أحضر شيئًا للأكل؟' },
    { speaker: 'b', name: 'Lea', de: 'Ja, bring bitte einen Salat und eine Flasche Wasser mit. Ich mache die Sandwiches.', ar: 'نعم، أحضري من فضلك سلطة وزجاجة ماء. أنا أُعدّ الساندويتشات.' },
    { speaker: 'a', name: 'Sami', de: 'Kein Problem. Ich nehme auch einen Ball mit. Spielst du gern Volleyball?', ar: 'لا مشكلة. سآخذ كرة أيضًا. هل تحبين لعب الكرة الطائرة؟' },
    { speaker: 'b', name: 'Lea', de: 'Ja, sehr gern! Am See spiele ich oft mit meinen Freunden.', ar: 'نعم، كثيرًا! أنا ألعب غالبًا عند البحيرة مع أصدقائي.' },
    { speaker: 'a', name: 'Sami', de: 'Super, dann sind wir eine große Gruppe. Bis Samstag!', ar: 'رائع، إذًا سنكون مجموعة كبيرة. إلى يوم السبت!' },
    { speaker: 'b', name: 'Lea', de: 'Bis Samstag, Sami! Und danke für die Einladung.', ar: 'إلى السبت يا سامي! وشكرًا على الدعوة.' },
    { speaker: 'a', name: 'Sami', de: 'Gern geschehen. Tschüss, Lea!', ar: 'على الرحب والسعة. إلى اللقاء يا ليا!' },
    { speaker: 'b', name: 'Lea', de: 'Tschüss!', ar: 'إلى اللقاء!' },
  ],
}
