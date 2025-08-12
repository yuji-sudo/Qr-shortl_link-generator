import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import QRGenerator from "@/components/QRGenerator";
import QRResults from "@/components/QRResults";
import UpgradeSection from "@/components/UpgradeSection";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import RecentQRCodes from "@/components/RecentQRCodes";
import { Button } from "@/components/ui/button";
import { Crown, QrCode } from "lucide-react";

interface DashboardData {
  quota: {
    dailyUsage: number;
    remainingQuota: number;
    isPremium: boolean;
    premiumCredits: number;
  };
  stats: {
    totalQRs: number;
    totalClicks: number;
    todayUsage: number;
    averageClicks: number;
  };
  recentQRs: Array<{
    id: string;
    code: string;
    originalText: string;
    shortUrl: string;
    clicks: number;
    createdAt: string;
  }>;
}

interface QRResult {
  success: boolean;
  shortUrl: string;
  qrImageUrl: string;
  code: string;
  clicks: number;
  createdAt: string;
  remainingQuota: number;
}

export default function Home() {
  const [qrResult, setQrResult] = useState<QRResult | null>(null);
  const [showUpgrade, setShowUpgrade] = useState(false);

  const { data: dashboardData, refetch: refetchDashboard } = useQuery<DashboardData>({
    queryKey: ['/api/dashboard'],
  });

  const handleQRCreated = (result: QRResult) => {
    setQrResult(result);
    setShowUpgrade(false);
    refetchDashboard();
  };

  const handleQuotaExceeded = () => {
    setShowUpgrade(true);
  };

  const handleUpgradeSuccess = () => {
    setShowUpgrade(false);
    refetchDashboard();
  };

  const remainingQuota = dashboardData?.quota.remainingQuota || 5;
  const maxQuota = dashboardData?.quota.isPremium 
    ? dashboardData.quota.premiumCredits 
    : 5;

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Navigation */}
      <nav className="bg-surface shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-reverse space-x-4">
              <div className="flex items-center">
                <QrCode className="text-primary text-2xl ml-3" />
                <h1 className="text-xl font-semibold text-secondary">QR Generator</h1>
              </div>
            </div>
            <div className="flex items-center space-x-reverse space-x-4">
              <div className="text-sm text-gray-600">
                <span data-testid="quota-display">{remainingQuota}</span> / {maxQuota} مجاناً اليوم
              </div>
              <Link href="/upgrade">
                <Button 
                  className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  data-testid="button-upgrade"
                >
                  <Crown className="w-4 h-4 ml-2" />
                  ترقية الحساب
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <QRGenerator 
            onQRCreated={handleQRCreated} 
            onQuotaExceeded={handleQuotaExceeded}
          />
          <QRResults result={qrResult} />
        </div>

        {showUpgrade && (
          <UpgradeSection 
            onUpgradeSuccess={handleUpgradeSuccess}
            onCancel={() => setShowUpgrade(false)}
          />
        )}

        <AnalyticsDashboard stats={dashboardData?.stats} />
        <RecentQRCodes qrCodes={dashboardData?.recentQRs} />
      </div>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <QrCode className="text-primary text-xl ml-3" />
                <span className="text-lg font-semibold text-secondary">QR Generator</span>
              </div>
              <p className="text-gray-600 text-sm">
                خدمة مولد رموز QR والروابط المختصرة مع تتبع النقرات والإحصائيات المتقدمة.
              </p>
            </div>
            
            <div>
              <h4 className="font-medium text-secondary mb-3">الميزات</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><i className="fas fa-check text-accent ml-2"></i>توليد رموز QR مجاناً</li>
                <li><i className="fas fa-check text-accent ml-2"></i>روابط مختصرة مخصصة</li>
                <li><i className="fas fa-check text-accent ml-2"></i>تتبع النقرات والإحصائيات</li>
                <li><i className="fas fa-check text-accent ml-2"></i>تصدير البيانات</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-secondary mb-3">الدعم</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/help-center" className="hover:text-primary transition-colors" data-testid="link-help-center">مركز المساعدة</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition-colors" data-testid="link-contact">اتصل بنا</Link></li>
                <li><Link href="/support" className="hover:text-primary transition-colors" data-testid="link-support">الدعم الفني</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-primary transition-colors" data-testid="link-privacy">سياسة الخصوصية</Link></li>
                <li><Link href="/terms-of-service" className="hover:text-primary transition-colors" data-testid="link-terms">شروط الاستخدام</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-gray-600">
            <p>&copy; 2024 QR Generator. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
