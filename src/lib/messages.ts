import en from "@/messages/en.json";
import es from "@/messages/es.json";
import fr from "@/messages/fr.json";
import de from "@/messages/de.json";
import ar from "@/messages/ar.json";
import type { Locale } from "@/lib/i18n";

export type Messages = typeof en;

const MESSAGES_MAP: Record<Locale, Messages> = {
  en,
  es,
  fr,
  de,
  ar,
};

/**
 * 获取指定语种的全站界面与元数据词典
 */
export function getMessages(locale: Locale): Messages {
  return MESSAGES_MAP[locale] ?? en;
}
