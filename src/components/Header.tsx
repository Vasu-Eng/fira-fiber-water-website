import { useState } from 'react';
import { Menu, User, X } from 'lucide-react';
import { FIRA_ASSETS } from '../data/assets';
import { UI_COPY } from '../data/content';
import { Language, PageRoute } from '../types';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  currentPage: PageRoute;
  activeSection: string | null;
  lang: Language;
  hasWaitlistRecord: boolean;
  onLangChange: (lang: Language) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenAccount: () => void;
}

export function Header({
  currentPage,
  activeSection,
  lang,
  hasWaitlistRecord,
  onLangChange,
  onNavigate,
  onOpenAccount,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const copy = UI_COPY[lang].nav;

  const handleNav = (page: PageRoute, sectionId?: string) => {
    setDrawerOpen(false);
    onNavigate(page, sectionId);
  };

  const navLinkClass = (isActive: boolean) =>
    `text-[12px] tracking-[0.06em] uppercase py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
      isActive
        ? 'text-primary font-semibold border-b-2 border-primary'
        : 'text-on-surface-variant font-medium hover:text-primary border-b-2 border-transparent'
    }`;

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-surface/95 backdrop-blur-xl border-b border-surface-container-high/60 shadow-[0_1px_8px_rgba(107,15,46,0.06)] pt-safe">
        <div className="h-16 lg:h-20 max-w-[1280px] mx-auto px-4 lg:px-6 flex items-center justify-between gap-4">
          {/* Brand Zone */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container rounded-lg"
          >
            <SafeImage
              src={FIRA_ASSETS.logo}
              alt="FIRA Fibre Water Logo"
              className="h-9 lg:h-10 w-auto object-contain"
              fallbackVariant="logo"
            />
            <span className="font-display text-lg lg:text-xl font-bold tracking-tight text-primary whitespace-nowrap">
              FIRA
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => handleNav('home', 'how-it-works')}
              className={navLinkClass(currentPage === 'home' && activeSection === 'how-it-works')}
            >
              {copy.howItWorks}
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'ingredients')}
              className={navLinkClass(currentPage === 'home' && activeSection === 'ingredients')}
            >
              {copy.ingredients}
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'faq')}
              className={navLinkClass(currentPage === 'home' && activeSection === 'faq')}
            >
              {copy.faq}
            </button>
            <button
              type="button"
              onClick={() => handleNav('about')}
              className={navLinkClass(currentPage === 'about')}
            >
              {copy.about}
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={navLinkClass(currentPage === 'contact')}
            >
              {copy.contact}
            </button>
          </nav>

          {/* Action Zone */}
          <div className="flex items-center gap-2 lg:gap-4 shrink-0">
            <div className="hidden sm:flex items-center bg-surface-container-low rounded-lg p-1">
              <button
                type="button"
                onClick={() => onLangChange('en')}
                className={`text-[10px] font-semibold tracking-[0.08em] px-2 py-1 rounded transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-surface text-primary shadow-[0_1px_4px_rgba(107,15,46,0.08)]'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLangChange('hi')}
                className={`text-[10px] font-semibold tracking-[0.08em] px-2 py-1 rounded transition-colors cursor-pointer ${
                  lang === 'hi'
                    ? 'bg-surface text-primary shadow-[0_1px_4px_rgba(107,15,46,0.08)]'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                HI
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNav('home', 'waitlist')}
              className="inline-flex items-center justify-center bg-primary-container text-on-primary text-[11px] lg:text-[12px] font-semibold tracking-[0.06em] uppercase px-3.5 lg:px-6 h-10 lg:h-auto lg:py-2.5 rounded-lg hover:bg-primary transition-colors fira-cta-shadow whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.joinWaitlist}
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Open waitlist reservation pass"
              className="relative w-9 h-9 lg:w-8 lg:h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 hover:bg-primary-container transition-colors cursor-pointer"
            >
              <User className="w-4 h-4" />
              {hasWaitlistRecord && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-secondary ring-2 ring-surface"
                  aria-label="Reservation active"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-primary hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-on-surface/30 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <nav
            aria-label="Mobile menu"
            className="fixed top-16 left-0 right-0 bg-surface border-b border-surface-container-high shadow-xl p-5 flex flex-col gap-2 animate-fira-in"
          >
            {[
              { label: copy.howItWorks, page: 'home' as PageRoute, section: 'how-it-works' },
              { label: copy.ingredients, page: 'home' as PageRoute, section: 'ingredients' },
              { label: copy.faq, page: 'home' as PageRoute, section: 'faq' },
              { label: copy.about, page: 'about' as PageRoute, section: undefined },
              { label: copy.contact, page: 'contact' as PageRoute, section: undefined },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.page, item.section)}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-primary hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}

            <div className="pt-3 mt-2 border-t border-surface-container-high flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium">Language</span>
              <div className="flex items-center bg-surface-container-low rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => onLangChange('en')}
                  className={`text-xs font-semibold px-3 py-1.5 rounded transition-colors cursor-pointer ${
                    lang === 'en' ? 'bg-surface text-primary shadow-sm' : 'text-on-surface-variant'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onLangChange('hi')}
                  className={`text-xs font-semibold px-3 py-1.5 rounded transition-colors cursor-pointer ${
                    lang === 'hi' ? 'bg-surface text-primary shadow-sm' : 'text-on-surface-variant'
                  }`}
                >
                  HI
                </button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
