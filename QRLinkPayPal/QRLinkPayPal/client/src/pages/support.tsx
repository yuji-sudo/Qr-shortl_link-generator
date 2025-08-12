import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Send, Loader2, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";

export default function Support() {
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
      const response = await apiRequest("POST", "/api/support", {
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
      console.error("Error sending support message:", error);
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
            <h1 className="text-xl font-bold text-secondary">الدعم الفني</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <MessageSquare className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-secondary mb-4">الدعم الفني</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            نحن هنا لمساعدتك. أرسل لنا رسالة وسنتواصل معك في أقرب وقت ممكن.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <Card className="bg-surface rounded-xl shadow-sm border border-gray-200">
            <CardHeader>
              <CardTitle className="text-2xl text-secondary">أرسل رسالة</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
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
                    rows={6}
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

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="bg-surface rounded-xl shadow-sm border border-gray-200">
              <CardHeader>
                <CardTitle className="text-xl text-secondary">معلومات التواصل</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-medium text-secondary mb-2">أوقات الاستجابة</h3>
                  <p className="text-gray-600">نتواصل معك خلال 24 ساعة من استلام الرسالة</p>
                </div>
                <div>
                  <h3 className="font-medium text-secondary mb-2">أنواع المساعدة</h3>
                  <ul className="text-gray-600 space-y-1">
                    <li>• مشاكل تقنية في الموقع</li>
                    <li>• أسئلة حول الاستخدام</li>
                    <li>• مشاكل في الدفع أو الاشتراك</li>
                    <li>• اقتراحات وتحسينات</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-primary/10 to-blue-50 border border-primary/20">
              <CardContent className="pt-6">
                <h3 className="font-medium text-secondary mb-2">نصائح سريعة</h3>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• اذكر نوع المتصفح ونظام التشغيل</li>
                  <li>• أرفق لقطة شاشة إذا كان هناك خطأ</li>
                  <li>• اذكر الخطوات التي قمت بها قبل حدوث المشكلة</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}