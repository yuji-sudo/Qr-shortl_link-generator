import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, Copy, Trash2, QrCode } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QRCode {
  id: string;
  code: string;
  originalText: string;
  shortUrl: string;
  clicks: number;
  createdAt: string;
}

interface RecentQRCodesProps {
  qrCodes?: QRCode[];
}

export default function RecentQRCodes({ qrCodes }: RecentQRCodesProps) {
  const { toast } = useToast();

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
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
  };

  const handleDownload = (code: string) => {
    const link = document.createElement('a');
    link.href = `/api/qr/${code}`;
    link.download = `qr-${code}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "تم التحميل!",
      description: "تم تحميل رمز QR",
    });
  };

  const handleExportCSV = () => {
    window.open('/api/export-csv', '_blank');
    toast({
      title: "تم التصدير!",
      description: "تم تصدير البيانات كملف CSV",
    });
  };

  const formatRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "منذ أقل من ساعة";
    if (diffInHours < 24) return `منذ ${diffInHours} ساعة`;
    if (diffInHours < 48) return "أمس";
    return date.toLocaleDateString('ar-SA');
  };

  if (!qrCodes || qrCodes.length === 0) return null;

  return (
    <Card className="mt-8 bg-surface rounded-xl shadow-sm border border-gray-200">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-secondary">رموز QR الأخيرة</h3>
          <Button 
            onClick={handleExportCSV}
            variant="ghost"
            className="text-primary hover:text-blue-700 text-sm font-medium"
            data-testid="button-export-csv"
          >
            <Download className="w-4 h-4 ml-1" />
            تصدير CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">الرابط المختصر</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">المحتوى الأصلي</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">النقرات</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">تاريخ الإنشاء</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {qrCodes.map((qr) => (
                <tr key={qr.id} className="border-b border-gray-100 hover:bg-gray-50" data-testid={`row-qr-${qr.id}`}>
                  <td className="py-4 px-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gray-100 rounded border mr-3 flex items-center justify-center">
                        <QrCode className="text-gray-500 text-xs w-3 h-3" />
                      </div>
                      <span 
                        className="text-sm text-primary hover:underline cursor-pointer"
                        onClick={() => window.open(qr.shortUrl, '_blank')}
                        data-testid={`link-short-${qr.id}`}
                      >
                        {qr.shortUrl.replace('https://', '').replace('http://', '')}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-700 max-w-xs truncate" data-testid={`text-original-${qr.id}`}>
                    {qr.originalText}
                  </td>
                  <td className="py-4 px-4">
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full" data-testid={`text-clicks-${qr.id}`}>
                      {qr.clicks}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600" data-testid={`text-date-${qr.id}`}>
                    {formatRelativeTime(qr.createdAt)}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex space-x-reverse space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDownload(qr.code)}
                        className="text-primary hover:text-blue-700 text-sm p-1"
                        data-testid={`button-download-${qr.id}`}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(qr.shortUrl)}
                        className="text-gray-500 hover:text-gray-700 text-sm p-1"
                        data-testid={`button-copy-${qr.id}`}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-700 text-sm p-1"
                        data-testid={`button-delete-${qr.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
