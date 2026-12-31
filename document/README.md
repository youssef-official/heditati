# 📖 دليل مشروع «هديتي» (Hediyati)

متجر هدايا أونلاين. الهدف من هذه المرحلة هو تجهيز **هيكل أساسي نظيف وشغّال** (Frontend + Backend + Database) بحيث يكون التطوير بعد كده تدريجي وسهل.

> **إصدار الهيكل:** 0.1.0 — نسخة أولية (Skeleton). لا تحتوي بعد على منطق المتجر (منتجات، سلة، دفع، حسابات).

---

## 1. نظرة عامة على المعمارية

```
┌─────────────────────┐        /api/*        ┌──────────────────────┐        ┌──────────────────────┐
│  Frontend (React)   │ ───────────────────► │  Backend (Fastify)   │ ─────► │  MySQL (Hostinger)   │
│  Vite Dev Server    │  proxy في التطوير     │  Node.js + TS        │ mysql2 │  srv988.hstgr.io     │
│  :5173              │                      │  :3000               │        │  :3306               │
└─────────────────────┘                      └──────────────────────┘        └──────────────────────┘
```

- **الواجهة** لا تتصل بقاعدة البيانات مباشرة أبدًا؛ كل شيء عبر الـ API.
- في التطوير، Vite بيعمل proxy لطلبات `/api` إلى `http://localhost:3000` (مظبوط في `frontend/vite.config.ts`).
- في الإنتاج، هيتم ضبط `VITE_API_BASE_URL` على عنوان الـ API العام و`CORS_ORIGIN` في الخادم على دومين الواجهة.

---

## 2. هيكل المستودع

```
Hediyati/
├── README.md                 # نظرة سريعة
├── .gitignore
├── frontend/                 # واجهة React + Vite + TypeScript (TSX)
│   ├── index.html            # RTL + عربي + خط Cairo
│   ├── vite.config.ts        # إعدادات Vite + proxy لـ /api
│   ├── .env.example
│   └── src/
│       ├── main.tsx
│       ├── App.tsx           # الصفحة الرئيسية المبدئية
│       ├── index.css         # متغيّرات التصميم + تنسيقات الصفحة
│       ├── components/ConnectionStatus.tsx
│       ├── lib/api.ts        # دوال الاتصال بالـ API
│       └── vite-env.d.ts
├── backend/                  # API — Node.js + Fastify + TypeScript
│   ├── .env.example
│   ├── tsconfig.json
│   └── src/
│       ├── server.ts         # نقطة التشغيل + graceful shutdown
│       ├── app.ts            # بناء تطبيق Fastify (CORS + routes)
│       ├── config/env.ts     # قراءة والتحقق من متغيّرات البيئة
│       ├── db/pool.ts        # اتصال mysql2 pool + ping
│       └── routes/health.ts  # /api/health و /api/health/db
├── database/
│   ├── README.md             # بيانات الاتصال وطريقة الـ migrations
│   └── migrations/0001_init.sql
└── document/
    ├── README.md             # هذا الملف
    ├── Activity.md           # سجل الإنجازات
    └── Design.md             # نظام التصميم (قيد الإعداد)
```

---

## 3. التقنيات والإصدارات

| الطبقة | التقنية | الإصدار |
| --- | --- | --- |
| Runtime | Node.js | 24.x (متطلب `>= 22`) |
| Package Manager | npm | 11.x |
| Frontend | React / React DOM | 19.3.1 |
| Frontend Build | Vite + `@vitejs/plugin-react` | 8.4.6 / 6.x |
| Language | TypeScript | 7.1.2 (strict) |
| Frontend Lint | oxlint | 1.x |
| Backend | Fastify + `@fastify/cors` | 5.12.10 / 11.x |
| Database Driver | mysql2 | 3.27.0 |
| Env Loader | dotenv | 18.x |
| Dev Runner | tsx | 4.x |
| Database | MySQL (MariaDB 12.3.4 متوافقة) | Hostinger |

---

## 4. المتطلبات

- Node.js 22 أو أحدث (المُختبر: 24.18.0)
- npm 10+
- Git
- (اختياري) MySQL CLI لتطبيق ملفات الـ migrations

---

## 5. التشغيل خطوة بخطوة

### 5.1 الخادم (Backend)

```bash
cd backend
cp .env.example .env
# عدّل .env وضع بيانات قاعدة البيانات الحقيقية
npm install
npm run dev
```

- يعمل على: `http://localhost:3000`
- فحص سريع:

```bash
curl http://localhost:3000/api/health
curl http://localhost:3000/api/health/db
```

### 5.2 الواجهة (Frontend)

```bash
cd frontend
cp .env.example .env    # اختياري في التطوير
npm install
npm run dev
```

- يعمل على: `http://localhost:5173`
- أي طلب لـ `/api/...` من الواجهة بيتحوّل تلقائيًا للـ backend.

### 5.3 الأوامر المتاحة

**Frontend**

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` | تشغيل سيرفر التطوير |
| `npm run build` | فحص الأنواع + بناء نسخة الإنتاج (`dist/`) |
| `npm run preview` | معاينة نسخة الإنتاج |
| `npm run lint` | فحص الكود بـ oxlint |

**Backend**

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` | تشغيل مع إعادة التشغيل التلقائي (`tsx watch`) |
| `npm run build` | ترجمة TypeScript إلى `dist/` |
| `npm start` | تشغيل نسخة الإنتاج (`node dist/server.js`) |
| `npm run typecheck` | فحص الأنواع فقط |

---

## 6. متغيّرات البيئة

### Backend (`backend/.env`)

| المتغيّر | الوصف | افتراضي |
| --- | --- | --- |
| `NODE_ENV` | بيئة التشغيل | `development` |
| `HOST` | عنوان الاستماع | `0.0.0.0` |
| `PORT` | بورت الخادم | `3000` |
| `CORS_ORIGIN` | الدومينات المسموحة (مفصولة بفاصلة) | `http://localhost:5173` |
| `DB_HOST` | هوست قاعدة البيانات | — (مطلوب) |
| `DB_PORT` | بورت قاعدة البيانات | `3306` |
| `DB_USER` | مستخدم قاعدة البيانات | — (مطلوب) |
| `DB_PASSWORD` | كلمة مرور المستخدم | — (مطلوب) |
| `DB_NAME` | اسم قاعدة البيانات | — (مطلوب) |
| `DB_CONNECTION_LIMIT` | أقصى عدد اتصالات في الـ pool | `10` |
| `DB_SSL` | `true` لتفعيل TLS | `false` |

### Frontend (`frontend/.env`)

| المتغيّر | الوصف | افتراضي |
| --- | --- | --- |
| `VITE_API_BASE_URL` | أساس عنوان الـ API من المتصفح | `/api` |

> ⚠️ ملفات `.env` غير مرفوعة إلى GitHub. لا تضع أي مفاتيح أو كلمات مرور في الكود أو التوثيق.

---

## 7. قاعدة البيانات

- النوع: **MySQL** (MariaDB 12.3.4) على استضافة Hostinger.
- الاسم: `u761223520_hediyati` — المستخدم: `u761223520_hediyati` — الهوست: `srv988.hstgr.io:3306`.
- التفاصيل الكاملة وطريقة تطبيق الـ migrations في [`database/README.md`](../database/README.md).
- كلمة المرور موجودة فقط في `backend/.env`.

---

## 8. الـ API الحالي

| Method | المسار | الوصف | الاستجابة |
| --- | --- | --- | --- |
| GET | `/` | تعريف بالخدمة | `{ name, version, docs }` |
| GET | `/api/health` | حالة الخادم | `{ status: "ok", service, time }` |
| GET | `/api/health/db` | حالة الاتصال بقاعدة البيانات | `200 { status: "ok", database: "connected" }` أو `503` |

---

## 9. سير العمل (Git)

- المستودع: <https://github.com/youssef-official/heditati>
- الفرع الرئيسي: `main`.
- أي تعديل جديد يكون في فرع منفصل ثم Pull Request.
- قبل أي Commit شغّل:
  - `cd frontend && npm run build && npm run lint`
  - `cd backend && npm run typecheck && npm run build`
- لا ترفع `.env` أو `node_modules` أو `dist`.

---

## 10. النشر على Hostinger

- **الرابط الحالي:** <https://skillful-salmon-snail-93.hostingersite.com> (سبدومين مجاني من Hostinger، خطة Unlimited).
- **الشكل:** تطبيق واحد — Fastify يقدّم `/api/*` وملفات الواجهة المبنية من `public/` (مع SPA fallback).
- **إعداد Hostinger:** Node.js 24، Package manager: npm، Runtime: node، App type: Fastify، Entry file: `dist/server.js`، Build command: none (الـ `dist` جاهز داخل الأرشيف).
- **متغيرات البيئة على Hostinger:** `NODE_ENV=production`، `HOST=0.0.0.0`، `DB_HOST=localhost`، `DB_PORT=3306`، `DB_USER`، `DB_PASSWORD`، `DB_NAME`، `DB_CONNECTION_LIMIT=10`، `DB_SSL=false`، `CORS_ORIGIN=https://skillful-salmon-snail-93.hostingersite.com`.
- **بناء أرشيف النشر:** من جذر المشروع `npm run package:deploy` → ينتج `release/hediyati-deploy.zip` (باكتج + `dist` + `public` + `src` + `package-lock.json`).
- **طريقة الرفع:** رفع الأرشيف إلى `public_html` عبر Hostinger Files API (TUS) ثم `Start Node.js build` مع `source_options.archive_path = "hediyati-deploy.zip"`.
- **ملاحظة تقنية:** لا تستخدم top-level await في `backend/src/server.ts` — الـ Node loader على Hostinger يحمّل الـ entry بـ `require()` ويفشل مع ESM فيه top-level await.
- **ربط دومين مخصص لاحقًا:** من hPanel → Websites → الموقع → Domain، أو عبر API الـ subdomains.

---

## 11. الخطوات القادمة (مقترحة)

1. تصميم نظام التصميم في `Design.md` وتوسيع صفحات الواجهة (المنتجات، تفاصيل المنتج، السلة).
2. تصميم جداول المتجر (المنتجات، التصنيفات، الطلبات، العملاء) وإضافتها في migrations جديدة.
3. بناء CRUD للمنتجات في الـ API وربطه بالواجهة.
4. المصادقة (تسجيل الدخول / لوحة تحكم) ثم الدفع والشحن.
5. ربط دومين مخصص (مثل `hediyati.amanbaytak.site`) بالموقع المنشور.
