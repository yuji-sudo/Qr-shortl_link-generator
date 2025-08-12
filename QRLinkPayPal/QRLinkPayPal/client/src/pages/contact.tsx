import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Send, Loader2, Mail, MapPin, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast({
        title: "خطأ",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive",
      });
      return;
    }

    if (!email.includes('@')) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال بريد إلكتروني صحيح",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiRequest("POST", "/api/contact", {
        name,
        email,
        message,
      });

      const result = await response.json();
      
      if (result.success) {
        toast({
          title: "تم الإرسال بنجاح!",
          description: "تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.",
        });
        // Clear form
        setName("");
        setEmail("");
        setMessage("");
      } else {
        throw new Error(result.error || "فشل في إرسال الرسالة");
      }
    } catch (error: any) {
      console.error("Error sending contact message:", error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.",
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
            <h1 className="text-xl font-bold text-secondary">اتصل بنا</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-secondary mb-4">اتصل بنا</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            نحن نقدر آراءكم واقتراحاتكم. تواصلوا معنا وسنكون سعداء للاستماع إليكم.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="bg-surface rounded-xl shadow-sm border border-gray-200">
              <CardHeader>
                <CardTitle className="text-2xl text-secondary">أرسل لنا رسالة</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="block text-sm font-medium text-secondary mb-2">
                        الاسم الكامل *
                      </Label>
                      <Input 
                        type="text" 
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="أدخل اسمك الكامل"
                        className="w-full"
                        data-testid="input-name"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="block text-sm font-medium text-secondary mb-2">
                        البريد الإلكتروني *
                      </Label>
                      <Input 
                        type="email" 
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="أدخل بريدك الإلكتروني"
                        className="w-full"
                        data-testid="input-email"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message" className="block text-sm font-medium text-secondary mb-2">
                      الرسالة *
                    </Label>
                    <Textarea 
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="اكتب رسالتك هنا..."
                      className="w-full resize-none"
                      rows={8}
                      data-testid="input-message"
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-primary hover:bg-primary/90 text-white"
                    data-testid="button-send"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin ml-2" />
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 ml-2" />
                        إرسال الرسالة
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="bg-surface rounded-xl shadow-sm border border-gray-200">
              <CardHeader>
                <CardTitle className="text-xl text-secondary">معلومات الاتصال</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-reverse space-x-4">
                  <div className="flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-secondary mb-1">البريد الإلكتروني</h3>
                    <p className="text-gray-600">support@qrgenerator.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-reverse space-x-4">
                  <div className="flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-secondary mb-1">أوقات العمل</h3>
                    <p className="text-gray-600">الأحد - الخميس: 9 صباحاً - 6 مساءً</p>
                    <p className="text-gray-600">الجمعة - السبت: مغلق</p>
                  </div>
                </div>

                <div className="flex items-start space-x-reverse space-x-4">
                  <div className="flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-secondary mb-1">المنطقة الزمنية</h3>
                    <p className="text-gray-600">توقيت الشرق الأوسط (GMT+3)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-primary/10 to-blue-50 border border-primary/20">
              <CardContent className="pt-6">
                <h3 className="font-medium text-secondary mb-3">تواصل سريع</h3>
                <p className="text-gray-700 mb-4 text-sm">
                  للاستفسارات السريعة، يمكنك أيضاً زيارة مركز المساعدة للحصول على إجابات فورية.
                </p>
                <Link href="/help-center">
                  <Button variant="outline" size="sm" className="w-full" data-testid="button-help-center">
                    مركز المساعدة
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-surface rounded-xl shadow-sm border border-gray-200">
              <CardContent className="pt-6">
                <h3 className="font-medium text-secondary mb-3">أنواع الاستفسارات</h3>
                <ul className="text-gray-600 space-y-2 text-sm">
                  <li>• الشراكات التجارية</li>
                  <li>• طلبات الميزات الجديدة</li>
                  <li>• الملاحظات والاقتراحات</li>
                  <li>• الاستفسارات العامة</li>
                  <li>• التقارير الأمنية</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}