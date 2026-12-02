import type { Dialogue } from '@/types'

export const conversationAnmeldungDeutschkurs: Dialogue = {
  id: 'dialogue-a1-anmeldung-deutschkurs',
  level: 'A1',
  moduleId: 'a1-m01',
  titleDe: 'Anmeldung zum Deutschkurs',
  titleAr: 'التسجيل في دورة اللغة الألمانية',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Sekretariat', de: 'Guten Morgen! Was kann ich für Sie tun?', ar: 'صباح الخير! ماذا يمكنني أن أفعل من أجلكم؟' },
    { speaker: 'b', name: 'Herr Mansour', de: 'Guten Morgen. Ich suche einen Deutschkurs für Anfänger.', ar: 'صباح الخير. أبحث عن دورة ألمانية للمبتدئين.' },
    { speaker: 'a', name: 'Sekretariat', de: 'Gern. Wir haben einen Kurs am Vormittag und einen Kurs am Abend. Welchen Kurs möchten Sie?', ar: 'بكل سرور. عندنا دورة قبل الظهر ودورة في المساء. أيّ دورة تريدون؟' },
    { speaker: 'b', name: 'Herr Mansour', de: 'Ich arbeite am Vormittag. Ich nehme den Abendkurs, bitte.', ar: 'أعمل قبل الظهر. سآخذ دورة المساء من فضلكم.' },
    { speaker: 'a', name: 'Sekretariat', de: 'Der Abendkurs beginnt am Montag um achtzehn Uhr dreißig. Er findet dreimal pro Woche im Raum zwölf statt.', ar: 'تبدأ دورة المساء يوم الاثنين في السادسة والنصف مساءً. وتُعقد ثلاث مرات في الأسبوع في القاعة اثنتي عشرة.' },
    { speaker: 'b', name: 'Herr Mansour', de: 'Wie lange dauert der Kurs?', ar: 'كم تستغرق الدورة؟' },
    { speaker: 'a', name: 'Sekretariat', de: 'Der Kurs dauert drei Monate. Er kostet dreihundertfünfzig Euro.', ar: 'تستغرق الدورة ثلاثة أشهر. وتكلّف ثلاثمئة وخمسين يورو.' },
    { speaker: 'b', name: 'Herr Mansour', de: 'Gut. Was muss ich zur Anmeldung mitbringen?', ar: 'جيد. ماذا يجب أن أحضر معي للتسجيل؟' },
    { speaker: 'a', name: 'Sekretariat', de: 'Bitte bringen Sie Ihren Ausweis und ein Foto mit. Hier ist das Formular.', ar: 'أحضروا من فضلكم بطاقة هويتكم وصورة. وهذه هي الاستمارة.' },
    { speaker: 'b', name: 'Herr Mansour', de: 'Muss ich das Formular jetzt ausfüllen?', ar: 'هل يجب أن أملأ الاستمارة الآن؟' },
    { speaker: 'a', name: 'Sekretariat', de: 'Ja, bitte. Schreiben Sie Ihren Namen, Ihre Adresse und Ihre Telefonnummer.', ar: 'نعم من فضلكم. اكتبوا اسمكم وعنوانكم ورقم هاتفكم.' },
    { speaker: 'b', name: 'Herr Mansour', de: 'Hier ist das Formular. Ist alles richtig?', ar: 'تفضّلوا الاستمارة. هل كل شيء صحيح؟' },
    { speaker: 'a', name: 'Sekretariat', de: 'Ja, alles ist richtig. Willkommen im Kurs, Herr Mansour!', ar: 'نعم، كل شيء صحيح. أهلًا بكم في الدورة يا سيد منصور!' },
  ],
}
