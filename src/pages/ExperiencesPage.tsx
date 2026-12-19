import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { ROUTE_PATHS } from '../data/routes';
import { TRANSLATIONS } from '../data/translations';
import { Link, useRouter } from '../lib/router';

export function ExperiencesPage() {
  const { match } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];

  const experienceImages = [
    '/assets/hotel/exterior/facade-main.jpg',
    '/assets/hotel/exterior/facade-entrance.jpg',
    '/assets/hotel/exterior/facade-balconies.jpg',
    '/assets/hotel/exterior/rooftop-beacon.jpg',
  ];

  return (
    <div className="pt-[68px]">
      <section className="bg-navy text-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: t.common.breadcrumbsHome, to: ROUTE_PATHS.home[locale] },
              { label: t.nav.experiences },
            ]}
          />
          <p className="mt-8 text-xs font-semibold tracking-[0.12em] text-amber-gold-light">
            {t.experiencesPage.kicker}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] max-w-3xl">
            {t.experiencesPage.title}
          </h1>
          <p className="mt-5 text-[17px] leading-relaxed text-white/80 max-w-2xl">
            {t.experiencesPage.lead}
          </p>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-20">
          {t.experiencesPage.items.map((item, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={item.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="h-full min-h-[280px] aspect-[16/10] overflow-hidden bg-navy">
                    <SmartImage
                      src={experienceImages[idx % experienceImages.length]}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-6 flex flex-col justify-center ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-semibold tracking-[0.1em] text-amber-gold-text mb-2">
                    0{idx + 1}. · {item.kicker}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
                    {item.title}
                  </h2>
                  <p className="mt-4 text-[15.5px] leading-[1.75] text-charcoal/85 max-w-[58ch]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}

          <div className="border border-hairline bg-coastal-grey p-8">
            <h3 className="font-serif text-2xl font-semibold text-navy">
              {t.experiencesPage.disclaimerTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted max-w-3xl">
              {t.experiencesPage.disclaimerBody}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to={ROUTE_PATHS.reservations[locale]}
                className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors rounded-sm"
              >
                {t.common.requestReservation}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={ROUTE_PATHS.contact[locale]}
                className="inline-flex items-center gap-2 border border-hairline bg-white px-5 py-3 text-sm font-semibold text-navy hover:border-navy transition-colors rounded-sm"
              >
                {t.nav.contact}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
