# هديتي — Hediyati Store

متجر هدايا أونلاين. هذا المستودع يحتوي على **الهيكل الأساسي (Skeleton)** للمشروع: واجهة React + خادم Fastify + قاعدة بيانات MySQL، جاهز للتطوير التدريجي.

> **الحالة:** نسخة أولية 0.1.0 — الهيكل يعمل، وواجهة/خادم/قاعدة بيانات مترابطون. تفاصيل المتجر (منتجات، سلة، دفع…) هتتبني في مراحل لاحقة.

## المجلدات

| المجلد | المحتوى |
| --- | --- |
| [`frontend/`](./frontend) | واجهة المتجر — React 19 + Vite 8 + TypeScript 7 |
| [`backend/`](./backend) | الـ API — Node.js + Fastify 5 + TypeScript + mysql2 |
| [`database/`](./database) | ملفات قاعدة البيانات (MySQL على Hostinger) والـ migrations |
| [`document/`](./document) | التوثيق: README التفصيلي، Activity، Design |

## التشغيل السريع

```bash
# 1) الخادم (Backend)
cd backend
cp .env.example .env   # ثم ضع بيانات قاعدة البيانات
npm install
npm run dev            # http://localhost:3000

# 2) الواجهة (Frontend)
cd frontend
npm install
npm run dev            # http://localhost:5173
```

## التوثيق

- [document/README.md](./document/README.md) — الشرح الكامل للمشروع والتشغيل والـ API.
- [document/Activity.md](./document/Activity.md) — سجل ما تم إنجازه.
- [document/Design.md](./document/Design.md) — نظام التصميم (قيد الإعداد).
