import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Check, Crown, Star, Zap } from "lucide-react";
import PayPalButton from "./PayPalButton";

interface UpgradeSectionProps {
  onUpgradeSuccess: () => void;
  onCancel: () => void;
}

const plans = [
  {
    id: 'basic',
    name: 'أساسي',
    price: '5',
    credits: '100',
    features: [
      'تتبع النقرات',
      'تخصيص الرابط'
    ]
  },
  {
    id: 'pro',
    name: 'محترف',
    price: '15',
    credits: '500',
    popular: true,
    features: [
      'كل ميزات الأساسي',
      'إحصائيات متقدمة',
      'نطاق مخصص'
    ]
  },
  {
    id: 'enterprise',
    name: 'مؤسسي',
    price: '50',
    credits: 'غير محدود',
    features: [
      'كل الميزات',
      'API access',
      'دعم أولوية'
    ]
  }
];

export default function UpgradeSection({ onUpgradeSuccess, onCancel }: UpgradeSectionProps) {
  const [selectedPlan, setSelectedPlan] = useState('pro');

  const selectedPlanData = plans.find(p => p.id === selectedPlan);

  return (
    <div className="mt-8 bg-gradient-to-r from-warning/10 to-orange-100 border border-warning/20 rounded-xl p-6">
      <div className="flex items-start space-x-reverse space-x-4">
        <div className="flex-shrink-0">
          <AlertTriangle className="text-warning text-xl" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-medium text-secondary mb-2">تم استنفاد الحصة المجانية</h3>
              <p className="text-gray-700 mb-4">لقد استخدمت 5 رموز QR مجانية اليوم. قم بالترقية للحصول على المزيد من الميزات.</p>
            </div>
            <Button 
              variant="ghost" 
              onClick={onCancel}
              className="text-gray-500 hover:text-gray-700"
              data-testid="button-cancel-upgrade"
            >
              ×
            </Button>
          </div>
          
          {/* Plan Selection */}
          <Card className="bg-surface p-4 rounded-lg border border-gray-200 mb-4">
            <CardContent className="p-0">
              <h4 className="font-medium text-secondary mb-3">اختر خطة الترقية</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {plans.map((plan) => (
                  <div 
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors relative ${
                      selectedPlan === plan.id 
                        ? 'border-2 border-primary' 
                        : 'border border-gray-200 hover:border-primary'
                    }`}
                    data-testid={`plan-${plan.id}`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary text-white text-xs px-2 py-1 rounded flex items-center">
                        <Star className="w-3 h-3 ml-1" />
                        الأكثر شعبية
                      </div>
                    )}
                    <div className="text-center">
                      <h5 className="font-medium text-secondary mb-1 flex items-center justify-center">
                        {plan.id === 'basic' && <Crown className="w-4 h-4 ml-1" />}
                        {plan.id === 'pro' && <Star className="w-4 h-4 ml-1" />}
                        {plan.id === 'enterprise' && <Zap className="w-4 h-4 ml-1" />}
                        {plan.name}
                      </h5>
                      <div className="text-2xl font-bold text-primary mb-2">${plan.price}</div>
                      <p className="text-sm text-gray-600 mb-3">{plan.credits} رمز QR شهرياً</p>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center justify-center">
                            <Check className="w-3 h-3 text-accent ml-1" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* PayPal Payment */}
              <div className="max-w-md mx-auto">
                <h5 className="font-medium text-secondary mb-3 text-center">
                  الدفع: ${selectedPlanData?.price} للخطة {selectedPlanData?.name}
                </h5>
                <PayPalButton 
                  amount={selectedPlanData?.price || "15"} 
                  currency="USD" 
                  intent="CAPTURE"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
