import type { Dialogue } from '@/types'

export const conversationTelefonnummer: Dialogue = {
  id: 'dialogue-a1-telefonnummer',
  level: 'A1',
  moduleId: 'a1-m01',
  titleDe: 'Meine Nummer ist …',
  titleAr: 'رقمي هو …',
  register: 'informal',
  lines: [
    { speaker: 'a', name: 'Sara', de: 'Hallo Jonas! Wie ist deine Handynummer?', ar: 'مرحبًا يوناس! ما رقم هاتفك المحمول؟' },
    { speaker: 'b', name: 'Jonas', de: 'Meine Nummer ist null eins fünf eins, zwei drei vier, fünf sechs sieben acht.', ar: 'رقمي هو صفر واحد خمسة واحد، اثنان ثلاثة أربعة، خمسة ستة سبعة ثمانية.' },
    { speaker: 'a', name: 'Sara', de: 'Moment, ich suche einen Stift. Kannst du die Nummer noch einmal sagen?', ar: 'لحظة، أبحث عن قلم. هل يمكنك أن تقول الرقم مرة أخرى؟' },
    { speaker: 'b', name: 'Jonas', de: 'Natürlich. Null eins fünf eins, zwei drei vier, fünf sechs sieben acht.', ar: 'بالطبع. صفر واحد خمسة واحد، اثنان ثلاثة أربعة، خمسة ستة سبعة ثمانية.' },
    { speaker: 'a', name: 'Sara', de: 'Danke! Und wie ist deine E-Mail-Adresse?', ar: 'شكرًا! وما عنوان بريدك الإلكتروني؟' },
    { speaker: 'b', name: 'Jonas', de: 'Jonas, Punkt, Weber, at, web, Punkt, de.', ar: 'يوناس، نقطة، فيبر، آت، ويب، نقطة، دي إي.' },
    { speaker: 'a', name: 'Sara', de: 'Wie schreibt man Weber? Mit einem W oder mit zwei V?', ar: 'كيف تُكتب كلمة Weber؟ بحرف W واحد أم بحرفَي V؟' },
    { speaker: 'b', name: 'Jonas', de: 'Mit einem W: W wie Wasser, E wie Esel, B wie Berlin, E wie Esel, R wie Rhein.', ar: 'بحرف W واحد: W مثل Wasser، وE مثل Esel، وB مثل Berlin، وE مثل Esel، وR مثل Rhein.' },
    { speaker: 'a', name: 'Sara', de: 'Danke. Wohnst du in der Stadt? Ich schicke dir morgen einen Brief mit der Einladung.', ar: 'شكرًا. هل تسكن في المدينة؟ سأرسل لك غدًا رسالة مع الدعوة.' },
    { speaker: 'b', name: 'Jonas', de: 'Ja, ich wohne in der Lindenstraße achtzehn, in Köln. Die Postleitzahl ist fünf null eins, sechs sieben.', ar: 'نعم، أسكن في شارع Lindenstraße ثمانية عشر في كولن. الرمز البريدي خمسة صفر واحد، ستة سبعة.' },
    { speaker: 'a', name: 'Sara', de: 'Lindenstraße achtzehn, fünf null eins, sechs sieben. Habe ich alles richtig geschrieben?', ar: 'Lindenstraße ثمانية عشر، خمسة صفر واحد، ستة سبعة. هل كتبتُ كل شيء بشكل صحيح؟' },
    { speaker: 'b', name: 'Jonas', de: 'Ja, alles richtig. Bis bald, Sara!', ar: 'نعم، كل شيء صحيح. إلى اللقاء قريبًا يا سارة!' },
  ],
}
