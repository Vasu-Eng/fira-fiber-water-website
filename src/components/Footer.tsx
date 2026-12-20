import { BadgeCheck } from 'lucide-react';
import { FIRA_ASSETS } from '../data/assets';
import { UI_COPY } from '../data/content';
import { Language, LegalDocType, PageRoute } from '../types';
import { SafeImage } from './SafeImage';

interface FooterProps {
  lang: Language;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ lang, onNavigate, onOpenLegal }: FooterProps) {
  const copy = UI_COPY[lang].footer;

  return (
    <footer className="w-full bg-surface border-t border-surface-container-high/60 pb-20 lg:pb-0">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-surface-container-high/60">
          <div className="md:col-span-5 flex flex-col items-start gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 cursor-pointer"
            >
              <SafeImage
                src={FIRA_ASSETS.logo}
                alt="FIRA Fibre Water Logo"
                className="h-10 w-auto object-contain"
                fallbackVariant="logo"
              />
              <span className="font-display text-xl font-bold tracking-tight text-primary">
                FIRA
              </span>
            </button>
            <p className="text-[15px] leading-6 text-on-surface-variant max-w-sm">
              {copy.tagline}
            </p>
            <a
              className="text-[12px] font-semibold tracking-[0.06em] text-secondary hover:underline pt-1"
              href="mailto:hello@fira.co.in"
            >
              hello@fira.co.in
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant mb-1">
              {copy.quickLinks}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('home', 'how-it-works')}
              className="text-left text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'ingredients')}
              className="text-left text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Ingredients &amp; Purity
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'faq')}
              className="text-left text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Frequently Asked
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="text-left text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Our Vision
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-left text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Support &amp; Inquiries
            </button>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3 items-start md:items-end">
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant">
              {copy.follow}
            </span>
            <div className="flex items-center gap-2 text-[13px] text-on-surface-variant">
              <span>@firawater</span>
              <span aria-hidden="true" className="text-outline-variant">·</span>
              <span>#DrinkFIRA</span>
            </div>
            <div className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low border border-surface-container-high rounded text-on-surface-variant text-[10px] font-semibold tracking-[0.06em]">
              <BadgeCheck className="w-4 h-4 text-secondary shrink-0" />
              <span className="tabular-nums">FSSAI Lic. No. 10020011000842</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-on-surface-variant text-[13px]">
          <span>{copy.copyright}</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
