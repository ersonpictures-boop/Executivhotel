import { Breadcrumbs } from '../components/Breadcrumbs';
import { ROUTE_PATHS } from '../data/routes';
import { TRANSLATIONS } from '../data/translations';
import { useRouter } from '../lib/router';

export function PrivacyPage() {
  const { match } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];

  return (
    <div className="pt-[68px]">
      <section className="bg-navy text-white py-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: t.common.breadcrumbsHome, to: ROUTE_PATHS.home[locale] },
              { label: t.common.readPrivacy },
            ]}
          />
          <p className="mt-7 text-xs font-semibold tracking-[0.12em] text-amber-gold-light">
            {t.privacyPage.kicker}
          </p>
          <h1 className="mt-2 font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-semibold leading-[1.1] max-w-2xl">
            {t.privacyPage.title}
          </h1>
          <p className="mt-3 text-xs text-white/65">{t.privacyPage.updated}</p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10">
          {t.privacyPage.sections.map((sec) => (
            <div key={sec.heading} className="pb-8 border-b border-hairline last:border-b-0">
              <h2 className="font-serif text-2xl font-semibold text-navy mb-3">
                {sec.heading}
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-charcoal/85">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
