import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandCrest } from './BrandLogo';
import { getAlternateRoute, ROUTE_PATHS } from '../data/routes';
import { TRANSLATIONS } from '../data/translations';
import { Link, useRouter } from '../lib/router';

export function Header() {
  const { match } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHeroHome = match.page === 'home';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [match.page, match.locale, match.roomSlug]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const solidHeader = !isHeroHome || scrolled || mobileOpen;

  const navItems = [
    { key: 'hotel' as const, label: t.nav.hotel, to: ROUTE_PATHS.hotel[locale] },
    { key: 'accommodation' as const, label: t.nav.accommodation, to: ROUTE_PATHS.accommodation[locale] },
    { key: 'experiences' as const, label: t.nav.experiences, to: ROUTE_PATHS.experiences[locale] },
    { key: 'gallery' as const, label: t.nav.gallery, to: ROUTE_PATHS.gallery[locale] },
    { key: 'contact' as const, label: t.nav.contact, to: ROUTE_PATHS.contact[locale] },
  ];

  const ptUrl = getAlternateRoute(match, 'pt');
  const enUrl = getAlternateRoute(match, 'en');

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ease-settle ${
        solidHeader
          ? 'bg-navy text-white border-b border-white/10'
          : 'bg-navy/55 backdrop-blur-sm text-white border-b border-white/10'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-amber-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy"
      >
        {locale === 'pt' ? 'Saltar para o conteúdo principal' : 'Skip to main content'}
      </a>

      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark + preserved HE crest */}
        <Link
          to={ROUTE_PATHS.home[locale]}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-white hover:opacity-90 transition-opacity"
        >
          <BrandCrest variant="gold" className="h-9 w-9 shrink-0" />
          <span className="font-serif text-[21px] font-semibold tracking-tight leading-none whitespace-nowrap">
            Hotel Executivo
          </span>
        </Link>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label={locale === 'pt' ? 'Navegação principal' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const active =
              match.page === item.key ||
              (item.key === 'accommodation' && match.page === 'roomDetail');
            return (
              <Link
                key={item.key}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-amber-gold-light'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-amber-gold-light"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language selector + 1 primary CTA */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <div
            className="flex items-center gap-1.5 text-[12.5px] font-medium tracking-wide"
            aria-label={locale === 'pt' ? 'Selecionar idioma' : 'Select language'}
          >
            <Link
              to={ptUrl}
              hrefLang="pt"
              aria-current={locale === 'pt' ? 'true' : undefined}
              className={`px-1 py-0.5 transition-colors whitespace-nowrap shrink-0 ${
                locale === 'pt'
                  ? 'text-amber-gold-light font-semibold'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              PT
            </Link>
            <span className="text-white/30" aria-hidden="true">/</span>
            <Link
              to={enUrl}
              hrefLang="en"
              aria-current={locale === 'en' ? 'true' : undefined}
              className={`px-1 py-0.5 transition-colors whitespace-nowrap shrink-0 ${
                locale === 'en'
                  ? 'text-amber-gold-light font-semibold'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              EN
            </Link>
          </div>

          <Link
            to={ROUTE_PATHS.reservations[locale]}
            className="inline-flex items-center justify-center bg-amber-gold px-5 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-amber-gold-hover rounded-sm"
          >
            {t.nav.reserve}
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-3 shrink-0">
          <Link
            to={locale === 'pt' ? enUrl : ptUrl}
            hrefLang={locale === 'pt' ? 'en' : 'pt'}
            className="px-2 py-1 text-xs font-semibold text-white/90 hover:text-amber-gold-light whitespace-nowrap shrink-0"
            aria-label={locale === 'pt' ? 'Switch to English' : 'Mudar para Português'}
          >
            {locale === 'pt' ? 'EN' : 'PT'}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center text-white hover:bg-white/10 transition-colors rounded-sm"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-white/10 bg-navy px-5 pb-6 pt-4"
        >
          <nav
            aria-label={locale === 'pt' ? 'Navegação móvel' : 'Mobile navigation'}
            className="flex flex-col divide-y divide-white/10"
          >
            <Link
              to={ROUTE_PATHS.home[locale]}
              className={`py-3.5 text-[15px] font-medium ${
                match.page === 'home' ? 'text-amber-gold-light' : 'text-white'
              }`}
            >
              {t.nav.home}
            </Link>
            {navItems.map((item) => {
              const active =
                match.page === item.key ||
                (item.key === 'accommodation' && match.page === 'roomDetail');
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  className={`py-3.5 text-[15px] font-medium ${
                    active ? 'text-amber-gold-light' : 'text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <Link
              to={ROUTE_PATHS.reservations[locale]}
              className="flex h-12 items-center justify-center bg-amber-gold px-5 text-[14px] font-semibold text-white hover:bg-amber-gold-hover transition-colors rounded-sm"
            >
              {t.nav.reserve}
            </Link>
            <div className="flex items-center justify-center gap-4 pt-2 text-sm">
              <Link
                to={ptUrl}
                hrefLang="pt"
                className={locale === 'pt' ? 'text-amber-gold-light font-semibold' : 'text-white/70'}
              >
                Português (PT)
              </Link>
              <span className="text-white/30" aria-hidden="true">·</span>
              <Link
                to={enUrl}
                hrefLang="en"
                className={locale === 'en' ? 'text-amber-gold-light font-semibold' : 'text-white/70'}
              >
                English (EN)
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
