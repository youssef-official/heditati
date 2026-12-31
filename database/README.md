# قاعدة البيانات — Hediyati

قاعدة البيانات المستخدمة في المشروع هي **MySQL** (فعليًا MariaDB 12.3.4 المتوافقة مع MySQL) ومستضافة على Hostinger.

## بيانات الاتصال

| البند | القيمة |
| --- | --- |
| Host | `srv988.hstgr.io` |
| Port | `3306` |
| Database | `u761223520_hediyati` |
| User | `u761223520_hediyati` |
| Charset | `utf8mb4` / `utf8mb4_unicode_ci` |

> كلمة المرور موجودة فقط في `backend/.env` (غير مرفوع إلى GitHub). لا تكتب كلمات المرور في أي ملف داخل المستودع.

## بنية المجلد

```
database/
├── README.md
└── migrations/
    └── 0001_init.sql     # أول migration: جدول تتبع الـ migrations
```

- كل تعديل جديد على قاعدة البيانات يُضاف كملف جديد في `migrations/` بالترتيب: `0002_xxx.sql`، `0003_xxx.sql` ...
- لا تُعدّل migration قديمة بعد تطبيقها؛ أنشئ واحدة جديدة.

## تطبيق الـ migrations

من جهازك (بعد إضافة IP جهازك في **Remote MySQL** من hPanel):

```bash
mysql -h srv988.hstgr.io -P 3306 -u u761223520_hediyati -p u761223520_hediyati < database/migrations/0001_init.sql
```

أو من داخل استضافة Hostinger استخدم `localhost` بدل `srv988.hstgr.io`.

## Remote MySQL

الاتصال الخارجي بقاعدة البيانات يحتاج أن يكون IP جهازك مسموحًا به من:

**hPanel → Databases → Remote MySQL**

تمت إضافة IP الجهاز الحالي (`197.35.30.113`) وقت إنشاء المشروع. لو تغيّر الـ IP أو اشتغلت من جهاز/شبكة تانية، أضف الـ IP الجديد من hPanel.

## الجداول الحالية

| الجدول | الغرض |
| --- | --- |
| `schema_migrations` | تتبع الـ migrations التي تم تطبيقها |

جداول المتجر (المنتجات، الطلبات، العملاء...) هتتضاف في مراحل لاحقة.
