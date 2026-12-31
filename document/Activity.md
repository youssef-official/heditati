# Activity Log — Hediyati

سجل مختصر لكل ما تم إنجازه في المشروع. كل إدخال بتاريخه (الأحدث في الأعلى).

---

## 2026-12-31 — إنشاء الهيكل الأساسي (الإصدار 0.1.0)

### المستودع والهيكل
- بدأنا توليد الهيكل الأساسي للمشروع بعد اعتماد فكرة «متجر هديتي»: واجهة React + خادم Fastify + قاعدة بيانات MySQL.
- إنشاء مجلدات المشروع الأربعة: `frontend/`، `backend/`، `database/`، `document/`.
- إنشاء ملفات التوثيق: `README.md` (الجذر)، `document/README.md`، `document/Activity.md`، `document/Design.md` (قيد الإعداد).

### قاعدة البيانات (Hostinger MySQL)
- إنشاء قاعدة البيانات `u761223520_hediyati` والمستخدم `u761223520_hediyati` على `srv988.hstgr.io:3306` من خلال Hostinger API، وربطها بموقع `amanbaytak.site`.
- إضافة IP الجهاز الحالي (`197.35.30.113`) إلى Remote MySQL.
- تطبيق أول migration: `database/migrations/0001_init.sql` (جدول `schema_migrations`).
- تم التحقق من الاتصال من جهاز التطوير بنجاح.

### الواجهة (Frontend)
- توليد المشروع بـ Vite 8.4.6 + React 19.3.1 + TypeScript 7.1.2 (قالب `react-ts`).
- إعداد RTL عربي وخط Cairo وصفحة رئيسية مبدئية باسم «هديتي» (Hero + حالة النظام).
- إضافة `src/lib/api.ts` و`src/components/ConnectionStatus.tsx` لعرض حالة الـ API وقاعدة البيانات مباشرة.
- تفعيل proxy لـ `/api` في `vite.config.ts`.
- التحقق: `npm run build` و`npm run lint` بدون أخطاء أو تحذيرات.

### الخادم (Backend)
- إعداد Fastify 5.12.10 + TypeScript (strict) + mysql2 (connection pool) + dotenv + CORS.
- إضافة المسارات: `/`، `/api/health`، `/api/health/db`.
- إضافة graceful shutdown وإغلاق الـ pool.
- التحقق: `npm run typecheck` و`npm run build` ناجحان، و`/api/health/db` يرجع `connected`.

### التشغيل والتحقق
- تشغيل الخادم على `http://localhost:3000` والواجهة على `http://localhost:5173`.
- التأكد من أن الواجهة تصل للـ API عبر الـ proxy وأن الـ API يصل لقاعدة البيانات على Hostinger.

### المستودع (GitHub)
- تم رفع الهيكل الأساسي إلى المستودع [youssef-official/heditati](https://github.com/youssef-official/heditati) على الفرع `main` — الـ Commit الأول: `bd2dc7a`.

### ملاحظات / قيود حالية
- النسخة الحالية هيكل فقط: لا توجد بعد جداول أو منطق للمنتجات والطلبات.
- نشر المشروع على استضافة Hostinger (دومين عام) لم يتم بعد — محتاج تحديد الدومين/السبدومين وربط GitHub بالاستضافة.
