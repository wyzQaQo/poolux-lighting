// 多语言路由与 SEO hreflang/canonical 配置（仅限海外目标语种，严禁 zh）

export const LOCALES = ["en", "es", "fr", "de", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const NON_DEFAULT_LOCALES = ["es", "fr", "de", "ar"] as const;
export type NonDefaultLocale = (typeof NON_DEFAULT_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const BASE_URL = "https://100poollight.com";
export const CONTACT_EMAIL = "sales@100poollight.com";
export const WHATSAPP_DISPLAY = "+1 (786) 408-2951";
export const WHATSAPP_TEL = "+1-786-408-2951";
export const WHATSAPP_URL = "https://wa.me/17864082951";

export interface LocaleConfig {
  code: Locale;
  label: string;
  shortLabel: string;
  dir: "ltr" | "rtl";
  ogLocale: string;
}

export const LOCALE_CONFIG: Record<Locale, LocaleConfig> = {
  en: {
    code: "en",
    label: "English",
    shortLabel: "EN",
    dir: "ltr",
    ogLocale: "en_US",
  },
  es: {
    code: "es",
    label: "Español",
    shortLabel: "ES",
    dir: "ltr",
    ogLocale: "es_ES",
  },
  fr: {
    code: "fr",
    label: "Français",
    shortLabel: "FR",
    dir: "ltr",
    ogLocale: "fr_FR",
  },
  de: {
    code: "de",
    label: "Deutsch",
    shortLabel: "DE",
    dir: "ltr",
    ogLocale: "de_DE",
  },
  ar: {
    code: "ar",
    label: "العربية",
    shortLabel: "AR",
    dir: "rtl",
    ogLocale: "ar_AE",
  },
};

/**
 * 校验字符串是否为受支持的站点语种
 */
export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * 校验字符串是否为非默认前缀语种（es / fr / de / ar），用于 [locale] 路由段校验
 */
export function isNonDefaultLocale(value: string): value is NonDefaultLocale {
  return (NON_DEFAULT_LOCALES as readonly string[]).includes(value);
}

/**
 * 获取语种文字方向（阿语返回 rtl，其余返回 ltr）
 */
export function getLocaleDir(locale: Locale): "ltr" | "rtl" {
  return LOCALE_CONFIG[locale].dir;
}

/**
 * 将不含语种前缀的基准路径转换为指定语种路径，保留英文原 URL 兼容
 * @param locale 目标语种
 * @param basePath 以 "/" 开头的基准路径（如 "/" 或 "/products"）
 */
export function localizePath(locale: Locale, basePath: string): string {
  const normalized = basePath.startsWith("/") ? basePath : `/${basePath}`;
  const clean = normalized === "/" ? "/" : normalized.replace(/\/+$/, "");
  if (locale === DEFAULT_LOCALE) {
    return clean;
  }
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/**
 * 从当前浏览器 pathname 解析出语种与基准路径
 */
export function parseLocalePath(pathname: string): {
  locale: Locale;
  basePath: string;
} {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isNonDefaultLocale(segments[0])) {
    const rest = segments.slice(1).join("/");
    return {
      locale: segments[0],
      basePath: rest ? `/${rest}` : "/",
    };
  }
  return {
    locale: DEFAULT_LOCALE,
    basePath: pathname || "/",
  };
}

/**
 * 生成规范绝对 HTTPS URL
 */
export function getAbsoluteUrl(locale: Locale, basePath: string): string {
  const path = localizePath(locale, basePath);
  return path === "/" ? BASE_URL : `${BASE_URL}${path}`;
}

/**
 * 构建完整双向 hreflang（含自引用与 x-default）及自引用绝对 canonical
 */
export function buildAlternates(locale: Locale, basePath: string) {
  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[loc] = getAbsoluteUrl(loc, basePath);
  }
  languages["x-default"] = getAbsoluteUrl(DEFAULT_LOCALE, basePath);

  return {
    canonical: getAbsoluteUrl(locale, basePath),
    languages,
  };
}
