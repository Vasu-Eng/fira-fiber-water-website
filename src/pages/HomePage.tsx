import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Droplet,
  Droplets,
  Gift,
  Info,
  Leaf,
  MapPin,
  MinusCircle,
  Utensils,
} from 'lucide-react';
import { FIRA_ASSETS } from '../data/assets';
import { FAQ_ITEMS, NUTRITION_ROWS, UI_COPY } from '../data/content';
import { Language, PageRoute, WaitlistRecord } from '../types';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  lang: Language;
  waitlistRecord: WaitlistRecord | null;
  waitlistCount: number;
  onSubmitWaitlist: (data: Omit<WaitlistRecord, 'submittedAt' | 'reservationCode'>) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function HomePage({
  lang,
  waitlistRecord,
  waitlistCount,
  onSubmitWaitlist,
  onNavigate,
}: HomePageProps) {
  const copy = UI_COPY[lang];
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  // Waitlist form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [consent, setConsent] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);

  const handleWaitlistSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (cleanedPhone.length !== 10) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!city) {
      setFormError('Please select your delivery city.');
      return;
    }
    if (!consent) {
      setFormError('Please agree to receive pre-order availability updates.');
      return;
    }
    setFormError(null);
    onSubmitWaitlist({
      name: name.trim(),
      email: email.trim(),
      phone: cleanedPhone,
      city,
      consent,
    });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col w-full animate-fira-in">
      {/* Top Subtle Announcement Bar */}
      <section className="w-full bg-surface-container-low py-2 px-4 lg:px-6 border-b border-surface-container-high/50">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.06em] text-on-surface-variant">
          <div className="flex items-center gap-2">
            <span className="uppercase text-on-secondary-container font-bold">
              {copy.announcement.phase}
            </span>
            <span className="hidden md:inline text-outline-variant" aria-hidden="true">·</span>
            <span className="hidden md:inline">{copy.announcement.batch}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">{copy.announcement.study}</span>
            <button
              type="button"
              onClick={() => scrollTo('waitlist')}
              className="text-primary font-semibold hover:underline cursor-pointer whitespace-nowrap"
            >
              {copy.announcement.reserve}
            </button>
          </div>
        </div>
      </section>

      {/* 1. Hero Section */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-surface via-surface-container-soft/60 to-surface py-8 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-7 flex flex-col items-start gap-4 lg:gap-5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
              <Droplet className="w-3.5 h-3.5 text-secondary shrink-0" />
              <span>{copy.hero.kicker}</span>
            </span>

            <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[56px] font-bold tracking-[-0.03em] text-primary leading-[1.1]">
              {copy.hero.titleLine1}
              <br className="hidden sm:inline" /> {copy.hero.titleLine2}
            </h1>

            <p className="text-[15px] lg:text-[18px] leading-[1.6] text-on-surface-variant max-w-xl">
              {copy.hero.subtitle}
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => scrollTo('waitlist')}
                className="inline-flex items-center justify-center gap-2 bg-primary-container text-on-primary text-[12px] font-semibold uppercase tracking-[0.06em] px-8 py-3.5 rounded-lg hover:bg-primary transition-colors fira-cta-shadow cursor-pointer whitespace-nowrap"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('how-it-works')}
                className="inline-flex items-center justify-center gap-2 bg-surface text-primary text-[12px] font-semibold uppercase tracking-[0.06em] px-6 py-3.5 rounded-lg hover:bg-surface-container-low transition-colors shadow-sm border border-outline-variant/50 cursor-pointer whitespace-nowrap"
              >
                <span>{copy.hero.secondaryCta}</span>
                <BookOpen className="w-4 h-4" />
              </button>
            </div>

            {/* Launch Note & Cities */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1 text-[13px] text-on-surface-variant">
              <div className="flex items-center gap-1.5 text-primary-container font-semibold">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{copy.hero.launchCities}</span>
              </div>
              <span className="hidden sm:inline text-outline-variant" aria-hidden="true">·</span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
                {copy.hero.comingSoon}
              </span>
            </div>

            {/* Metric Strip */}
            <div className="grid grid-cols-3 gap-3 lg:gap-4 w-full max-w-xl pt-3">
              <div className="flex flex-col p-3.5 rounded-xl bg-surface-container-low fira-card-shadow">
                <span className="font-display text-[22px] lg:text-[26px] font-bold text-primary tabular-nums leading-tight">
                  7.5<span className="text-[16px] lg:text-[20px] font-semibold text-on-secondary-container">g</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-on-surface-variant mt-1">
                  {copy.hero.stat1Label}
                </span>
              </div>
              <div className="flex flex-col p-3.5 rounded-xl bg-surface-container-low fira-card-shadow">
                <span className="font-display text-[22px] lg:text-[26px] font-bold text-primary tabular-nums leading-tight">
                  0<span className="text-[16px] lg:text-[20px] font-semibold text-on-secondary-container">g</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-on-surface-variant mt-1">
                  {copy.hero.stat2Label}
                </span>
              </div>
              <div className="flex flex-col p-3.5 rounded-xl bg-surface-container-low fira-card-shadow">
                <span className="font-display text-[22px] lg:text-[26px] font-bold text-primary tabular-nums leading-tight">
                  100<span className="text-[16px] lg:text-[20px] font-semibold text-on-secondary-container">%</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-on-surface-variant mt-1">
                  {copy.hero.stat3Label}
                </span>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-4 lg:pt-0">
            <div className="absolute w-72 h-72 rounded-full bg-secondary-fixed/50 blur-3xl -z-10 pointer-events-none" />
            <div className="relative w-full max-w-[380px] rounded-xl bg-surface p-4 shadow-xl border border-surface-container-low flex flex-col items-center">
              <div className="w-full rounded-lg overflow-hidden bg-surface-container-soft flex items-center justify-center min-h-[320px]">
                <SafeImage
                  src={FIRA_ASSETS.heroBottle}
                  alt="FIRA 500ml Functional Soluble Fibre Water Bottle"
                  className="w-full h-auto max-h-[440px] object-contain drop-shadow-md select-none"
                  fallbackLabel="FIRA 500ml Soluble Fibre Water"
                />
              </div>

              {/* Floating Metric 1 */}
              <div className="absolute -top-3 -right-2 sm:-right-3 bg-surface/95 backdrop-blur-md rounded-lg p-2.5 shadow-md flex items-center gap-2 border border-surface-container-low">
                <div className="w-7 h-7 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-primary tabular-nums">{copy.hero.badge1Title}</p>
                  <p className="text-[10px] text-on-surface-variant">{copy.hero.badge1Sub}</p>
                </div>
              </div>

              {/* Floating Metric 2 */}
              <div className="absolute bottom-10 -left-2 sm:-left-3 bg-surface/95 backdrop-blur-md rounded-lg p-2.5 shadow-md flex items-center gap-2 border border-surface-container-low">
                <div className="w-7 h-7 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-container shrink-0">
                  <Droplets className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-primary">{copy.hero.badge2Title}</p>
                  <p className="text-[10px] text-on-surface-variant">{copy.hero.badge2Sub}</p>
                </div>
              </div>

              {/* Micro spec */}
              <div className="w-full mt-3 pt-2 flex items-center justify-between text-on-surface-variant text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.06em] gap-2">
                <span className="truncate">{copy.hero.microLeft}</span>
                <span className="shrink-0 tabular-nums">{copy.hero.microMid}</span>
                <span className="truncate text-right">{copy.hero.microRight}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Key Benefit Cards */}
      <section className="w-full py-10 lg:py-14 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
              {copy.benefits.kicker}
            </span>
            <h2 className="font-display text-[28px] lg:text-[32px] font-bold tracking-[-0.02em] text-primary mt-1">
              {copy.benefits.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            <div className="flex flex-col p-6 rounded-xl bg-surface-container-low transition-colors hover:bg-surface-container-high/60 fira-card-shadow">
              <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-on-secondary-container mb-4 shadow-sm">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container mb-1">
                Functional Volume
              </span>
              <h3 className="font-display text-[20px] font-semibold text-primary mb-2">
                Source of Fibre
              </h3>
              <p className="text-[15px] leading-6 text-on-surface-variant">
                7.5g of soluble corn-derived resistant dextrin per bottle, effortlessly filling roughly 25–30% of an adult's daily fibre requirement.
              </p>
            </div>

            <div className="flex flex-col p-6 rounded-xl bg-surface-container-low transition-colors hover:bg-surface-container-high/60 fira-card-shadow">
              <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-on-secondary-container mb-4 shadow-sm">
                <MinusCircle className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container mb-1">
                Pure Composition
              </span>
              <h3 className="font-display text-[20px] font-semibold text-primary mb-2">
                Zero Sugar
              </h3>
              <p className="text-[15px] leading-6 text-on-surface-variant">
                Zero table sugar, zero stevia, zero artificial sweeteners, and zero synthetic flavours. No syrupy residues or artificial glycemic spikes.
              </p>
            </div>

            <div className="flex flex-col p-6 rounded-xl bg-surface-container-low transition-colors hover:bg-surface-container-high/60 fira-card-shadow">
              <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-on-secondary-container mb-4 shadow-sm">
                <Droplets className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container mb-1">
                True Discretion
              </span>
              <h3 className="font-display text-[20px] font-semibold text-primary mb-2">
                Tastes Like Water
              </h3>
              <p className="text-[15px] leading-6 text-on-surface-variant">
                Completely clear with no viscosity or chalky mouthfeel. You drink it exactly as you would plain packaged drinking water.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works & Lifestyle Meal Pairing */}
      <section className="w-full py-10 lg:py-14 bg-surface-container-low/50 scroll-mt-20" id="how-it-works">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
            <div className="max-w-xl">
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
                {copy.steps.kicker}
              </span>
              <h2 className="font-display text-[28px] lg:text-[32px] font-bold tracking-[-0.02em] text-primary mt-1">
                {copy.steps.title}
              </h2>
              <p className="text-[15px] leading-6 text-on-surface-variant mt-2">
                {copy.steps.subtitle}
              </p>
            </div>
            <div className="text-[12px] text-on-surface-variant px-4 py-2 bg-surface rounded-lg shadow-sm border border-surface-container-high/50 shrink-0">
              {copy.steps.dailyRecLabel}{' '}
              <strong className="text-primary font-semibold">{copy.steps.dailyRecValue}</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 3 Step Cards */}
            <div className="lg:col-span-6 flex flex-col gap-4 justify-between">
              {[
                {
                  num: '1',
                  title: 'Pick up a bottle',
                  desc: 'Keep a chilled 500ml bottle on your desk, in your commuter bag, or right by your dining table. Ready to sip straight from the cap.',
                },
                {
                  num: '2',
                  title: 'Drink it with a meal',
                  desc: 'Best enjoyed during lunch or dinner alongside your standard dal-rice, roti-subzi, or weekend grain bowl. Soluble fibre dissolves cleanly in the gastrointestinal flow.',
                },
                {
                  num: '3',
                  title: 'Make it your daily habit',
                  desc: 'Consistent intake of gentle prebiotic resistant dextrin supports balanced microbiome nourishment without sudden gut friction.',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex gap-4 p-5 lg:p-6 rounded-xl bg-surface fira-card-shadow flex-1"
                >
                  <div className="w-9 h-9 shrink-0 rounded-full bg-surface-container-low flex items-center justify-center font-display text-[18px] font-bold text-primary tabular-nums">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="font-display text-[18px] lg:text-[20px] font-semibold text-primary">
                      {step.title}
                    </h3>
                    <p className="text-[14px] lg:text-[15px] leading-6 text-on-surface-variant mt-1">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Meal Pairing Lifestyle Visual */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="rounded-xl overflow-hidden bg-surface shadow-md border border-surface-container-high/40 flex flex-col h-full">
                <div className="flex-1 bg-surface-container-soft min-h-[260px] flex items-center justify-center overflow-hidden">
                  <SafeImage
                    src={FIRA_ASSETS.thaliComparison}
                    alt="Side-by-side comparison of ordinary water vs FIRA Fibre Water with an Indian thali meal"
                    className="w-full h-full object-cover"
                    fallbackLabel="FIRA Lunch Thali Pairing"
                  />
                </div>
                <div className="p-4 lg:p-5 bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-[16px] font-semibold text-primary">
                      Lunch Thali Pairing
                    </p>
                    <p className="text-[13px] text-on-surface-variant">
                      Neutral mouthfeel balances spices, lentils, and bread.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-on-secondary-container whitespace-nowrap shrink-0">
                    <Utensils className="w-3.5 h-3.5 text-secondary" />
                    Optimal with Meal
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. What's Inside & Nutrition Facts */}
      <section className="w-full py-10 lg:py-14 bg-surface scroll-mt-20" id="ingredients">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Ingredients */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
                {copy.nutrition.kicker}
              </span>
              <h2 className="font-display text-[28px] lg:text-[32px] font-bold tracking-[-0.02em] text-primary leading-tight">
                {copy.nutrition.titleLine1}
                <br />
                {copy.nutrition.titleLine2}
              </h2>
              <p className="text-[15px] leading-6 text-on-surface-variant">
                {copy.nutrition.subtitle}
              </p>

              <div className="flex flex-col gap-3 mt-1">
                <div className="p-4 rounded-xl bg-surface-container-low flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-surface flex items-center justify-center text-on-secondary-container shrink-0 font-display font-bold text-sm tabular-nums shadow-sm">
                    01
                  </div>
                  <div>
                    <h4 className="font-display text-[16px] font-semibold text-primary">
                      Purified Drinking Water
                    </h4>
                    <p className="text-[13px] leading-5 text-on-surface-variant mt-0.5">
                      Micro-filtered and remineralized for crisp, silky neutrality.
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-surface flex items-center justify-center text-on-secondary-container shrink-0 font-display font-bold text-sm tabular-nums shadow-sm">
                    02
                  </div>
                  <div>
                    <h4 className="font-display text-[16px] font-semibold text-primary">
                      Dietary Fibre (Resistant Dextrin from Corn)
                    </h4>
                    <p className="text-[13px] leading-5 text-on-surface-variant mt-0.5">
                      Non-GMO, water-soluble prebiotic fibre that withstands digestion to nourish natural microflora.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low flex items-start gap-3 mt-1">
                <Info className="w-5 h-5 text-on-secondary-container shrink-0 mt-0.5" />
                <p className="text-[13px] leading-5 text-on-surface">
                  <strong className="font-semibold text-primary">{copy.nutrition.advisoryLabel}</strong>{' '}
                  {copy.nutrition.advisoryText}
                </p>
              </div>
            </div>

            {/* Right: FSSAI Nutrition Table */}
            <div className="lg:col-span-6 bg-surface p-5 lg:p-6 rounded-xl shadow-md border border-surface-container-high/60 flex flex-col">
              <div className="flex items-start justify-between gap-4 pb-4 mb-2 border-b border-surface-container-low">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant">
                    {copy.nutrition.tableKicker}
                  </span>
                  <h3 className="font-display text-[22px] lg:text-[24px] font-bold text-primary mt-0.5">
                    {copy.nutrition.tableTitle}
                  </h3>
                </div>
                <span className="text-[10px] font-semibold text-primary uppercase tracking-[0.06em] shrink-0 pt-1">
                  {copy.nutrition.standardServe}
                </span>
              </div>

              <div className="grid grid-cols-12 py-2 px-3 text-[10px] font-semibold uppercase tracking-[0.06em] text-on-surface-variant bg-surface-container-low rounded-lg mb-1">
                <div className="col-span-6">{copy.nutrition.paramCol}</div>
                <div className="col-span-3 text-right">{copy.nutrition.per100Col}</div>
                <div className="col-span-3 text-right">{copy.nutrition.per500Col}</div>
              </div>

              <div className="flex flex-col text-[13px] tabular-nums">
                {NUTRITION_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className={`grid grid-cols-12 py-2.5 px-3 rounded-lg transition-colors ${
                      row.highlight
                        ? 'bg-surface-container-low font-semibold text-primary my-0.5'
                        : 'hover:bg-surface-container-soft'
                    } ${row.indent ? 'pl-7 text-on-surface-variant' : ''}`}
                  >
                    <div className={`col-span-6 ${!row.indent ? 'font-semibold text-primary' : ''}`}>
                      {lang === 'hi' ? row.labelHi : row.label}
                    </div>
                    <div
                      className={`col-span-3 text-right ${
                        row.highlight ? 'text-on-secondary-container font-semibold' : 'text-on-surface-variant'
                      }`}
                    >
                      {row.per100}
                    </div>
                    <div
                      className={`col-span-3 text-right ${
                        row.highlight
                          ? 'text-on-secondary-container font-bold'
                          : row.indent
                            ? 'text-on-surface-variant'
                            : 'font-semibold text-primary'
                      }`}
                    >
                      {row.per500}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-surface-container-low text-on-surface-variant text-[10px] font-semibold tracking-[0.04em] flex items-center justify-between gap-2">
                <span>Non-therapeutic dietary supplement.</span>
                <span className="tabular-nums">Shelf Life: 6 Months</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Fibre Educational Section */}
      <section className="w-full py-10 lg:py-14 bg-surface-container-low/40">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
              {copy.whyFibre.kicker}
            </span>
            <h2 className="font-display text-[28px] lg:text-[32px] font-bold tracking-[-0.02em] text-primary mt-1">
              {copy.whyFibre.title}
            </h2>
            <p className="text-[15px] leading-6 text-on-surface-variant mt-2">
              {copy.whyFibre.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {/* Pillar 1 */}
            <div className="bg-surface p-6 rounded-xl fira-card-shadow flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
                  Dietary Reality
                </span>
                <h3 className="font-display text-[20px] font-semibold text-primary mt-1 mb-2 tabular-nums">
                  12g–15g Gap
                </h3>
                <p className="text-[14px] lg:text-[15px] leading-6 text-on-surface-variant">
                  Indian Council of Medical Research (ICMR) recommends 25g–30g of daily dietary fibre for adults. The average modern urban diet falls short by nearly 15 grams each day.
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-surface-container-low">
                <div className="flex justify-between text-[11px] font-semibold text-on-surface-variant mb-1.5 tabular-nums">
                  <span>Avg Urban Intake: 13g</span>
                  <span>ICMR Goal: 30g</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden flex">
                  <div className="h-full bg-secondary" style={{ width: '43%' }} />
                  <div className="h-full bg-primary-container" style={{ width: '25%' }} />
                </div>
                <p className="text-[11px] font-semibold text-primary-container mt-1.5 tabular-nums">
                  +7.5g added by 1 bottle of FIRA
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-surface p-6 rounded-xl fira-card-shadow flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
                  Resistant Dextrin
                </span>
                <h3 className="font-display text-[20px] font-semibold text-primary mt-1 mb-2">
                  Gentle Prebiotic
                </h3>
                <p className="text-[14px] lg:text-[15px] leading-6 text-on-surface-variant">
                  Unlike insoluble psyllium husk or wheat bran which swell up aggressively, resistant dextrin dissolves entirely in water and ferments smoothly in the colon without excessive gas.
                </p>
              </div>
              <div className="mt-6 p-3.5 bg-surface-container-low rounded-lg">
                <p className="text-[11px] font-semibold text-primary">Digestion Profile</p>
                <p className="text-[12px] text-on-surface-variant mt-0.5 leading-5">
                  Zero thick gelatinous sludge. Absorbed alongside standard meal hydration fluids.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-surface p-6 rounded-xl fira-card-shadow flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
                  Zero Sugar Burden
                </span>
                <h3 className="font-display text-[20px] font-semibold text-primary mt-1 mb-2">
                  Clean Calorie Footprint
                </h3>
                <p className="text-[14px] lg:text-[15px] leading-6 text-on-surface-variant">
                  Gummies, fibre bars, and powdered drink mixes often sneak in 8–18g of carbohydrates, sucrose, or sugar alcohols. FIRA stays completely pure: 0g sugars, zero afterburn.
                </p>
              </div>
              <div className="mt-6 p-3.5 bg-surface-container-low rounded-lg">
                <p className="text-[11px] font-semibold text-primary">Glycemic Neutral</p>
                <p className="text-[12px] text-on-surface-variant mt-0.5 leading-5">
                  Safe to pair alongside regular diabetic and ketogenic dietary routines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Made in India • Japanese Inspiration */}
      <section className="w-full py-10 lg:py-14 bg-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="inline-flex items-center gap-1.5 text-on-secondary-container text-[11px] font-semibold uppercase tracking-[0.08em]">
              <BadgeCheck className="w-4 h-4 text-secondary" />
              <span>{copy.origin.kicker}</span>
            </div>
            <h2 className="font-display text-[28px] lg:text-[32px] font-bold tracking-[-0.02em] text-primary leading-tight">
              {copy.origin.titleLine1}
              <br />
              {copy.origin.titleLine2}
            </h2>
            <p className="text-[15px] leading-6 text-on-surface-variant">
              In Japan, functional hydration (known under <em>FOSHU</em> or <em>Tokuho</em>) has been a daily lifestyle staple for decades—subtle, flavourless functional waters consumed alongside ramen, soba, or rice sets to maintain natural equilibrium.
            </p>
            <p className="text-[15px] leading-6 text-on-surface-variant">
              We brought this exact mastery to India: sourcing premium grade soluble dextrin, testing cold-clarity dissolution in high-grade facilities, and manufacturing proudly in Gujarat to serve modern urban professionals across India.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-surface shadow-sm">
                <p className="font-display text-[18px] font-semibold text-primary">Tokuho</p>
                <p className="text-[11px] text-on-surface-variant mt-0.5">Japanese functional heritage</p>
              </div>
              <div className="p-4 rounded-xl bg-surface shadow-sm">
                <p className="font-display text-[18px] font-semibold text-primary">Gujarat</p>
                <p className="text-[11px] text-on-surface-variant mt-0.5">Sterile bottling facility</p>
              </div>
              <div className="p-4 rounded-xl bg-surface shadow-sm">
                <p className="font-display text-[18px] font-semibold text-primary">FSSAI</p>
                <p className="text-[11px] text-on-surface-variant mt-0.5">Safety compliant standards</p>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:text-primary-container transition-colors cursor-pointer"
              >
                <span>Read the full FIRA story</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-surface p-6 rounded-xl shadow-md flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-surface-container-low">
                <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-[0.06em]">
                  Quality Manifest
                </span>
                <span className="text-[11px] font-semibold text-primary-container">
                  100% Vegan
                </span>
              </div>
              <div className="space-y-2.5 text-[13px]">
                <div className="flex justify-between gap-4 py-1">
                  <span className="text-on-surface-variant">Solvent Purity</span>
                  <span className="font-semibold text-primary text-right">Reverse Osmosis + UV</span>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <span className="text-on-surface-variant">Fibre Source</span>
                  <span className="font-semibold text-primary text-right">Non-GMO Corn Dextrin</span>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <span className="text-on-surface-variant">Packaging Material</span>
                  <span className="font-semibold text-primary text-right tabular-nums">100% Recyclable PET (500ml)</span>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <span className="text-on-surface-variant">Sensory Residue</span>
                  <span className="font-semibold text-primary text-right">Nil / Clear Crisp</span>
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-surface-container-low flex items-center gap-3 text-on-surface-variant text-[11px] font-medium">
                <Award className="w-5 h-5 text-secondary shrink-0" />
                <span>Batch Tested for Complete Microbial &amp; Heavy Metal Safety</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Pre-Launch Traction & City Rollout */}
      <section className="w-full py-10 lg:py-14 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
            {copy.traction.kicker}
          </span>
          <h2 className="font-display text-[28px] lg:text-[32px] font-bold tracking-[-0.02em] text-primary mt-1 max-w-3xl mx-auto">
            {copy.traction.title}
          </h2>

          <div className="mt-6 inline-flex flex-col sm:flex-row items-center gap-4 px-6 py-4 bg-surface-container-low rounded-xl fira-card-shadow">
            <span className="font-display text-[28px] font-bold text-primary tracking-tight tabular-nums">
              {waitlistCount.toLocaleString()}
            </span>
            <div className="h-6 w-px bg-outline-variant hidden sm:block" />
            <p className="text-[14px] text-on-surface-variant sm:text-left max-w-sm">
              {copy.traction.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mt-7 text-[13px]">
            <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
              <Check className="w-4 h-4 text-secondary" />
              Ahmedabad (Launch Hub)
            </span>
            <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
              <Check className="w-4 h-4 text-secondary" />
              Mumbai
            </span>
            <span className="inline-flex items-center gap-1.5 text-on-surface-variant">
              <Clock className="w-4 h-4" />
              Bengaluru
            </span>
            <span className="inline-flex items-center gap-1.5 text-on-surface-variant">
              <Clock className="w-4 h-4" />
              Delhi NCR
            </span>
            <span className="inline-flex items-center gap-1.5 text-on-surface-variant">
              <Clock className="w-4 h-4" />
              Pune &amp; Hyderabad
            </span>
          </div>
        </div>
      </section>

      {/* 8. Interactive Waitlist Form */}
      <section className="w-full py-10 lg:py-14 bg-surface-container-low/50 scroll-mt-20" id="waitlist">
        <div className="max-w-[800px] mx-auto px-4 lg:px-6">
          <div className="bg-surface rounded-xl p-6 lg:p-10 shadow-xl border border-surface-container-high/50 flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
                  {copy.waitlist.kicker}
                </span>
                <h2 className="font-display text-[26px] lg:text-[32px] font-bold tracking-[-0.02em] text-primary mt-0.5">
                  {copy.waitlist.title}
                </h2>
              </div>
              <div className="inline-flex items-center gap-1.5 text-primary-container text-[11px] font-semibold shrink-0">
                <Gift className="w-4 h-4" />
                <span>{copy.waitlist.perk}</span>
              </div>
            </div>

            <p className="text-[15px] leading-6 text-on-surface-variant">
              {copy.waitlist.subtitle}
            </p>

            {waitlistRecord ? (
              <div className="flex flex-col items-center justify-center text-center p-6 lg:p-8 rounded-xl bg-surface-container-low animate-fira-in">
                <div className="w-12 h-12 rounded-full bg-primary-container/15 text-primary-container flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-display text-[22px] font-bold text-primary">
                  {copy.waitlist.successTitle}
                </h3>
                <p className="text-[14px] text-on-surface-variant max-w-md mt-2 leading-relaxed">
                  {copy.waitlist.successDesc}
                </p>
                <div className="mt-4 pt-4 border-t border-outline-variant/40 flex flex-wrap items-center justify-center gap-4 text-xs text-primary">
                  <span>
                    Pass ID: <strong className="font-mono tabular-nums">{waitlistRecord.reservationCode}</strong>
                  </span>
                  <span aria-hidden="true" className="text-outline-variant">·</span>
                  <span>City: <strong>{waitlistRecord.city}</strong></span>
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-4 mt-1" onSubmit={handleWaitlistSubmit} noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary"
                      htmlFor="waitlist-name"
                    >
                      Full Name *
                    </label>
                    <input
                      id="waitlist-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Mehta"
                      className="w-full h-11 px-4 bg-surface-container-low rounded-lg text-primary text-[15px] placeholder:text-outline border border-transparent focus:border-secondary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary"
                      htmlFor="waitlist-email"
                    >
                      Email Address *
                    </label>
                    <input
                      id="waitlist-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@domain.com"
                      className="w-full h-11 px-4 bg-surface-container-low rounded-lg text-primary text-[15px] placeholder:text-outline border border-transparent focus:border-secondary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary"
                      htmlFor="waitlist-phone"
                    >
                      Mobile Number *
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3.5 bg-surface-container-high text-primary text-[12px] font-semibold rounded-l-lg tabular-nums">
                        +91
                      </span>
                      <input
                        id="waitlist-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98765 43210"
                        className="w-full h-11 px-4 bg-surface-container-low rounded-r-lg text-primary text-[15px] placeholder:text-outline border border-transparent focus:border-secondary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all tabular-nums"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary"
                      htmlFor="waitlist-city"
                    >
                      Delivery City *
                    </label>
                    <select
                      id="waitlist-city"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full h-11 px-4 bg-surface-container-low rounded-lg text-primary text-[15px] border border-transparent focus:border-secondary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all cursor-pointer"
                    >
                      <option value="">Select your city</option>
                      <option value="Ahmedabad">Ahmedabad (Tier 1 Priority)</option>
                      <option value="Mumbai">Mumbai (Tier 1 Priority)</option>
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Pune">Pune</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Other">Other City</option>
                    </select>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded accent-primary-container cursor-pointer shrink-0"
                  />
                  <span className="text-[13px] leading-5 text-on-surface-variant">
                    Notify me via WhatsApp / Email the instant pre-orders unlock with my free 3-day sample allotment.
                  </span>
                </label>

                {formError && (
                  <p role="alert" className="text-[13px] text-error font-medium">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-12 mt-1 bg-primary-container text-on-primary text-[12px] font-semibold uppercase tracking-[0.06em] rounded-lg hover:bg-primary transition-colors fira-cta-shadow flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{copy.waitlist.submit}</span>
                  <BadgeCheck className="w-4 h-4" />
                </button>

                <p className="text-center text-[11px] text-on-surface-variant">
                  By joining, you agree to our respectful communication pledge. Unsubscribe with 1 click anytime.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 9. FAQ Accordion */}
      <section className="w-full py-10 lg:py-14 bg-surface scroll-mt-20" id="faq">
        <div className="max-w-[880px] mx-auto px-4 lg:px-6">
          <div className="text-center mb-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
              {copy.faq.kicker}
            </span>
            <h2 className="font-display text-[28px] lg:text-[32px] font-bold tracking-[-0.02em] text-primary mt-1">
              {copy.faq.title}
            </h2>
            <p className="text-[15px] text-on-surface-variant mt-1">
              {copy.faq.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-surface-container-low/50 rounded-xl border border-surface-container-high/50 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
                  >
                    <span className="font-display text-[15px] lg:text-[16px] font-semibold text-primary">
                      {lang === 'hi' ? item.qHi : item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-on-secondary-container shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-[14px] lg:text-[15px] leading-6 text-on-surface-variant animate-fira-in">
                      {lang === 'hi' ? item.aHi : item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
