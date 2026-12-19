import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';
import { useRouter } from '../lib/router';

export function WhatsAppFloat() {
  const { match } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];

  const href = buildWhatsAppUrl({ locale });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsappFloatLabel}
      title={t.common.whatsappFloatLabel}
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 sm:h-12 sm:w-auto sm:px-4 items-center justify-center gap-2 rounded-full bg-[#1C6B47] text-white shadow-lg transition-transform duration-150 ease-settle hover:-translate-y-0.5 hover:bg-[#165639]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2} />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
