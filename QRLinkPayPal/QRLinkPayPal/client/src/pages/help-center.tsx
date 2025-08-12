import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ChevronDown, ChevronUp, HelpCircle, Search } from "lucide-react";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "كيف أنشئ رمز QR؟",
    answer: "يمكنك إنشاء رمز QR بسهولة من خلال الذهاب إلى الصفحة الرئيسية، إدخال النص أو الرابط في المربع المخصص، ثم الضغط على زر 'إنشاء رمز QR'. سيتم إنشاء الرمز والرابط المختصر فوراً.",
    category: "الاستخدام الأساسي"
  },
  {
    id: 2,
    question: "هل يمكنني تخصيص النطاق الخاص بي؟",
    answer: "نعم، يمكنك تخصيص النطاق في الخيارات الإضافية عند إنشاء رمز QR. ادخل النطاق المطلوب في حقل 'نطاق مخصص' وسيتم استخدامه في الرابط المختصر.",
    category: "الميزات المتقدمة"
  },
  {
    id: 3,
    question: "كم عدد رموز QR التي يمكنني إنشاؤها؟",
    answer: "يمكن للمستخدمين المجانيين إنشاء 5 رموز QR يومياً. بعد الاشتراك الشهري، يمكنك إنشاء عدد غير محدود من رموز QR مع ميزات إضافية مثل الإحصائيات المتقدمة.",
    category: "الحدود والقيود"
  },
  {
    id: 4,
    question: "كيف يمكنني تتبع النقرات على رموز QR؟",
    answer: "جميع رموز QR تأتي مع إحصائيات تتبع النقرات. يمكنك رؤية عدد النقرات في لوحة التحكم أو في صفحة النتائج بعد إنشاء الرمز مباشرة.",
    category: "التحليلات"
  },
  {
    id: 5,
    question: "ما هي أنواع الملفات المدعومة؟",
    answer: "يمكنك إنشاء رموز QR لأي نص أو رابط. الخدمة تدعم الروابط، النصوص، أرقام الهواتف، عناوين البريد الإلكتروني، وأي محتوى نصي آخر بحد أقصى 2000 حرف.",
    category: "الاستخدام الأساسي"
  },
  {
    id: 6,
    question: "هل يمكنني تحديد تاريخ انتهاء صلاحية للرابط؟",
    answer: "نعم، يمكنك تحديد تاريخ انتهاء صلاحية اختياري عند إنشاء رمز QR. بعد هذا التاريخ، سيتوقف الرابط المختصر عن العمل.",
    category: "الميزات المتقدمة"
  },
  {
    id: 7,
    question: "كيف أقوم بتحميل رمز QR؟",
    answer: "بعد إنشاء رمز QR، اضغط على زر 'تحميل QR' في صفحة النتائج. سيتم تحميل صورة PNG عالية الجودة للرمز يمكنك استخدامها في أي مكان.",
    category: "الاستخدام الأساسي"
  },
  {
    id: 8,
    question: "ما هي تكلفة الاشتراك الشهري؟",
    answer: "الاشتراك الشهري يبدأ من 5 دولارات للباقة الأساسية. يتيح لك الاشتراك إنشاء عدد غير محدود من رموز QR مع ميزات متقدمة مثل الإحصائيات التفصيلية والنطاقات المخصصة.",
    category: "الاشتراك والدفع"
  },
  {
    id: 9,
    question: "هل بياناتي آمنة؟",
    answer: "نعم، نحن نحافظ على خصوصية وأمان بياناتك. جميع البيانات محمية بتشفير SSL، ولا نشارك معلوماتك مع أطراف ثالثة. يمكنك مراجعة سياسة الخصوصية لمزيد من التفاصيل.",
    category: "الأمان والخصوصية"
  },
  {
    id: 10,
    question: "كيف يمكنني إلغاء الاشتراك؟",
    answer: "يمكنك إلغاء الاشتراك في أي وقت من خلال لوحة التحكم في PayPal. سيستمر الاشتراك حتى نهاية الفترة المدفوعة ثم يتم إيقافه تلقائياً.",
    category: "الاشتراك والدفع"
  }
];

const categories = Array.from(new Set(faqData.map(item => item.category)));

export default function HelpCenter() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const filteredFAQs = faqData.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "الكل" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
            <h1 className="text-xl font-bold text-secondary">مركز المساعدة</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-secondary mb-4">مركز المساعدة</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            ابحث عن إجابات للأسئلة الشائعة حول استخدام موقع QR Generator
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="ابحث في الأسئلة والأجوبة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10 pl-4 py-3 w-full"
              data-testid="input-search"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === "الكل" ? "default" : "outline"}
              onClick={() => setSelectedCategory("الكل")}
              className="text-sm"
              data-testid="button-category-all"
            >
              الكل
            </Button>
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="text-sm"
                data-testid={`button-category-${category}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQs.length === 0 ? (
            <Card className="bg-surface rounded-xl shadow-sm border border-gray-200">
              <CardContent className="p-8 text-center">
                <p className="text-gray-600">لم يتم العثور على نتائج للبحث الحالي</p>
              </CardContent>
            </Card>
          ) : (
            filteredFAQs.map((item) => (
              <Card key={item.id} className="bg-surface rounded-xl shadow-sm border border-gray-200">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full p-6 text-right flex justify-between items-center hover:bg-gray-50 transition-colors"
                    data-testid={`button-faq-${item.id}`}
                  >
                    <div>
                      <h3 className="text-lg font-medium text-secondary mb-1">{item.question}</h3>
                      <span className="text-sm text-primary bg-primary/10 px-2 py-1 rounded-full">
                        {item.category}
                      </span>
                    </div>
                    {openItems.includes(item.id) ? (
                      <ChevronUp className="w-5 h-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    )}
                  </button>
                  {openItems.includes(item.id) && (
                    <div className="px-6 pb-6 border-t border-gray-100">
                      <p className="text-gray-700 leading-relaxed pt-4" data-testid={`text-answer-${item.id}`}>
                        {item.answer}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Contact Support */}
        <div className="mt-12">
          <Card className="bg-gradient-to-r from-primary/10 to-blue-50 border border-primary/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-medium text-secondary mb-4">لم تجد ما تبحث عنه؟</h3>
              <p className="text-gray-700 mb-6">تواصل مع فريق الدعم الفني للحصول على مساعدة شخصية</p>
              <Link href="/support">
                <Button className="bg-primary hover:bg-primary/90 text-white" data-testid="button-contact-support">
                  تواصل مع الدعم
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}