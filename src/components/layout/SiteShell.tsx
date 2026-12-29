import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { QuickInquiryPopover } from "@/components/layout/QuickInquiryPopover";
import GoogleAnalytics from "@/app/components/GoogleAnalytics";
import { getLocaleDir, type Locale } from "@/lib/i18n";

interface SiteShellProps {
  locale: Locale;
  children: React.ReactNode;
}

/**
 * 全站根 HTML 外壳：按当前语种输出合法 lang/dir，加载纯 CSS 滚动进度条与原生 popover="auto" 询盘卡
 */
export function SiteShell({ locale, children }: SiteShellProps) {
  const dir = getLocaleDir(locale);

  return (
    <html lang={locale} dir={dir} className="h-full antialiased dark">
      <body className="flex min-h-full flex-col bg-[#040D18] text-white">
        <div className="scroll-progress-bar" aria-hidden="true" />
        <GoogleAnalytics />
        <Header locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
        <QuickInquiryPopover locale={locale} />
      </body>
    </html>
  );
}
