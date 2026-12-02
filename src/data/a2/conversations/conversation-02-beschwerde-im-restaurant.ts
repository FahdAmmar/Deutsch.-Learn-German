import type { Dialogue } from '@/types'

export const conversationBeschwerdeImRestaurant: Dialogue = {
  id: 'dialogue-a2-beschwerde-im-restaurant',
  level: 'A2',
  moduleId: 'a2-m03',
  titleDe: 'Eine Beschwerde im Restaurant',
  titleAr: 'شكوى في المطعم',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Kellner', de: 'Guten Abend! Ist alles in Ordnung?', ar: 'مساء الخير! هل كل شيء على ما يرام؟' },
    { speaker: 'b', name: 'Frau Schneider', de: 'Leider nicht. Die Suppe ist kalt, und ich habe sie schon vor zwanzig Minuten bestellt.', ar: 'للأسف لا. الشوربة باردة، وقد طلبتُها قبل عشرين دقيقة.' },
    { speaker: 'a', name: 'Kellner', de: 'Das tut mir leid, Frau Schneider. Ich glaube, dass die Küche heute sehr voll ist. Ich bringe Ihnen sofort eine neue Suppe.', ar: 'يؤسفني ذلك يا سيدة شنايدر. أظنّ أن المطبخ مزدحم جدًا اليوم. سأحضر لكم فورًا شوربة جديدة.' },
    { speaker: 'b', name: 'Frau Schneider', de: 'Danke. Außerdem würde ich gern wissen, warum mein Hauptgericht so lange dauert.', ar: 'شكرًا. وأودّ أيضًا أن أعرف لماذا يتأخر طبقي الرئيسي هكذا.' },
    { speaker: 'a', name: 'Kellner', de: 'Wegen des großen Andrangs dauert es heute länger. Wenn Sie möchten, bringe ich Ihnen vorher einen Salat.', ar: 'بسبب الازدحام الكبير يستغرق الأمر اليوم وقتًا أطول. إن شئتم أحضر لكم سلطة قبل ذلك.' },
    { speaker: 'b', name: 'Frau Schneider', de: 'Nein danke, ich möchte keinen Salat. Ich warte lieber auf mein Essen, weil ich großen Hunger habe.', ar: 'لا شكرًا، لا أريد سلطة. أفضّل أن أنتظر طعامي لأنني جائعة جدًا.' },
    { speaker: 'a', name: 'Kellner', de: 'Ich verstehe. Ich spreche sofort mit dem Koch.', ar: 'أفهم ذلك. سأتحدث فورًا مع الطبّاخ.' },
    { speaker: 'b', name: 'Frau Schneider', de: 'Und noch etwas: Auf der Rechnung steht ein Getränk, das ich nicht bestellt habe.', ar: 'وشيء آخر: في الفاتورة مشروب لم أطلبه.' },
    { speaker: 'a', name: 'Kellner', de: 'Das kläre ich sofort. Könnten Sie mir bitte sagen, welches Getränk das ist?', ar: 'سأوضّح ذلك فورًا. هل يمكنكم أن تخبروني من فضلكم أيّ مشروب هو؟' },
    { speaker: 'b', name: 'Frau Schneider', de: 'Das Mineralwasser. Ich trinke nur Leitungswasser, wenn ich esse.', ar: 'ماء المعدن. أنا أشرب ماء الصنبور فقط عندما آكل.' },
    { speaker: 'a', name: 'Kellner', de: 'Ich streiche das Getränk von der Rechnung. Außerdem bekommen Sie den Nachtisch als Entschuldigung von uns.', ar: 'سأحذف المشروب من الفاتورة. وستحصلون أيضًا على الحلوى اعتذارًا منّا.' },
    { speaker: 'b', name: 'Frau Schneider', de: 'Das ist sehr freundlich. Ich wäre zufrieden, wenn das Essen jetzt schnell kommt.', ar: 'هذا لطيف جدًا. سأكون راضية إذا وصل الطعام الآن بسرعة.' },
    { speaker: 'a', name: 'Kellner', de: 'Selbstverständlich. Ihre neue Suppe kommt in zwei Minuten.', ar: 'بالتأكيد. ستصلكم شوربتكم الجديدة خلال دقيقتين.' },
    { speaker: 'b', name: 'Frau Schneider', de: 'Danke. Ich bin sicher, dass der Abend noch schön wird.', ar: 'شكرًا. أنا متأكدة أن الأمسية ستكون جميلة في النهاية.' },
  ],
}
