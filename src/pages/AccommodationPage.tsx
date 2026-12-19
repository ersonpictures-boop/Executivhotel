import { ArrowRight, Check, Info, MessageCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { ROOM_CATEGORIES } from '../data/rooms';
import { getRoomPath, ROUTE_PATHS } from '../data/routes';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';
import { Link, useRouter } from '../lib/router';

export function AccommodationPage() {
  const { match } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];

  return (
    <div className="pt-[68px]">
      <section className="bg-navy text-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: t.common.breadcrumbsHome, to: ROUTE_PATHS.home[locale] },
              { label: t.nav.accommodation },
            ]}
          />
          <p className="mt-8 text-xs font-semibold tracking-[0.12em] text-amber-gold-light">
            {t.accommodationPage.kicker}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] max-w-3xl">
            {t.accommodationPage.title}
          </h1>
          <p className="mt-5 text-[17px] leading-relaxed text-white/80 max-w-2xl">
            {t.accommodationPage.lead}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          {/* Editorial factual transparency note */}
          <div className="mb-14 flex items-start gap-3 border border-hairline bg-coastal-grey p-5 text-sm leading-relaxed text-charcoal/85">
            <Info className="h-5 w-5 text-amber-gold-text shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-navy">{t.accommodationPage.noticeTitle}</p>
              <p className="mt-1 text-slate-muted">{t.accommodationPage.noticeText}</p>
            </div>
          </div>

          <div className="space-y-16">
            {ROOM_CATEGORIES.map((room, idx) => {
              const roomUrl = getRoomPath(locale, room.id);
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={room.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-16 border-b border-hairline last:border-b-0 last:pb-0"
                >
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                    <Link
                      to={roomUrl}
                      className="block h-full min-h-[280px] aspect-[16/10] overflow-hidden bg-navy group"
                    >
                      <SmartImage
                        src={room.heroImage.src}
                        alt={room.heroImage.alt[locale]}
                        className="h-full w-full object-cover transition-transform duration-300 ease-settle group-hover:scale-[1.03]"
                      />
                    </Link>
                  </div>

                  <div className={`lg:col-span-6 flex flex-col justify-center ${reverse ? 'lg:order-1' : ''}`}>
                    <p className="text-xs text-slate-muted mb-2">{room.shortTagline[locale]}</p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight">
                      <Link to={roomUrl} className="hover:text-amber-gold-text transition-colors">
                        {room.name[locale]}
                      </Link>
                    </h2>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-charcoal/85">
                      {room.shortDescription[locale]}
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-charcoal/85">
                      {room.highlights[locale].map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-amber-gold-text shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-xs text-slate-muted">
                      {room.heroImage.caption[locale]}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                      <Link
                        to={roomUrl}
                        className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors rounded-sm whitespace-nowrap"
                      >
                        {t.common.viewDetails}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`${ROUTE_PATHS.reservations[locale]}?room=${room.id}`}
                        className="inline-flex items-center justify-center bg-amber-gold px-5 py-3 text-sm font-semibold text-white hover:bg-amber-gold-hover transition-colors rounded-sm whitespace-nowrap"
                      >
                        {t.common.requestReservation}
                      </Link>
                      <a
                        href={buildWhatsAppUrl({ locale, roomName: room.name[locale] })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-amber-gold-text transition-colors whitespace-nowrap px-2 py-2"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
