import Providers from '@/components/layout/providers';
import { Toaster } from '@/components/ui/sonner';
import { fontVariables } from '@/components/themes/font.config';
import { DEFAULT_THEME } from '@/components/themes/theme.config';
import { MetaThemeColorSync } from '@/components/themes/meta-theme-color-sync';
import { ThemeCookieScript } from '@/components/themes/theme-cookie-script';
import ThemeProvider from '@/components/themes/theme-provider';
import { cn } from '@/lib/utils';
import { BRAND_FOOTER_DESCRIPTION, BRAND_SITE_NAME } from '@/config/brand';
import { crawlAbsoluteUrl } from '@/lib/seo/absolute-url';
import { getPublicSiteSettings } from '@/lib/public/site-data';
import { buildFaviconMetadataIcons } from '@/lib/site-favicon';
import { normalizeSiteVerificationToken } from '@/lib/site-verification';
import type { Metadata, Viewport } from 'next';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import '@/styles/globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSiteSettings();
  const { analytics } = settings;
  const googleVerification = normalizeSiteVerificationToken(analytics.googleSiteVerification);
  const bingVerification = normalizeSiteVerificationToken(analytics.bingSiteVerification);
  const siteUrl = crawlAbsoluteUrl('/');

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${BRAND_SITE_NAME} | ${settings.companyName}`,
      template: `%s | ${settings.companyName}`
    },
    description: settings.description || BRAND_FOOTER_DESCRIPTION,
    icons: buildFaviconMetadataIcons(settings.faviconUrl, {
      cacheKey: settings.faviconVersion
    }),
    openGraph: settings.ogImage ? { images: [settings.ogImage] } : undefined,
    verification:
      googleVerification || bingVerification
        ? {
            google: googleVerification ?? undefined,
            other: bingVerification ? { 'msvalidate.01': bingVerification } : undefined
          }
        : undefined
  };
}

export async function generateViewport(): Promise<Viewport> {
  const settings = await getPublicSiteSettings();
  return {
    themeColor: settings.themeColor ?? '#5D2411'
  };
}

const THEME_PROVIDER_PROPS = {
  attribute: 'class' as const,
  defaultTheme: 'system',
  enableSystem: true,
  disableTransitionOnChange: true,
  enableColorScheme: true,
  storage: 'local' as const
};

export default function SiteDocument({
  children,
  head,
  locale = 'en'
}: {
  children: React.ReactNode;
  head?: React.ReactNode;
  locale?: string;
}) {
  return (
    <html lang={locale} suppressHydrationWarning data-theme={DEFAULT_THEME}>
      {/* App Router root document. The Pages Router's next/head cannot render this tag. */}
      {/* oxlint-disable-next-line next/no-head-element */}
      <head>{head}</head>
      <body
        className={cn(
          'bg-background overflow-x-clip overscroll-none font-sans antialiased',
          fontVariables
        )}
      >
        <ThemeCookieScript />
        <NuqsAdapter>
          <ThemeProvider {...THEME_PROVIDER_PROPS}>
            <MetaThemeColorSync />
            <Providers activeThemeValue={DEFAULT_THEME}>
              <Toaster />
              {children}
            </Providers>
          </ThemeProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}

export function DefaultDocument({ children }: { children: React.ReactNode }) {
  return <SiteDocument>{children}</SiteDocument>;
}
