import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface QRGeneratorProps {
  onQRCreated: (result: any) => void;
  onQuotaExceeded: () => void;
}

export default function QRGenerator({ onQRCreated, onQuotaExceeded }: QRGeneratorProps) {
  const [text, setText] = useState("");
  const [customDomain, setCustomDomain] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!text.trim()) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال نص أو رابط",
        variant: "destructive",
      });
      return;
    }

    if (text.length > 2000) {
      toast({
        title: "خطأ",
        description: "النص طويل جداً، الحد الأقصى 2000 حرف",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiRequest("POST", "/api/create", {
        originalText: text,
        customDomain: customDomain || undefined,
        expiryDate: expiryDate || undefined,
      });

      const result = await response.json();
      
      if (result.success) {
        onQRCreated(result);
        toast({
          title: "تم بنجاح!",
          description: "تم إنشاء رمز QR والرابط المختصر",
        });
        // Clear form
        setText("");
        setCustomDomain("");
        setExpiryDate("");
      } else {
        throw new Error(result.error || "فشل في إنشاء رمز QR");
      }
    } catch (error: any) {
      console.error("Error creating QR:", error);
      
      if (error.message.includes("429") || error.message.includes("Quota exceeded")) {
        onQuotaExceeded();
        toast({
          title: "تم استنفاد الحصة",
          description: "لقد استخدمت الحصة المجانية اليوم. قم بالترقية للمزيد.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "خطأ",
          description: "حدث خطأ أثناء إنشاء رمز QR. يرجى المحاولة مرة أخرى.",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-surface rounded-xl shadow-sm border border-gray-200">
      <CardContent className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-secondary mb-2">إنشاء رمز QR ورابط مختصر</h2>
          <p className="text-gray-600 text-sm">أدخل النص أو الرابط لإنشاء رمز QR ورابط مختصر</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="text-input" className="block text-sm font-medium text-secondary mb-2">
              النص أو الرابط
            </Label>
            <Textarea 
              id="text-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="أدخل النص أو الرابط هنا..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              rows={4}
              data-testid="input-text"
            />
          </div>

          <div>
            <Label className="block text-sm font-medium text-secondary mb-3">خيارات إضافية</Label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="custom-domain" className="block text-xs text-gray-600 mb-1">نطاق مخصص (اختياري)</Label>
                <Input 
                  type="text" 
                  id="custom-domain"
                  value={customDomain}
                  onChange={(e) => setCustomDomain(e.target.value)}
                  placeholder="mydomain.com"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                  data-testid="input-custom-domain"
                />
              </div>
              <div>
                <Label htmlFor="expiry-date" className="block text-xs text-gray-600 mb-1">تاريخ انتهاء الصلاحية</Label>
                <Input 
                  type="date" 
                  id="expiry-date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                  data-testid="input-expiry-date"
                />
              </div>
            </div>
          </div>

          <Button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-primary text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors flex items-center justify-center"
            data-testid="button-submit"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 ml-2 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 ml-2" />
            )}
            {isLoading ? "جاري الإنشاء..." : "إنشاء رمز QR ورابط مختصر"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
