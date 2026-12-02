<div align="center">

# Deutsch. — تعلّم الألمانية

**منصّة منظّمة لتعلّم اللغة الألمانية ثنائية اللغة (العربية ⇄ الألمانية)، مصمّمة للدراسة الذاتية من A1 إلى B2 وفق الإطار الأوروبي المرجعي المشترك للغات (CEFR).**

العربية · [English](README.md)

</div>

---

## التقنيات المستخدمة

<table align="center">
  <tr>
    <td align="center" width="120"><img src="docs/assets/icons/react.svg" width="44" height="44" alt="React" /><br /><b>React 19</b><br /><sub>واجهة المستخدم</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/typescript.svg" width="44" height="44" alt="TypeScript" /><br /><b>TypeScript</b><br /><sub>أنواع صارمة</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/vite.svg" width="44" height="44" alt="Vite" /><br /><b>Vite 8</b><br /><sub>أداة البناء</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/tailwindcss.svg" width="44" height="44" alt="Tailwind CSS" /><br /><b>Tailwind CSS 4</b><br /><sub>تنسيق + متغيرات التصميم</sub></td>
  </tr>
  <tr>
    <td align="center" width="120"><img src="docs/assets/icons/zustand.svg" width="44" height="44" alt="Zustand" /><br /><b>Zustand 5</b><br /><sub>حالة العميل</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/react-router.svg" width="44" height="44" alt="React Router" /><br /><b>React Router 7</b><br /><sub>التوجيه</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/zod.svg" width="44" height="44" alt="Zod" /><br /><b>Zod 4</b><br /><sub>تحقق من البيانات</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/lucide.svg" width="44" height="44" alt="Lucide" /><br /><b>Lucide</b><br /><sub>الأيقونات</sub></td>
  </tr>
  <tr>
    <td align="center" width="120"><img src="docs/assets/icons/vitest.svg" width="44" height="44" alt="Vitest" /><br /><b>Vitest 4</b><br /><sub>اختبارات وحدة</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/testing-library.svg" width="44" height="44" alt="Testing Library" /><br /><b>Testing Library</b><br /><sub>اختبارات المكونات</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/playwright.svg" width="44" height="44" alt="Playwright" /><br /><b>Playwright</b><br /><sub>شاملة من طرف إلى طرف</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/axe-core.svg" width="44" height="44" alt="axe-core" /><br /><b>axe-core</b><br /><sub>تدقيق إمكانية الوصول</sub></td>
  </tr>
  <tr>
    <td align="center" width="120"><img src="docs/assets/icons/oxc.svg" width="44" height="44" alt="Oxc" /><br /><b>Oxlint</b><br /><sub>فحص الشيفرة</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/pwa.svg" width="44" height="44" alt="PWA" /><br /><b>vite-plugin-pwa</b><br /><sub>دون اتصال + تثبيت</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/google-fonts.svg" width="44" height="44" alt="Google Fonts" /><br /><b>Open fonts</b><br /><sub>الخطوط</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/github-actions.svg" width="44" height="44" alt="GitHub Actions" /><br /><b>GitHub Actions</b><br /><sub>التكامل المستمر</sub></td>
  </tr>
</table>

<sub>الأيقونات: العلامات الرسمية من <a href="https://simpleicons.org">Simple Icons</a> (رخصة CC0). لا يوجد في المكتبة مدخل لـ Zustand أو Playwright أو axe-core، لذا تُعرض كبلاطات أحرف محايدة بدلًا من محاكاة شعاراتها.</sub>

**الخطوط** — Cairo (العناوين، عربي ولاتيني)، وNoto Sans Arabic (المتن العربي)، وInter (الألمانية)، وIBM Plex Mono (علم الأصوات). الأربعة مستضافة محليًا، فيعمل التطبيق دون اتصال.

اعتماديات تُبقى قليلة عمدًا: اعتماديات التشغيل هي React وReact Router وZustand وZod وLucide. أما كل ما عداها فأدوات تطوير.

---

## لقطات الشاشة

> اللقطات من نسخة الإنتاج بملف متعلّم تجريبي (خمسة دروس مكتملة وسلسلة من خمسة أيام).

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/dashboard-light.png" alt="لوحة اليوم: جلسة اليوم مع البومة وأرقام التقدّم والدرس التالي" /><br /><sub><b>اليوم</b> — لوحة واحدة بارزة وطريقة واحدة للبدء</sub></td>
    <td width="50%"><img src="docs/screenshots/levels-light.png" alt="صفحة الخطة: لوحة المتابعة والإحصاءات وبطاقات الفصول" /><br /><sub><b>الخطة</b> — صورة ولون لكل فصل، بعرض الصفحة كاملًا</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/lesson-light.png" alt="صفحة درس بمشهدها وإحصاءاتها وشريط الأقسام" /><br /><sub><b>الدرس</b> — مشهد افتتاحي وشريط أقسام وأقسام ملوّنة</sub></td>
    <td width="50%"><img src="docs/screenshots/lesson-dark.png" alt="صفحة الدرس نفسها بالوضع الداكن" /><br /><sub><b>الوضع الداكن</b> — أخضر ليلي عميق لا رمادي</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/grammar-rule-light.png" alt="صفحة قاعدة نحوية بترويسة مصوّرة" /><br /><sub><b>قاعدة نحوية</b> — عمود واحد ونتائج التعلّم وتبويبات الأقسام</sub></td>
    <td width="50%"><img src="docs/screenshots/vocabulary-light.png" alt="صفحة المفردات بمشهد الترويسة ومرشّحات المواضيع" /><br /><sub><b>المفردات</b> — مواضيع وبحث وأسماء تسبقها أداة التعريف</sub></td>
  </tr>
</table>

<div align="center">
  <img src="docs/screenshots/mobile.png" alt="تخطيطات الهاتف: لوحة اليوم بالوضع الداكن، درس، والخطة" width="900" />
  <br /><sub><b>الهاتف</b> — لوحة اليوم (داكن) والدرس والخطة؛ يحلّ الشريط السفلي محلّ الشريط الجانبي</sub>
</div>

---

## نظرة عامة

**Deutsch.** منصّة لتعليم الألمانية للناطقين بالعربية؛ الألمانية هي اللغة التي يتعلمها المستخدم، والعربية هي لغة الشرح. يتبع كل درس بنية تعليمية موحّدة، وتُشرح القواعد بصريًا بدلًا من عرض كتل طويلة من النصوص، ويمكن تشغيل النطق الصوتي لكل كلمة وجملة ألمانية.

تنظّم المنصّة المنهج وفق سلّم CEFR — **A1 → A2 → B1 → B2** — وتعامل المنهج على أنه *بيانات* لا شيفرات واجهة، بحيث يمكن توسيع المحتوى (أو نقله إلى API أو نظام إدارة محتوى CMS) دون لمس الواجهة.

### الحالة الحالية

|   | A1 | A2 | B1 | B2 |
| --- | :---: | :---: | :---: | :---: |
| الوحدات | 22 | 22 | — | — |
| الدروس | 53 | 45 | — | — |
| بنود المفردات | 610 | 602 | — | — |
| التمارين | 566 | 548 | — | — |
| نصوص القراءة | 17 | 18 | — | — |
| المحادثات | 48 | 56 | — | — |
| فصول الخطة الشاملة (A1 وA2 خطة واحدة، انظر `docs/learning-plan.md`) | 10 | 9 | — | — |
| قواعد النحو المؤلَّفة (من خارطة القواعد ذات 70 قاعدة) | 16 / 16 | 18 / 18 | 0 / 17 | 0 / 19 |

محتوى المستويين **B1 وB2 مخطّط له ولم يُؤلَّف بعد**؛ لذا تعرضهما المنصّة على أنهما «قريبًا». تُحتسب جميع الأرقام من المحتوى الموجود في `src/data`.

### التصميم

«Fir & Marigold»: ورق دافئ، وشريط جانبي بلون الصنوبر العميق، وبنفسجي لما يمكن للمتعلّم أن يتفاعل معه، وذهبي للإنجاز، وسبعة ألوان للمواضيع. لكل موضوع صورته: 31 مشهدًا بصيغة SVG مضمّنة تتبع السمة وتعمل دون اتصال. لكل صفحة **شريط جانبي واحد** فقط (التنقّل)، وبقية عرضها للدرس أو القاعدة أو الخطة. التفاصيل في [`docs/ui-design.md`](docs/ui-design.md) (بالإنجليزية).

## الميزات

- **منهج منظّم** — المستوى ← الوحدة ← الدرس، ولكل درس أهداف وشرح وأمثلة ومفردات ونصائح نطق وتمارين وأخطاء شائعة وخطوة إكمال.
- **قسم القواعد** — خارطة من 70 قاعدة؛ كل قاعدة من الفكرة إلى التدريب، بتراكيب جمل ملوّنة ومخطّطات.
- **محرّك التمارين** — ثمانية أنواع تمارين مبنية على البيانات مع تحقّق وتغذية راجعة مشروحة، وتدريبات للأداة والجمع وصيغ الأفعال والحالات الإعرابية والأرقام والوقت وترتيب الكلمات.
- **صوت في كل مكان** — يمكن نطق أي كلمة أو جملة ألمانية (`de-DE`) عبر خدمة نطق قابلة للاستبدال، وللنصوص والمحادثات مشغّل صوتي عائم.
- **تكرار متباعد** — مراجعة بنظام Leitner من خمسة صناديق، وجلسة اليوم، ومراجعات الفصول واختبار ختامي لكل مستوى.
- **نصّك أنت** — إملاء أي نص ألماني، وتمثيل أدوار، وتدريب على المحادثة.
- **PWA يعمل دون اتصال، فاتح/داكن، RTL أولًا، وسهل الوصول** — يتحقّق axe من WCAG 2.1 AA ضمن اختبارات نهاية-إلى-نهاية.

القائمة الكاملة في [`docs/features.ar.md`](docs/features.ar.md).

## كيف يعمل التطبيق

المنهج *بيانات* لا شيفرة واجهة: دروس ووحدات وقواعد مكتوبة بأنواع صارمة تحت `src/data`، تتحقّق منها اختبارات السلامة، وتُحمَّل لكل مستوى عند الطلب. ويُحفظ التقدّم في مخازن Zustand على `localStorage`. البنية المعمارية ورحلة المتعلّم وبنية المشروع في [`docs/architecture.ar.md`](docs/architecture.ar.md).

## البدء

**المتطلبات:** Node.js `^20.19.0` أو `>=22.12.0` (انظر `.nvmrc`) وnpm. لا يحتاج التطبيق إلى أي متغيّرات بيئة.

```bash
npm ci          # تثبيت ما يحدّده ملف القفل تمامًا
npm run dev     # http://localhost:3000
```

جدول الأوامر وملاحظة منافذ Windows في [`docs/setup.ar.md`](docs/setup.ar.md)، وملاحظات الاستضافة (Vercel وNetlify وCloudflare Pages وأي استضافة ثابتة) في [`docs/deployment.ar.md`](docs/deployment.ar.md).

## الجودة

- **سلامة الأنواع:** TypeScript صارم عبر التطبيق والاختبارات وإعدادات الأدوات.
- **الاختبارات:** 1736 اختبار وحدة ومكوّنات في 173 ملفًا (اختبار دخان لكل درس، ومجموعات سلامة المحتوى، واختبار تباين لألوان النظام).
- **نهاية-إلى-نهاية:** Playwright على مقاسات سطح المكتب والهواتف مع فحوص axe لسهولة الوصول، ودون تجاوز أفقي في أي مسار. يوجد اختبار واحد معروف بفشله: فتح درس A1 مباشرة يطلب أيضًا حزمة بيانات A2 (ويفشل بالطريقة نفسها قبل إعادة التصميم).
- **ميزانيات الحزم:** يفشل `npm run check:size` إذا تجاوزت حزمة ميزانيتها (كانت حزمة بيانات A1 تتجاوز ميزانيتها البالغة 145 كيلوبايت بمقدار 0.5 كيلوبايت قبل إعادة التصميم).
- **التكامل المستمر:** يُشغّل GitHub Actions فحص الأنواع والشيفرة والاختبارات والبناء ثم مجموعة Playwright.

## التوثيق

- [`docs/ui-design.md`](docs/ui-design.md) — النظام البصري والرسوم وأدوار الخطوط وقواعد السلوك (بالإنجليزية)
- [`docs/features.ar.md`](docs/features.ar.md) — كل الميزات بالتفصيل
- [`docs/architecture.ar.md`](docs/architecture.ar.md) — البنية ورحلة المتعلّم وبنية المشروع
- [`docs/setup.ar.md`](docs/setup.ar.md) · [`docs/deployment.ar.md`](docs/deployment.ar.md) · [`docs/lessons-learned.ar.md`](docs/lessons-learned.ar.md)
- [`docs/grammar-roadmap.md`](docs/grammar-roadmap.md) — ترتيب القواعد النحوي ذو 70 قاعدة الذي تتبعه المنصّة

## إضافات محتملة مستقبلًا

- تأليف محتوى **B1** و**B2** (وحدات، دروس، مفردات، تمارين) وباقي القواعد الـ 36.
- أغلفة مصوّرة للقصص: حقل `image` في القصة مدعوم بالفعل، ومكتبة المشاهد قادرة على توفيرها.
- مزوّد TTS خارجي خلف واجهة `SpeechService` القائمة، مع توليد صوت مسبق للمحتوى الأساسي.
- تنمية المفردات نحو قوائم كلمات Goethe (نحو 650 كلمة لـ A1 ونحو 650 أخرى لـ A2).
- مزامنة اختيارية بين الأجهزة (تتطلب خادمًا خلفيًا وحسابات؛ وحتى ذلك الحين تصدير واستيراد).

## الترخيص

لم يُختر ترخيص بعد؛ وتظل جميع الحقوق محفوظة إلى أن يُضاف ملف `LICENSE`.
