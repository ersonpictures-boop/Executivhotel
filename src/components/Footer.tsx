import { BrandCrest } from './BrandLogo';
import { getAlternateRoute, ROUTE_PATHS } from '../data/routes';
import { SITE_CONFIG } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';
import { Link, useRouter } from '../lib/router';

export function Footer() {
  const { match } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];

  const ptUrl = getAlternateRoute(match, 'pt');
  const enUrl = getAlternateRoute(match, 'en');

  return (
    <footer className="bg-navy text-white border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to={ROUTE_PATHS.home[locale]} className="inline-flex items-center gap-3">
              <BrandCrest variant="gold" className="h-12 w-12 shrink-0" />
              <div>
                <div className="font-serif text-2xl font-semibold leading-tight text-white">
                  Hotel Executivo
                </div>
                <div className="text-xs text-white/65 tracking-wide">
                  {t.common.starsLabel} · {t.common.locationLabel}
                </div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-3 text-xs text-white/65 pt-1">
              <Link
                to={ptUrl}
                hrefLang="pt"
                className={locale === 'pt' ? 'text-amber-gold-light font-semibold' : 'hover:text-white'}
              >
                Português
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                to={enUrl}
                hrefLang="en"
                className={locale === 'en' ? 'text-amber-gold-light font-semibold' : 'hover:text-white'}
              >
                English
              </Link>
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold tracking-wider text-amber-gold-light">
              {t.footer.navTitle}
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to={ROUTE_PATHS.home[locale]} className="hover:text-white transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to={ROUTE_PATHS.hotel[locale]} className="hover:text-white transition-colors">
                  {t.nav.hotel}
                </Link>
              </li>
              <li>
                <Link to={ROUTE_PATHS.accommodation[locale]} className="hover:text-white transition-colors">
                  {t.nav.accommodation}
                </Link>
              </li>
              <li>
                <Link to={ROUTE_PATHS.experiences[locale]} className="hover:text-white transition-colors">
                  {t.nav.experiences}
                </Link>
              </li>
              <li>
                <Link to={ROUTE_PATHS.gallery[locale]} className="hover:text-white transition-colors">
                  {t.nav.gallery}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacts column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold tracking-wider text-amber-gold-light">
              {t.footer.contactsTitle}
            </h2>
            <address className="not-italic space-y-2.5 text-sm text-white/80">
              <p className="leading-relaxed">
                {locale === 'pt' ? SITE_CONFIG.address.fullPt : SITE_CONFIG.address.fullEn}
              </p>
              <p>
                <a
                  href={SITE_CONFIG.primaryContacts.telephoneHref}
                  className="hover:text-amber-gold-light transition-colors tabular-nums"
                >
                  {SITE_CONFIG.primaryContacts.telephone}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.primaryContacts.emailHref}
                  className="hover:text-amber-gold-light transition-colors"
                >
                  {SITE_CONFIG.primaryContacts.email}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={SITE_CONFIG.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-white/70 underline underline-offset-4 hover:text-amber-gold-light transition-colors"
                >
                  {t.common.openInMaps}
                </a>
              </p>
            </address>
          </div>

          {/* Institutional column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold tracking-wider text-amber-gold-light">
              {t.footer.institutionalTitle}
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to={ROUTE_PATHS.reservations[locale]} className="hover:text-white transition-colors">
                  {t.nav.reserve}
                </Link>
              </li>
              <li>
                <Link to={ROUTE_PATHS.contact[locale]} className="hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link to={ROUTE_PATHS.privacy[locale]} className="hover:text-white transition-colors">
                  {t.common.readPrivacy}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/60">
          <p>{t.footer.copyright}</p>
          <p>
            {t.footer.maintainedBy}{' '}
            <span className="text-white/85 font-medium">{SITE_CONFIG.maintainer.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
