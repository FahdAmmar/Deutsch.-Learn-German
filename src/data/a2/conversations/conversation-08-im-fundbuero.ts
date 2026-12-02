import type { Dialogue } from '@/types'

export const conversationImFundbuero: Dialogue = {
  id: 'dialogue-a2-im-fundbuero',
  level: 'A2',
  moduleId: 'a2-m06',
  titleDe: 'Im Fundbüro',
  titleAr: 'في مكتب المفقودات',
  register: 'formal',
  lines: [
    { speaker: 'a', name: 'Mitarbeiter', de: 'Guten Tag. Was kann ich für Sie tun?', ar: 'مرحبًا. ماذا يمكنني أن أفعل من أجلكم؟' },
    { speaker: 'b', name: 'Herr Nasser', de: 'Guten Tag. Ich habe gestern im Bus die Tasche meiner Schwester verloren.', ar: 'مرحبًا. فقدتُ أمس في الحافلة حقيبة أختي.' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Das tut mir leid. Wo sind Sie eingestiegen? Und wie sieht die Tasche aus?', ar: 'يؤسفني ذلك. من أين صعدتم؟ وكيف تبدو الحقيبة؟' },
    { speaker: 'b', name: 'Herr Nasser', de: 'Ich bin am Hauptbahnhof eingestiegen, in die Linie fünf. Die Tasche ist schwarz und hat einen goldenen Reißverschluss.', ar: 'صعدتُ من المحطة الرئيسية في الخط خمسة. الحقيبة سوداء ولها سحّاب ذهبي.' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Was war in der Tasche? Vielleicht können wir sie anhand des Inhalts finden.', ar: 'ماذا كان في الحقيبة؟ ربما نستطيع إيجادها من خلال محتواها.' },
    { speaker: 'b', name: 'Herr Nasser', de: 'Ein Portemonnaie, ein Schlüsselbund und der Ausweis meiner Schwester. Die Adresse des Wohnorts steht auf dem Ausweis.', ar: 'محفظة ومجموعة مفاتيح وهوية أختي. وعنوان مكان السكن مكتوب على الهوية.' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Dann schaue ich in der Liste des heutigen Tages nach. Einen Moment, bitte.', ar: 'إذًا أراجع قائمة هذا اليوم. لحظة من فضلكم.' },
    { speaker: 'b', name: 'Herr Nasser', de: 'Danke. Könnten Sie auch im Büro des Busfahrers anrufen? Vielleicht hat er die Tasche gefunden.', ar: 'شكرًا. هل يمكنكم الاتصال أيضًا بمكتب سائق الحافلة؟ ربما وجد الحقيبة.' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Ja, das mache ich gern. ... Gute Nachricht: Der Fahrer hat am Ende der Fahrt eine schwarze Tasche gefunden.', ar: 'نعم، بكل سرور. ... خبر سار: وجد السائق في نهاية الرحلة حقيبة سوداء.' },
    { speaker: 'b', name: 'Herr Nasser', de: 'Das ist wunderbar! Wo kann ich die Tasche abholen?', ar: 'هذا رائع! أين يمكنني استلام الحقيبة؟' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Hier im Fundbüro, von Montag bis Freitag zwischen acht und sechzehn Uhr. Bringen Sie bitte Ihren Ausweis mit.', ar: 'هنا في مكتب المفقودات، من الاثنين إلى الجمعة بين الثامنة والرابعة عصرًا. أحضروا هويتكم من فضلكم.' },
    { speaker: 'b', name: 'Herr Nasser', de: 'Ich komme morgen Vormittag mit dem Ausweis meiner Schwester. Ist das in Ordnung?', ar: 'سآتي غدًا قبل الظهر بهوية أختي. هل هذا مناسب؟' },
    { speaker: 'a', name: 'Mitarbeiter', de: 'Das ist in Ordnung, wenn Sie eine Vollmacht mitbringen. Ohne die Vollmacht Ihrer Schwester dürfen wir die Tasche nicht herausgeben.', ar: 'هذا مناسب إن أحضرتم وكالة. فبدون وكالة من أختكم لا يجوز لنا تسليم الحقيبة.' },
    { speaker: 'b', name: 'Herr Nasser', de: 'Alles klar. Dann bringe ich einen Brief meiner Schwester mit. Vielen Dank für Ihre Hilfe!', ar: 'حسنًا. إذًا أحضر رسالة من أختي. شكرًا جزيلًا على مساعدتكم!' },
  ],
}
