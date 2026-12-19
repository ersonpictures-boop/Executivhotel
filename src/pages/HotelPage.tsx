import { ArrowRight, MapPin } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { ROUTE_PATHS } from '../data/routes';
import { SITE_CONFIG } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';
import { Link, useRouter } from '../lib/router';

export function HotelPage() {
  const { match } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];

  return (
    <div className="pt-[68px]">
      {/* Page Hero */}
      <section className="bg-navy text-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: t.common.breadcrumbsHome, to: ROUTE_PATHS.home[locale] },
              { label: t.nav.hotel },
            ]}
          />
          <p className="mt-8 text-xs font-semibold tracking-[0.12em] text-amber-gold-light">
            {t.hotelPage.kicker}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] max-w-3xl">
            {t.hotelPage.title}
          </h1>
          <p className="mt-5 text-[17px] leading-relaxed text-white/80 max-w-2xl">
            {t.hotelPage.lead}
          </p>
        </div>
      </section>

      {/* Main Architectural Visual */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 -mt-8 lg:-mt-12">
          <div className="aspect-[16/9] lg:aspect-[21/9] overflow-hidden bg-navy">
            <SmartImage
              src="/assets/hotel/exterior/facade-main.jpg"
              alt={
                locale === 'pt'
                  ? 'Fachada completa do Hotel Executivo na Rua Dr. Vieira Machado, Restinga, Lobito'
                  : 'Full exterior facade of Hotel Executivo on Rua Dr. Vieira Machado, Restinga, Lobito'
              }
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Institutional description */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-3xl font-semibold text-navy">
                {t.hotelPage.institutionalTitle}
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-[16px] leading-[1.75] text-charcoal/85 max-w-[68ch]">
              {t.hotelPage.institutionalBody.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <div className="pt-4 flex items-start gap-2.5 text-sm text-navy">
                <MapPin className="h-4 w-4 text-amber-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{locale === 'pt' ? SITE_CONFIG.address.fullPt : SITE_CONFIG.address.fullEn}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Identity */}
      <section className="bg-coastal-grey py-20 lg:py-24 border-y border-hairline">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
                {t.hotelPage.architectureTitle}
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-charcoal/85">
                {t.hotelPage.architectureBody}
              </p>
              <div className="mt-8">
                <Link
                  to={ROUTE_PATHS.gallery[locale]}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-amber-gold-text transition-colors"
                >
                  {t.home.galleryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="aspect-[4/3] sm:aspect-auto overflow-hidden bg-navy">
                <SmartImage
                  src="/assets/hotel/exterior/facade-signage.jpg"
                  alt={
                    locale === 'pt'
                      ? 'Esquina curva da fachada com sinalética vertical EXECUTIVO'
                      : 'Rounded facade corner carrying vertical EXECUTIVO signage'
                  }
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] sm:aspect-auto overflow-hidden bg-navy">
                <SmartImage
                  src="/assets/hotel/exterior/rooftop-beacon.jpg"
                  alt={
                    locale === 'pt'
                      ? 'Estrutura metálica H na cobertura do Hotel Executivo'
                      : 'Rooftop H metallic lattice structure atop Hotel Executivo'
                  }
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hospitality Philosophy */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy mb-12">
            {t.hotelPage.philosophyTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {t.hotelPage.philosophyItems.map((item, idx) => (
              <div key={item.title} className="pt-6 border-t border-hairline">
                <p className="text-xs font-semibold text-amber-gold-text tabular-nums mb-2">
                  0{idx + 1}.
                </p>
                <h3 className="font-serif text-2xl font-semibold text-navy">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-hairline flex flex-wrap items-center gap-4">
            <Link
              to={ROUTE_PATHS.accommodation[locale]}
              className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-sm font-semibold text-white hover:bg-navy-light transition-colors rounded-sm"
            >
              {t.home.roomsViewAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={ROUTE_PATHS.reservations[locale]}
              className="inline-flex items-center gap-2 border border-hairline px-6 py-3.5 text-sm font-semibold text-navy hover:border-navy transition-colors rounded-sm"
            >
              {t.common.requestReservation}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
