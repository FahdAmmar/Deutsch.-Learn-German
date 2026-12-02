# البدء

**المتطلبات:** Node.js `^20.19.0` أو `>=22.12.0` (انظر `.nvmrc`) وnpm.

```bash
npm ci          # تثبيت ما يحدّده ملف القفل تمامًا
npm run dev     # http://localhost:3000
```

| الأمر | وظيفته |
| --- | --- |
| `npm run dev` | تشغيل خادم التطوير (المنفذ `3000`، ويمكن تجاوزه بـ `DEV_PORT`) |
| `npm run build` | فحص الأنواع، ثم إنتاج نسخة الإنتاج في `dist/` |
| `npm run preview` | تقديم نسخة الإنتاج محليًا على المنفذ `4173` |
| `npm run typecheck` | `tsc -b --noEmit` |
| `npm run lint` | Oxlint |
| `npm test` | اختبارات الوحدة والمكونات (Vitest) |
| `npm run report:content` | عدّ ما يحويه كل مستوى وسرد النواقص (`--strict` يُنهي بخطأ إن وُجد نقص، و`--json` للأدوات) |
| `npm run test:e2e` | اختبارات نهاية-إلى-نهاية وإمكانية الوصول (Playwright) |

انسخ `.env.example` إلى `.env` لتجاوز الإعدادات المحلية. لا يحتاج التطبيق إلى **أي متغيرات بيئة** كي يُبنى أو يعمل.

<details>
<summary><b>استكشاف الأخطاء: <code>listen EACCES: permission denied</code> على Windows</b></summary>

يستطيع Windows حجز نطاقات من المنافذ (عادةً لأجل Hyper-V / WSL)، وقد يقع المنفذ الافتراضي لـ Vite وهو `5173` داخل أحدها. لا يعيد Vite المحاولة إلا إذا كان المنفذ *مستخدمًا* (`EADDRINUSE`)، لا إذا كان *محظورًا* (`EACCES`)، فيفشل فورًا. يستخدم هذا المشروع المنفذ `3000` افتراضيًا ويترك لك تغييره:

```bash
# اعرض نطاقات المنافذ التي حجزها Windows
netsh interface ipv4 show excludedportrange protocol=tcp

# اختر أي منفذ خارجها
DEV_PORT=4000 npm run dev            # macOS / Linux
$env:DEV_PORT=4000; npm run dev      # PowerShell
```

يمكنك أيضًا وضع `DEV_PORT=4000` في ملف `.env`.
</details>
