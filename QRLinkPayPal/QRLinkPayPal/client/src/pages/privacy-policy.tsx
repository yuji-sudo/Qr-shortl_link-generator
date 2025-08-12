import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Navigation */}
      <nav className="bg-surface shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-reverse space-x-2 text-primary hover:text-primary/80" data-testid="link-home">
              <ArrowRight className="w-5 h-5" />
              <span>العودة للرئيسية</span>
            </Link>
            <h1 className="text-xl font-bold text-secondary">سياسة الخصوصية</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-surface rounded-xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-secondary mb-8">سياسة الخصوصية</h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-sm text-gray-500 mb-8">آخر تحديث: أغسطس 2025</p>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">1. مقدمة</h2>
              <p>
                نحن في QR Generator نحترم خصوصيتك ونلتزم بحماية معلوماتك الشخصية. هذه السياسة توضح كيفية جمع واستخدام وحماية المعلومات التي تقدمها لنا عند استخدام موقعنا وخدماتنا.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">2. المعلومات التي نجمعها</h2>
              
              <h3 className="text-xl font-medium text-secondary mb-3">المعلومات التي تقدمها طوعياً:</h3>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>عنوان البريد الإلكتروني عند التواصل معنا</li>
                <li>الاسم عند إرسال رسائل الدعم أو التواصل</li>
                <li>محتوى رموز QR التي تنشئها</li>
                <li>تفضيلات الحساب والإعدادات</li>
              </ul>

              <h3 className="text-xl font-medium text-secondary mb-3 mt-6">المعلومات التي نجمعها تلقائياً:</h3>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>عنوان IP الخاص بك</li>
                <li>نوع المتصفح وإصداره</li>
                <li>نظام التشغيل</li>
                <li>الصفحات التي تزورها ووقت الزيارة</li>
                <li>إحصائيات النقرات على رموز QR</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">3. كيفية استخدام المعلومات</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>تقديم وتحسين خدماتنا</li>
                <li>إنشاء وإدارة حسابك</li>
                <li>الرد على استفساراتك وطلبات الدعم</li>
                <li>معالجة المدفوعات والاشتراكات</li>
                <li>تتبع استخدام الخدمة وتطبيق الحدود المجانية</li>
                <li>إرسال إشعارات مهمة حول الخدمة</li>
                <li>تحليل الاستخدام لتحسين الموقع</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">4. مشاركة المعلومات</h2>
              <p>نحن لا نبيع أو نؤجر أو نشارك معلوماتك الشخصية مع أطراف ثالثة، باستثناء الحالات التالية:</p>
              <ul className="list-disc list-inside space-y-2 mr-4 mt-3">
                <li>عند الحصول على موافقتك الصريحة</li>
                <li>لمقدمي الخدمات الضروريين (مثل PayPal للمدفوعات، SendGrid للبريد الإلكتروني)</li>
                <li>عند الحاجة للامتثال للقوانين أو أوامر المحكمة</li>
                <li>لحماية حقوقنا أو سلامة المستخدمين</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">5. أمان المعلومات</h2>
              <p>نتخذ تدابير أمنية مناسبة لحماية معلوماتك من الوصول غير المصرح به أو التغيير أو الكشف أو التدمير:</p>
              <ul className="list-disc list-inside space-y-2 mr-4 mt-3">
                <li>تشفير SSL لجميع عمليات نقل البيانات</li>
                <li>تخزين آمن للبيانات مع تشفير</li>
                <li>وصول محدود للموظفين المصرح لهم فقط</li>
                <li>مراقبة مستمرة للأنشطة المشبوهة</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">6. ملفات تعريف الارتباط (Cookies)</h2>
              <p>نستخدم ملفات تعريف الارتباط لتحسين تجربتك على الموقع:</p>
              <ul className="list-disc list-inside space-y-2 mr-4 mt-3">
                <li>ملفات تعريف الارتباط الضرورية لعمل الموقع</li>
                <li>ملفات تعريف الارتباط التحليلية لفهم كيفية استخدام الموقع</li>
                <li>ملفات تعريف الارتباط الوظيفية لحفظ تفضيلاتك</li>
              </ul>
              <p className="mt-3">يمكنك إدارة إعدادات ملفات تعريف الارتباط من خلال متصفحك.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">7. حقوقك</h2>
              <p>لديك الحق في:</p>
              <ul className="list-disc list-inside space-y-2 mr-4 mt-3">
                <li>الوصول إلى معلوماتك الشخصية التي نحتفظ بها</li>
                <li>تصحيح أو تحديث معلوماتك</li>
                <li>حذف حسابك ومعلوماتك</li>
                <li>تقييد معالجة معلوماتك</li>
                <li>نقل بياناتك إلى خدمة أخرى</li>
                <li>الاعتراض على معالجة معلوماتك لأغراض التسويق</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">8. الاحتفاظ بالبيانات</h2>
              <p>
                نحتفظ بمعلوماتك طالما كان حسابك نشطاً أو حسب الحاجة لتقديم الخدمات. قد نحتفظ ببعض المعلومات لفترة أطول للامتثال للالتزامات القانونية أو حل النزاعات.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">9. خصوصية الأطفال</h2>
              <p>
                خدماتنا غير موجهة للأطفال دون سن 13 عاماً. نحن لا نجمع عمداً معلومات شخصية من الأطفال دون هذا السن. إذا علمنا أننا جمعنا معلومات من طفل دون موافقة والدية، سنحذف هذه المعلومات فوراً.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">10. التغييرات على هذه السياسة</h2>
              <p>
                قد نحدث هذه السياسة من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار على الموقع. استمرار استخدامك للخدمة بعد التغييرات يعني موافقتك على السياسة المحدثة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">11. التواصل معنا</h2>
              <p>
                إذا كان لديك أي أسئلة أو مخاوف حول هذه السياسة أو ممارسات الخصوصية لدينا، يرجى التواصل معنا عبر:
              </p>
              <ul className="list-none space-y-2 mr-4 mt-3">
                <li>البريد الإلكتروني: privacy@qrgenerator.com</li>
                <li>أو من خلال صفحة <Link href="/contact" className="text-primary hover:underline">اتصل بنا</Link></li>
              </ul>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                هذه السياسة متوفرة باللغة العربية واللغة الإنجليزية. في حالة وجود تضارب، تسود النسخة العربية.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}