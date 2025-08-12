import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Check, Crown, Zap, Star, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  monthlyPrice: number;
  features: string[];
  popular?: boolean;
  icon: React.ReactNode;
}

const plans: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: 'أساسي',
    price: '2',
    monthlyPrice: 2,
    icon: <Zap className="w-6 h-6" />,
    features: [
      '100 رمز QR شهرياً',
      'تتبع النقرات الأساسي', 
      'روابط مختصرة مخصصة',
      'دعم البريد الإلكتروني',
      'تصدير الصور بجودة عالية'
    ]
  },
  {
    id: 'pro',
    name: 'محترف',
    price: '5',
    monthlyPrice: 5,
    popular: true,
    icon: <Star className="w-6 h-6" />,
    features: [
      '500 رمز QR شهرياً',
      'تحليلات متقدمة ومفصلة',
      'نطاقات مخصصة',
      'تخصيص تصميم رموز QR',
      'API للمطورين',
      'دعم أولوية',
      'تصدير مجمع للبيانات'
    ]
  },
  {
    id: 'enterprise',
    name: 'مؤسسي',
    price: '10',
    monthlyPrice: 10,
    icon: <Crown className="w-6 h-6" />,
    features: [
      'رموز QR غير محدودة',
      'لوحة تحكم شاملة',
      'عدة نطاقات مخصصة',
      'فريق متعدد المستخدمين',
      'تكامل مع الأنظمة الخارجية',
      'تقارير مخصصة',
      'دعم مخصص 24/7',
      'SLA مضمون 99.9%'
    ]
  }
];

export default function Upgrade() {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (planId: string) => {
    const plan = plans.find(p => p.id === planId);
    if (!plan) return;

    setIsLoading(true);

    try {
      // Create PayPal subscription
      const response = await fetch('/api/paypal/subscription/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          planId: planId,
          amount: plan.monthlyPrice.toString(),
          currency: 'USD'
        }),
      });

      const result = await response.json();

      if (result.success && result.approvalUrl) {
        // Redirect to PayPal for approval
        window.location.href = result.approvalUrl;
      } else {
        throw new Error(result.error || 'فشل في إنشاء الاشتراك');
      }
    } catch (error: any) {
      console.error('Subscription error:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إنشاء الاشتراك. يرجى المحاولة مرة أخرى.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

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
            <h1 className="text-xl font-bold text-secondary">ترقية الحساب</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <Crown className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-secondary mb-4">اختر خطة الاشتراك المناسبة</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            احصل على ميزات متقدمة وإمكانيات غير محدودة مع خطط الاشتراك الشهري
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan) => (
            <Card 
              key={plan.id} 
              className={`relative bg-surface rounded-xl shadow-sm border transition-all duration-200 hover:shadow-lg ${
                plan.popular 
                  ? 'border-primary ring-2 ring-primary/20 scale-105' 
                  : 'border-gray-200 hover:border-primary/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                    الأكثر شعبية
                  </div>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${
                  plan.popular ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
                }`}>
                  {plan.icon}
                </div>
                <CardTitle className="text-2xl text-secondary mb-2">{plan.name}</CardTitle>
                <div className="flex items-baseline justify-center space-x-reverse space-x-1">
                  <span className="text-4xl font-bold text-secondary">${plan.price}</span>
                  <span className="text-gray-600">/شهرياً</span>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-reverse space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={isLoading}
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-primary hover:bg-primary/90 text-white' 
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                  }`}
                  data-testid={`button-subscribe-${plan.id}`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin ml-2" />
                      جاري المعالجة...
                    </>
                  ) : (
                    `اشتراك في ${plan.name}`
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Comparison */}
        <div className="bg-surface rounded-xl shadow-sm border border-gray-200 p-8 mb-12">
          <h2 className="text-2xl font-bold text-secondary mb-6 text-center">مقارنة الميزات</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-right py-4 px-4 font-medium text-secondary">الميزة</th>
                  <th className="text-center py-4 px-4 font-medium text-secondary">أساسي</th>
                  <th className="text-center py-4 px-4 font-medium text-secondary">محترف</th>
                  <th className="text-center py-4 px-4 font-medium text-secondary">مؤسسي</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-700">عدد رموز QR الشهرية</td>
                  <td className="text-center py-3 px-4">100</td>
                  <td className="text-center py-3 px-4">500</td>
                  <td className="text-center py-3 px-4">غير محدود</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-700">تتبع النقرات</td>
                  <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-700">النطاقات المخصصة</td>
                  <td className="text-center py-3 px-4">-</td>
                  <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-700">API للمطورين</td>
                  <td className="text-center py-3 px-4">-</td>
                  <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-700">فريق متعدد المستخدمين</td>
                  <td className="text-center py-3 px-4">-</td>
                  <td className="text-center py-3 px-4">-</td>
                  <td className="text-center py-3 px-4"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-gray-700">الدعم الفني</td>
                  <td className="text-center py-3 px-4">بريد إلكتروني</td>
                  <td className="text-center py-3 px-4">أولوية</td>
                  <td className="text-center py-3 px-4">24/7 مخصص</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gradient-to-r from-primary/10 to-blue-50 border border-primary/20 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-secondary mb-6 text-center">أسئلة شائعة حول الاشتراك</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-secondary mb-2">متى يتم تجديد الاشتراك؟</h3>
              <p className="text-gray-700 text-sm">يتم تجديد الاشتراك تلقائياً كل شهر في نفس تاريخ الاشتراك الأولي.</p>
            </div>
            
            <div>
              <h3 className="font-medium text-secondary mb-2">هل يمكنني إلغاء الاشتراك؟</h3>
              <p className="text-gray-700 text-sm">نعم، يمكنك إلغاء الاشتراك في أي وقت من خلال حسابك في PayPal.</p>
            </div>
            
            <div>
              <h3 className="font-medium text-secondary mb-2">هل يمكنني ترقية أو تخفيض الخطة؟</h3>
              <p className="text-gray-700 text-sm">نعم، يمكنك تغيير خطتك في أي وقت مع تطبيق التعديل في الدورة التالية.</p>
            </div>
            
            <div>
              <h3 className="font-medium text-secondary mb-2">ماذا يحدث إذا تجاوزت الحد المسموح؟</h3>
              <p className="text-gray-700 text-sm">سيتم تقييد الاستخدام حتى تجديد الاشتراك أو الترقية لخطة أعلى.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}