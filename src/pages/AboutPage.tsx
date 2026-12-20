import { FormEvent, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Droplets,
  Filter,
  Flag,
  FlaskConical,
  Infinity as InfinityIcon,
  Lock,
  PlusCircle,
  ShieldCheck,
  Sprout,
  Wheat,
} from 'lucide-react';
import { FIRA_ASSETS } from '../data/assets';
import { MEAL_OPTIONS } from '../data/content';
import { Language } from '../types';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  lang: Language;
  onQuickWaitlistEmail: (email: string) => void;
}

export function AboutPage({ lang, onQuickWaitlistEmail }: AboutPageProps) {
  const [selectedMealId, setSelectedMealId] = useState(MEAL_OPTIONS[0].id);
  const [quickEmail, setQuickEmail] = useState('');
  const [quickSubmitted, setQuickSubmitted] = useState(false);

  const selectedMeal = MEAL_OPTIONS.find((m) => m.id === selectedMealId) ?? MEAL_OPTIONS[0];
  const deficit = Math.max(0, 15.2 - selectedMeal.fibre).toFixed(1);

  const handleQuickJoin = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quickEmail.trim())) return;
    onQuickWaitlistEmail(quickEmail.trim());
    setQuickSubmitted(true);
    setQuickEmail('');
  };

  return (
    <div className="flex flex-col w-full animate-fira-in">
      {/* Minimalist Editorial Hero */}
      <section className="w-full max-w-[1280px] mx-auto px-4 lg:px-6 pt-8 pb-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
              The FIRA Origin &amp; Philosophy
            </span>
            <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-bold text-primary tracking-[-0.03em] leading-[1.08] max-w-xl">
              Rethinking the Most Fundamental Habit.
            </h1>
            <p className="text-[15px] lg:text-[18px] leading-[1.6] text-on-surface-variant max-w-xl">
              FIRA was born from a simple realization: Indian urban diets are delicious and rich, but severely deficient in dietary fibre. We wanted to fix that without pills, powders, or gritty shakes.
            </p>

            <div className="grid grid-cols-3 gap-3 lg:gap-4 pt-3 max-w-lg">
              <div className="bg-surface p-4 rounded-xl border border-surface-container-high/60 fira-card-shadow">
                <span className="block font-display text-[24px] lg:text-[32px] text-primary font-bold tabular-nums leading-tight">
                  12g
                </span>
                <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-[0.06em] mt-1 block">
                  Avg. Urban Deficit
                </span>
              </div>
              <div className="bg-surface p-4 rounded-xl border border-surface-container-high/60 fira-card-shadow">
                <span className="block font-display text-[24px] lg:text-[32px] text-primary-container font-bold tabular-nums leading-tight">
                  7.5g
                </span>
                <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-[0.06em] mt-1 block">
                  Per FIRA Bottle
                </span>
              </div>
              <div className="bg-surface p-4 rounded-xl border border-surface-container-high/60 fira-card-shadow">
                <span className="block font-display text-[24px] lg:text-[32px] text-on-secondary-container font-bold tabular-nums leading-tight">
                  100%
                </span>
                <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-[0.06em] mt-1 block">
                  Crystal Clear Water
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative bg-surface p-2.5 rounded-xl border border-surface-container-high/50 shadow-[0_8px_30px_rgba(107,15,46,0.08)] overflow-hidden">
              <SafeImage
                src={FIRA_ASSETS.aboutHeroLifestyle}
                alt="FIRA Fibre Water 500ml bottle beside a modern Indian lunch thali"
                className="w-full h-[380px] lg:h-[460px] object-cover rounded-lg"
                fallbackLabel="Everyday Precision Hydration"
              />
              <div className="absolute bottom-5 left-5 right-5 bg-surface/95 backdrop-blur-md p-4 rounded-lg shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-[0.06em]">
                      Everyday Precision Hydration
                    </span>
                    <p className="font-display text-[15px] lg:text-[16px] text-primary font-semibold mt-0.5">
                      Effortless with warm midday meals.
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-container shrink-0">
                    <Droplets className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 sm:mt-0 sm:absolute sm:-top-3 sm:-right-2 inline-flex items-center gap-1.5 bg-primary text-on-primary px-3.5 py-1.5 rounded-lg shadow-md">
              <Sprout className="w-3.5 h-3.5 text-secondary shrink-0" />
              <span className="text-[10px] font-semibold tracking-[0.06em] uppercase">
                Non-GMO Resistant Dextrin
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story & Tokyo Revelation */}
      <section className="w-full bg-surface py-10 lg:py-14 border-t border-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[420px]">
              <div className="aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden shadow-[0_4px_24px_rgba(107,15,46,0.08)]">
                <SafeImage
                  src={FIRA_ASSETS.founderPortrait}
                  alt="Founder of FIRA in minimalist hydration lab studio"
                  className="w-full h-full object-cover"
                  fallbackLabel="FIRA Founder & Lab"
                />
              </div>
              <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-4 lg:-left-4 bg-surface-container-low/95 backdrop-blur-md p-4 rounded-xl lg:max-w-[290px] shadow-sm border border-surface-container-high">
                <p className="text-[13px] leading-5 text-on-surface italic">
                  &ldquo;Tokyo showed me that wellness doesn&rsquo;t need to be punishing. It just needs to dissolve seamlessly into everyday life.&rdquo;
                </p>
                <p className="mt-2 text-[10px] text-primary font-bold uppercase tracking-[0.06em]">
                  — Founder &amp; Food Innovator
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4 lg:pl-4">
            <div className="inline-flex items-center gap-1.5 text-on-secondary-container text-[11px] font-semibold uppercase tracking-[0.08em]">
              <BookOpen className="w-4 h-4 text-secondary" />
              <span>The Tokyo Revelation</span>
            </div>
            <h2 className="font-display text-[28px] lg:text-[32px] text-primary tracking-[-0.02em] font-bold">
              From Roppongi Convenience Stores to Modern Indian Kitchens.
            </h2>
            <div className="space-y-4 text-on-surface-variant text-[15px] leading-7">
              <p>
                During a three-month research stint in Tokyo, our founder encountered something quietly revolutionary: everyday functional bottled waters lined up in corner convenience stores. Clear, crisp, completely sugar-free waters infused with invisible prebiotic resistant dextrins — drank effortlessly with ramen, bento boxes, and grilled skewers.
              </p>
              <p>
                Returning to Bengaluru, the dietary juxtaposition was stark. Indian cuisine is an aromatic celebration of legumes, spices, and grains, yet modern urban lifestyle shifts — polished white rices, refined flours, and quick delivery meals — leave over 80% of urban Indians missing their daily 30g dietary fibre requirement by nearly half.
              </p>
              <p>
                The existing solutions felt archaic: chalky psyllium husks that congeal within minutes, cloying synthetic gummy supplements, or chalky meal replacement shakes that disrupt your palate.
              </p>
              <p className="text-primary font-semibold">
                We partnered with leading food technologists in Pune and fermentation scientists to formulate FIRA: pure Himalayan spring-profile water carrying 7.5g of soluble resistant dextrin. No viscosity. No aftertaste. Zero sugar. Just drink water with your lunch.
              </p>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-surface-container-low rounded-lg">
                <span className="text-[10px] uppercase tracking-[0.06em] text-on-surface-variant block font-semibold">
                  Viscosity
                </span>
                <span className="font-display text-[16px] text-primary font-semibold">
                  Water-Thin
                </span>
              </div>
              <div className="p-3.5 bg-surface-container-low rounded-lg">
                <span className="text-[10px] uppercase tracking-[0.06em] text-on-surface-variant block font-semibold">
                  Glycemic Spike
                </span>
                <span className="font-display text-[16px] text-primary font-semibold">
                  Zero Impact
                </span>
              </div>
              <div className="p-3.5 bg-surface-container-low rounded-lg">
                <span className="text-[10px] uppercase tracking-[0.06em] text-on-surface-variant block font-semibold">
                  Sensory Profile
                </span>
                <span className="font-display text-[16px] text-primary font-semibold">
                  Neutral &amp; Pure
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement Banner */}
      <section className="w-full bg-primary text-on-primary py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 text-center flex flex-col items-center">
          <span className="text-[12px] uppercase tracking-[0.1em] text-secondary font-semibold mb-2">
            Our Mission
          </span>
          <h2 className="font-display text-[32px] sm:text-[42px] lg:text-[52px] font-bold tracking-[-0.02em] max-w-3xl leading-[1.12]">
            &ldquo;Make healthy daily habits effortless.&rdquo;
          </h2>
          <p className="text-[15px] lg:text-[18px] text-on-primary-container max-w-2xl mt-4 leading-7">
            We do not ask you to alter your beloved food traditions, count restrictive calories, or endure unpalatable health rituals. We upgrade the one thing you already reach for: your water bottle.
          </p>
        </div>
      </section>

      {/* Brand Values */}
      <section className="w-full max-w-[1280px] mx-auto px-4 lg:px-6 py-12 lg:py-14">
        <div className="flex flex-col items-center text-center mb-8">
          <span className="text-[11px] uppercase tracking-[0.08em] text-on-secondary-container font-semibold">
            Guiding Tenets
          </span>
          <h2 className="font-display text-[28px] lg:text-[32px] text-primary font-bold mt-1">
            Built on Uncompromising Principles.
          </h2>
          <p className="text-[15px] text-on-surface-variant max-w-lg mt-1.5">
            How we design, formulate, and deliver functional purity to your desk and dining table.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: InfinityIcon,
              idx: '01. Principle',
              title: 'Radical Simplicity',
              desc: 'No complicated morning regimes, no mixing shakers, and no thick sediments settling at the bottom of your tumbler. Just open the cap and drink crisp, refreshing water with lunch.',
              proof: 'Zero preparation time required',
            },
            {
              icon: ShieldCheck,
              idx: '02. Principle',
              title: 'Honest Formulation',
              desc: 'No hidden sucralose, no deceptive fruit-essence masks, and strictly no pseudo-scientific weight-loss claims. Only certified prebiotic soluble fibre your gut flora genuinely feeds on.',
              proof: 'Transparent 2-ingredient label',
            },
            {
              icon: Flag,
              idx: '03. Principle',
              title: 'Made in India',
              desc: 'Proudly formulated and bottled within state-of-the-art sterile facilities in India. Tailored directly for the carbohydrate-dense macro profiles of modern subcontinental urban life.',
              proof: 'FSSAI & ISO 22000 certified plants',
            },
          ].map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.idx}
                className="bg-surface p-6 rounded-xl border border-surface-container-high/60 fira-card-shadow flex flex-col justify-between"
              >
                <div className="flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary-container">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] text-on-secondary-container font-bold uppercase tracking-[0.08em]">
                    {val.idx}
                  </span>
                  <h3 className="font-display text-[20px] text-primary font-bold">
                    {val.title}
                  </h3>
                  <p className="text-[14px] lg:text-[15px] text-on-surface-variant leading-6">
                    {val.desc}
                  </p>
                </div>
                <div className="pt-4 mt-5 border-t border-surface-container-high/40 flex items-center gap-2 text-primary text-[12px] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                  <span>{val.proof}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sourcing & Quality Architecture */}
      <section className="w-full bg-surface-container-low/70 py-12 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.08em] text-on-secondary-container font-semibold">
                Laboratory Rigour
              </span>
              <h2 className="font-display text-[28px] lg:text-[32px] text-primary font-bold mt-1">
                Sourcing &amp; Quality Architecture
              </h2>
            </div>
            <p className="text-[14px] lg:text-[15px] text-on-surface-variant max-w-md">
              Every batch undergoes rigorous 4-tier chromatography verification to guarantee molecular clarity and microbiome bioavailability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                phase: 'Phase 01',
                icon: Filter,
                title: '7-Stage Water Purification',
                desc: 'Sub-micron filtration, activated carbon adsorption, dual reverse osmosis, and UV-C sterilization calibrated to neutral pH 7.2.',
                spec: 'TDS: < 40 ppm',
              },
              {
                phase: 'Phase 02',
                icon: Wheat,
                title: 'Non-GMO Corn Dextrin',
                desc: 'Enzymatically hydrolyzed, pure water-soluble resistant starch derived strictly from certified non-genetically-modified harvests.',
                spec: 'Purity: > 94.2% Dry Matter',
              },
              {
                phase: 'Phase 03',
                icon: ShieldCheck,
                title: 'FSSAI Compliance',
                desc: 'Formulated in accordance with statutory FSSAI Proprietary Food categories with full nutritional traceability documentation.',
                spec: 'Lic. No. 10020011000842',
              },
              {
                phase: 'Phase 04',
                icon: FlaskConical,
                title: 'Batch Lab Reports',
                desc: 'Every production lot is tested by NABL-accredited labs for zero heavy metals, zero microbial contaminants, and exact fibre potency.',
                spec: 'QR Verified on Every Cap',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.phase}
                  className="bg-surface p-5 rounded-xl shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-[0.06em]">
                        {item.phase}
                      </span>
                      <Icon className="w-5 h-5 text-secondary" />
                    </div>
                    <h4 className="font-display text-[16px] text-primary font-semibold">
                      {item.title}
                    </h4>
                    <p className="text-[13px] leading-5 text-on-surface-variant mt-2">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-surface-container-low text-[10px] font-semibold text-outline tabular-nums">
                    {item.spec}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 items-center bg-surface p-5 rounded-xl shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center shrink-0">
                <FlaskConical className="w-6 h-6 text-on-secondary-container" />
              </div>
              <div>
                <p className="font-display text-[16px] text-primary font-semibold">
                  Independent Third-Party Verification
                </p>
                <p className="text-[13px] text-on-surface-variant">
                  We make our complete Certificate of Analysis (CoA) public for each batch code.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-start md:justify-end gap-4 text-[11px] font-semibold text-primary">
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Check className="w-4 h-4 text-secondary" /> Lead &amp; Arsenic &lt; 0.001ppm
              </span>
              <span className="inline-flex items-center gap-1">
                <Check className="w-4 h-4 text-secondary" /> Yeast/Mold: Absent
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Meal Deficit Calculator */}
      <section className="w-full max-w-[1280px] mx-auto px-4 lg:px-6 py-12 lg:py-14">
        <div className="bg-surface rounded-xl p-6 lg:p-10 border border-surface-container-high/60 shadow-[0_4px_30px_rgba(107,15,46,0.06)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-[11px] text-on-secondary-container uppercase tracking-[0.08em] font-semibold">
              The Science of Your Meal
            </span>
            <h2 className="font-display text-[26px] lg:text-[32px] text-primary font-bold">
              Why drinking fibre with food works better.
            </h2>
            <p className="text-[15px] text-on-surface-variant leading-7">
              Consuming water-soluble resistant dextrin in solution during meals slows gastric emptying. This dampens the sudden glucose spike typically induced by refined white rice, parathas, and naan, preventing the notorious afternoon slump.
            </p>

            <div className="pt-2">
              <p className="text-[10px] uppercase tracking-[0.08em] text-on-surface-variant font-semibold mb-2">
                Select your regular lunch:
              </p>
              <div className="flex flex-wrap gap-2">
                {MEAL_OPTIONS.map((meal) => {
                  const isActive = meal.id === selectedMealId;
                  return (
                    <button
                      key={meal.id}
                      type="button"
                      onClick={() => setSelectedMealId(meal.id)}
                      className={`px-4 py-2 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-primary-container text-on-primary shadow-sm'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
                      }`}
                    >
                      {lang === 'hi' ? meal.labelHi : meal.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-low p-6 rounded-xl flex flex-col gap-4">
            <div className="flex justify-between items-center pb-3 border-b border-surface-container-high">
              <span className="text-[11px] uppercase tracking-[0.06em] text-on-surface-variant font-semibold">
                Carb Density
              </span>
              <span className="font-display text-[16px] font-bold text-primary tabular-nums">
                {selectedMeal.carbs}g carbs
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-surface-container-high">
              <span className="text-[11px] uppercase tracking-[0.06em] text-on-surface-variant font-semibold">
                Natural Food Fibre
              </span>
              <span className="font-display text-[16px] font-bold text-error tabular-nums">
                {selectedMeal.fibre.toFixed(1)}g (Deficit: -{deficit}g)
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-surface-container-high">
              <span className="text-[11px] uppercase tracking-[0.06em] text-on-surface-variant font-semibold">
                Post-Meal Glycemic Curve
              </span>
              <span className="font-display text-[15px] font-bold text-on-surface text-right">
                {lang === 'hi' ? selectedMeal.spikeHi : selectedMeal.spike}
              </span>
            </div>
            <div className="p-3.5 bg-surface rounded-lg flex flex-wrap items-center justify-between gap-2 shadow-sm">
              <div className="flex items-center gap-1.5">
                <PlusCircle className="w-4 h-4 text-secondary shrink-0" />
                <span className="text-[12px] font-bold text-primary">+ 1 Bottle FIRA</span>
              </div>
              <span className="text-[12px] font-bold text-primary-container tabular-nums">
                {lang === 'hi' ? selectedMeal.outcomeHi : selectedMeal.outcome}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="w-full max-w-[1280px] mx-auto px-4 lg:px-6 pb-12 lg:pb-16">
        <div className="relative bg-gradient-to-br from-primary via-[#530A22] to-primary-container text-on-primary rounded-xl p-6 sm:p-10 lg:p-12 overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl flex flex-col gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-secondary-fixed">
              Priority Allocation Batch 01
            </span>
            <h2 className="font-display text-[30px] sm:text-[40px] lg:text-[46px] font-bold tracking-[-0.02em] leading-[1.12]">
              Experience FIRA first. Join our launch community.
            </h2>
            <p className="text-[15px] lg:text-[17px] text-on-primary-container leading-7">
              We are launching initial batch deliveries exclusively across Ahmedabad, Mumbai, Bengaluru, and Delhi NCR. Reserve your spot to receive an exclusive trial box and direct tasting notes from our formulation lab.
            </p>

            {quickSubmitted ? (
              <div className="p-4 rounded-lg bg-white/15 backdrop-blur-sm flex items-center gap-3 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                <span>You&rsquo;re added to Batch #01 updates. Check the Waitlist section on Home to complete your city pass.</span>
              </div>
            ) : (
              <form
                onSubmit={handleQuickJoin}
                className="pt-2 flex flex-col sm:flex-row gap-3 max-w-md"
              >
                <input
                  type="email"
                  required
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 h-12 px-4 rounded-lg bg-surface text-primary placeholder:text-on-surface-variant text-[15px] focus:outline-none focus:ring-2 focus:ring-secondary"
                />
                <button
                  type="submit"
                  className="h-12 bg-primary-container text-on-primary text-[12px] font-semibold uppercase tracking-[0.06em] px-6 rounded-lg hover:bg-accent-purple-hover transition-colors shrink-0 shadow-md cursor-pointer whitespace-nowrap"
                >
                  Join Waitlist
                </button>
              </form>
            )}

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-on-primary-container text-[13px] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-secondary" /> No spam ever
              </span>
              <span aria-hidden="true">·</span>
              <span>Early batch access: Q2 2025</span>
              <span aria-hidden="true">·</span>
              <span>Free doorstep tasting pack</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
