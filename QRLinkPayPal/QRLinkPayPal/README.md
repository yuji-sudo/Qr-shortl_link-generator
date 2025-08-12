# QR Generator - مولد رموز QR والروابط المختصرة

خدمة شاملة لإنشاء رموز QR والروابط المختصرة مع تتبع النقرات وبوابة دفع PayPal للترقيات.

## المميزات

- ✅ إنشاء رموز QR مجاناً (5 رموز يومياً)
- ✅ روابط مختصرة قابلة للتخصيص
- ✅ تتبع النقرات والإحصائيات
- ✅ تصدير البيانات كـ CSV
- ✅ نطاقات مخصصة للروابط
- ✅ تواريخ انتهاء صلاحية
- ✅ ترقيات مدفوعة عبر PayPal
- ✅ واجهة عربية بتخطيط RTL

## التقنيات المستخدمة

### Backend
- **Node.js + Express.js** - خادم الويب
- **SQLite + better-sqlite3** - قاعدة البيانات
- **QRCode** - مكتبة توليد رموز QR
- **Express Rate Limit** - حماية من الإفراط في الطلبات
- **Express Session** - إدارة الجلسات
- **PayPal Orders API** - معالجة المدفوعات

### Frontend
- **React + TypeScript** - واجهة المستخدم
- **Tailwind CSS** - التصميم
- **shadcn/ui** - مكونات الواجهة
- **TanStack Query** - إدارة البيانات
- **Wouter** - التوجيه

## إعداد المشروع على Replit

### 1. متطلبات البيئة (Environment Variables)

في Replit، اذهب إلى "Secrets" واضف المتغيرات التالية:

```bash
# PayPal Configuration (Required)
PAYPAL_CLIENT_ID=your_paypal_client_id_here
PAYPAL_CLIENT_SECRET=your_paypal_client_secret_here

# Session Security
SESSION_SECRET=your_random_session_secret_here

# Base URL (Optional - Replit will auto-configure)
BASE_URL=https://your-repl-name.username.repl.co
