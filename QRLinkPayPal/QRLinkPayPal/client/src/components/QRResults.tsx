import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Download, Copy, QrCode, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QRResult {
  success: boolean;
  shortUrl: string;
  qrImageUrl: string;
  code: string;
  clicks: number;
  createdAt: string;
  remainingQuota: number;
}

interface QRResultsProps {
  result: QRResult | null;
}

export default function QRResults({ result }: QRResultsProps) {
  const { toast } = useToast();

  const handleCopyLink = async () => {
    if (result?.shortUrl) {
      try {
        await navigator.clipboard.writeText(result.shortUrl);
        toast({
          title: "تم النسخ!",
          description: "تم نسخ الرابط إلى الحافظة",
        });
      } catch (error) {
        toast({
          title: "خطأ",
          description: "فشل في نسخ الرابط",
          variant: "destructive",
        });
      }
    }
  };

  const handleDownloadQR = () => {
    if (result?.qrImageUrl) {
      const link = document.createElement('a');
      link.href = result.qrImageUrl;
      link.download = `qr-${result.code}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "تم التحميل!",
        description: "تم تحميل رمز QR",
      });
    }
  };

  const handleShare = (platform: string) => {
    if (!result?.shortUrl) return;

    const text = `تحقق من هذا الرابط: ${result.shortUrl}`;
    let url = '';

    switch (platform) {
      case 'whatsapp':
        url = `https://wa.me/?text=${encodeURIComponent(text)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        break;
      case 'email':
        url = `mailto:?subject=رابط مشارك&body=${encodeURIComponent(text)}`;
        break;
    }

    if (url) {
      window.open(url, '_blank');
    }
  };

  return (
    <Card className="bg-surface rounded-xl shadow-sm border border-gray-200">
      <CardContent className="p-6">
        {!result ? (
          <div className="text-center py-12">
            <QrCode className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">سيظهر رمز QR والرابط المختصر هنا بعد الإنشاء</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-medium text-secondary mb-4">رمز QR والرابط المختصر</h3>
              
              {/* QR Code Display */}
              <div className="bg-white p-4 rounded-lg border border-gray-200 inline-block mb-4">
                <img 
                  src={result.qrImageUrl} 
                  alt="QR Code"
                  className="w-48 h-48"
                  data-testid="img-qr-code"
                />
              </div>

              {/* Download QR Button */}
              <div className="mb-6">
                <Button 
                  onClick={handleDownloadQR}
                  className="bg-accent text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                  data-testid="button-download"
                >
                  <Download className="w-4 h-4 ml-2" />
                  تحميل رمز QR
                </Button>
              </div>
            </div>

            {/* Short Link */}
            <div className="space-y-3">
              <Label className="block text-sm font-medium text-secondary">الرابط المختصر</Label>
              <div className="flex gap-2">
                <Input 
                  type="text" 
                  value={result.shortUrl}
                  readOnly
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:outline-none"
                  data-testid="input-short-url"
                />
                <Button 
                  onClick={handleCopyLink}
                  className="bg-gray-100 hover:bg-gray-200 text-secondary px-4 py-3 rounded-lg transition-colors"
                  data-testid="button-copy"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-semibold text-primary" data-testid="text-clicks">
                  {result.clicks}
                </div>
                <div className="text-sm text-gray-600">النقرات</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600" data-testid="text-created-date">
                  {new Date(result.createdAt).toLocaleDateString('ar-SA')}
                </div>
                <div className="text-sm text-gray-600">تاريخ الإنشاء</div>
              </div>
            </div>

            {/* Share Options */}
            <div className="pt-4 border-t border-gray-200">
              <Label className="block text-sm font-medium text-secondary mb-3">مشاركة</Label>
              <div className="flex gap-2">
                <Button 
                  onClick={() => handleShare('whatsapp')}
                  className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                  data-testid="button-share-whatsapp"
                >
                  <Share2 className="w-4 h-4 ml-2" />
                  واتساب
                </Button>
                <Button 
                  onClick={() => handleShare('twitter')}
                  className="flex-1 bg-blue-400 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-500 transition-colors"
                  data-testid="button-share-twitter"
                >
                  <Share2 className="w-4 h-4 ml-2" />
                  تويتر
                </Button>
                <Button 
                  onClick={() => handleShare('email')}
                  className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors"
                  data-testid="button-share-email"
                >
                  <Share2 className="w-4 h-4 ml-2" />
                  إيميل
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
