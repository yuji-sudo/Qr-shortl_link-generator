import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function TermsOfService() {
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
            <h1 className="text-xl font-bold text-secondary">شروط الاستخدام</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-surface rounded-xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-secondary mb-8">شروط الاستخدام</h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-sm text-gray-500 mb-8">آخر تحديث: أغسطس 2025</p>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">1. قبول الشروط</h2>
              <p>
                باستخدام موقع QR Generator وخدماته، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام خدماتنا.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">2. وصف الخدمة</h2>
              <p>QR Generator هي خدمة إنترنت تتيح للمستخدمين:</p>
              <ul className="list-disc list-inside space-y-2 mr-4 mt-3">
                <li>إنشاء رموز QR للنصوص والروابط</li>
                <li>إنشاء روابط مختصرة</li>
                <li>تتبع إحصائيات النقرات</li>
                <li>استخدام نطاقات مخصصة (للمشتركين)</li>
                <li>تحديد تواريخ انتهاء الصلاحية</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">3. التسجيل واستخدام الحساب</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>يمكن استخدام الخدمة الأساسية دون تسجيل</li>
                <li>للميزات المتقدمة، قد تحتاج إلى إنشاء حساب</li>
                <li>أنت مسؤول عن الحفاظ على سرية معلومات حسابك</li>
                <li>يجب أن تكون فوق سن 13 عاماً لاستخدام الخدمة</li>
                <li>حساب واحد لكل شخص</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">4. الاستخدام المقبول</h2>
              
              <h3 className="text-xl font-medium text-secondary mb-3">يُسمح لك بـ:</h3>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>استخدام الخدمة لأغراض شخصية وتجارية قانونية</li>
                <li>إنشاء رموز QR لمحتوى مملوك لك أو لديك حق استخدامه</li>
                <li>مشاركة الروابط المختصرة التي تنشئها</li>
                <li>دمج رموز QR في مشاريعك ومواد التسويق</li>
              </ul>

              <h3 className="text-xl font-medium text-secondary mb-3 mt-6">يُمنع عليك:</h3>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>استخدام الخدمة لأنشطة غير قانونية</li>
                <li>إنشاء رموز QR لمحتوى يحتوي على فيروسات أو برامج ضارة</li>
                <li>انتهاك حقوق الطبع والنشر أو الملكية الفكرية</li>
                <li>إنشاء محتوى مسيء أو تمييزي أو غير قانوني</li>
                <li>محاولة اختراق أو تعطيل الخدمة</li>
                <li>استخدام برامج آلية لتجاوز حدود الاستخدام</li>
                <li>بيع أو إعادة بيع الخدمة دون إذن</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">5. حدود الاستخدام</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>المستخدمون المجانيون: 5 رموز QR يومياً</li>
                <li>المشتركون: حسب نوع الاشتراك</li>
                <li>نحتفظ بالحق في تعديل هذه الحدود مع إشعار مسبق</li>
                <li>الاستخدام المفرط قد يؤدي إلى تعليق الحساب</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">6. الدفع والاشتراكات</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>الاشتراكات تتجدد تلقائياً شهرياً</li>
                <li>الأسعار قابلة للتغيير مع إشعار مسبق 30 يوماً</li>
                <li>يمكن إلغاء الاشتراك في أي وقت</li>
                <li>لا نسترد المبالغ المدفوعة جزئياً</li>
                <li>جميع المدفوعات تتم عبر PayPal</li>
                <li>أسعار الاشتراك لا تشمل الضرائب المحلية</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">7. الملكية الفكرية</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>تحتفظ بملكية المحتوى الذي تنشئه</li>
                <li>نحتفظ بملكية الموقع والتكنولوجيا</li>
                <li>رموز QR التي تنشئها مملوكة لك</li>
                <li>تمنحنا ترخيصاً لاستضافة وعرض محتواك</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">8. إخلاء المسؤولية</h2>
              <p>الخدمة متوفرة "كما هي" دون ضمانات من أي نوع. نحن لا نضمن:</p>
              <ul className="list-disc list-inside space-y-2 mr-4 mt-3">
                <li>التوفر المستمر للخدمة</li>
                <li>دقة أو موثوقية المحتوى</li>
                <li>عدم وجود أخطاء أو فيروسات</li>
                <li>أن الخدمة ستلبي احتياجاتك المحددة</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">9. تحديد المسؤولية</h2>
              <p>
                في أقصى الحدود التي يسمح بها القانون، لن نكون مسؤولين عن أي أضرار مباشرة أو غير مباشرة أو خاصة أو عرضية أو تبعية ناتجة عن استخدام أو عدم القدرة على استخدام الخدمة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">10. إنهاء الخدمة</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>يمكنك إنهاء حسابك في أي وقت</li>
                <li>يمكننا تعليق أو إنهاء حسابك لانتهاك الشروط</li>
                <li>عند الإنهاء، قد نحذف بياناتك</li>
                <li>بعض الأحكام تبقى سارية بعد الإنهاء</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">11. التعديلات</h2>
              <p>
                نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سنخطرك بالتغييرات الجوهرية عبر البريد الإلكتروني أو إشعار على الموقع. استمرار استخدامك للخدمة بعد التغييرات يعني موافقتك على الشروط المحدثة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">12. القانون المعمول به</h2>
              <p>
                تخضع هذه الشروط لقوانين دولة الإمارات العربية المتحدة. أي نزاعات ستُحل في محاكم دبي المختصة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">13. معلومات التواصل</h2>
              <p>
                للاستفسارات حول هذه الشروط، يرجى التواصل معنا عبر:
              </p>
              <ul className="list-none space-y-2 mr-4 mt-3">
                <li>البريد الإلكتروني: legal@qrgenerator.com</li>
                <li>أو من خلال صفحة <Link href="/contact" className="text-primary hover:underline">اتصل بنا</Link></li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-secondary mb-4">14. أحكام متفرقة</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>إذا كان أي بند غير قابل للتنفيذ، تبقى باقي البنود سارية</li>
                <li>فشلنا في تطبيق أي حق لا يعني التنازل عنه</li>
                <li>هذه الشروط تشكل الاتفاقية الكاملة بيننا</li>
                <li>لا يجوز تفويض حقوقك دون موافقتنا</li>
              </ul>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                هذه الشروط متوفرة باللغة العربية واللغة الإنجليزية. في حالة وجود تضارب، تسود النسخة العربية.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}