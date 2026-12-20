import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Dumbbell,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Store,
  Timer,
  Truck,
} from 'lucide-react';
import { VOLUME_RATE_DETAILS } from '../data/content';
import { B2BInquiryRecord, ContactInquiryRecord, PageRoute } from '../types';

interface ContactPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSaveContactInquiry: (inquiry: Omit<ContactInquiryRecord, 'id' | 'submittedAt'>) => void;
  onSaveB2BInquiry: (inquiry: Omit<B2BInquiryRecord, 'id' | 'submittedAt'>) => void;
}

export function ContactPage({
  onNavigate,
  onSaveContactInquiry,
  onSaveB2BInquiry,
}: ContactPageProps) {
  const [copied, setCopied] = useState(false);

  // Consumer form state
  const [cName, setCName] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cSubject, setCSubject] = useState('consumer');
  const [cMessage, setCMessage] = useState('');
  const [cSuccess, setCSuccess] = useState(false);

  // B2B form state
  const [bOrg, setBOrg] = useState('');
  const [bType, setBType] = useState('corporate');
  const [bVolume, setBVolume] = useState('tier-1');
  const [bCity, setBCity] = useState('');
  const [bPerson, setBPerson] = useState('');
  const [bEmail, setBEmail] = useState('');
  const [bSuccess, setBSuccess] = useState(false);

  const selectedTier = VOLUME_RATE_DETAILS[bVolume] ?? VOLUME_RATE_DETAILS['tier-1'];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@fira.co.in');
    } catch {
      // Clipboard API may be blocked in restricted iframes; still provide visual feedback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cEmail.trim() || !cMessage.trim()) return;
    onSaveContactInquiry({
      name: cName.trim(),
      phone: cPhone.trim(),
      email: cEmail.trim(),
      subject: cSubject,
      message: cMessage.trim(),
    });
    setCName('');
    setCPhone('');
    setCEmail('');
    setCMessage('');
    setCSuccess(true);
    setTimeout(() => setCSuccess(false), 6000);
  };

  const handleB2BSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!bOrg.trim() || !bCity.trim() || !bPerson.trim() || !bEmail.trim()) return;
    onSaveB2BInquiry({
      organization: bOrg.trim(),
      businessType: bType,
      volumeTier: bVolume,
      city: bCity.trim(),
      contactPerson: bPerson.trim(),
      workEmail: bEmail.trim(),
    });
    setBOrg('');
    setBCity('');
    setBPerson('');
    setBEmail('');
    setBSuccess(true);
    setTimeout(() => setBSuccess(false), 7000);
  };

  return (
    <div className="flex flex-col w-full animate-fira-in">
      {/* Intro Section */}
      <section className="w-full bg-surface py-8 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container block mb-2">
                Direct Relations &amp; Institutional Partnerships
              </span>
              <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-bold tracking-[-0.03em] text-primary leading-[1.08]">
                Get in Touch
              </h1>
              <p className="text-[15px] lg:text-[18px] text-on-surface-variant mt-2 leading-7 max-w-xl">
                Have a question about FIRA, pre-orders, or curious about our launch timeline? We&rsquo;d love to chat.
              </p>
            </div>

            {/* Trust ribbon */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 bg-surface border border-surface-container-low p-2.5 rounded-xl shadow-sm">
              <div className="px-3 py-2 flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.06em] text-on-surface-variant font-semibold">
                  Response SLA
                </span>
                <span className="font-display text-[14px] sm:text-[16px] font-semibold text-primary tabular-nums">
                  &lt; 24 Hours
                </span>
              </div>
              <div className="px-3 py-2 flex flex-col bg-surface-container-low rounded-lg">
                <span className="text-[10px] uppercase tracking-[0.06em] text-on-surface-variant font-semibold">
                  Quality Standard
                </span>
                <span className="font-display text-[14px] sm:text-[16px] font-semibold text-primary">
                  FSSAI Certified
                </span>
              </div>
              <div className="px-3 py-2 flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.06em] text-on-surface-variant font-semibold">
                  Supply Model
                </span>
                <span className="font-display text-[14px] sm:text-[16px] font-semibold text-primary">
                  Direct Source
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dual-Column Forms */}
      <section className="w-full pb-12 lg:pb-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Direct Communication & Consumer Form */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-surface border border-surface-container-high/60 rounded-xl p-6 shadow-sm flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.08em] text-on-secondary-container font-semibold">
                  Direct Communication
                </span>
                <span className="text-[10px] font-semibold text-primary">
                  Mon–Sat · IST
                </span>
              </div>

              <div className="space-y-3">
                {/* Email with Copy */}
                <div className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-surface flex items-center justify-center text-on-secondary-container shadow-sm shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] text-on-surface-variant block">
                        General Inquiries
                      </span>
                      <span className="font-display text-[15px] font-semibold text-primary truncate block">
                        hello@fira.co.in
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-[10px] font-semibold uppercase tracking-[0.06em] px-3 py-1.5 rounded-lg bg-surface text-primary hover:bg-primary-container hover:text-on-primary transition-colors shadow-sm inline-flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/919825000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between gap-3 hover:bg-surface-container-high/70 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-surface flex items-center justify-center text-on-secondary-container shadow-sm shrink-0">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] text-on-surface-variant block">
                        WhatsApp Priority Line
                      </span>
                      <span className="font-display text-[15px] font-semibold text-primary tabular-nums block">
                        +91 98250 XXXXX
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-primary-container inline-flex items-center gap-0.5 shrink-0">
                    Chat Now <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                {/* Office */}
                <div className="p-3 rounded-lg bg-surface-container-low flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-surface flex items-center justify-center text-on-secondary-container shadow-sm shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-on-surface-variant block">
                      Corporate Studio &amp; Laboratory
                    </span>
                    <span className="text-[14px] text-primary font-medium">
                      Ahmedabad, Gujarat, India
                    </span>
                  </div>
                </div>
              </div>

              {/* Consumer Inquiry Form */}
              <form className="space-y-3 pt-2 border-t border-surface-container-low" onSubmit={handleContactSubmit}>
                <span className="text-[10px] uppercase tracking-[0.08em] text-on-surface-variant font-semibold block">
                  Send a Message
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="contact-name" className="text-[11px] font-medium text-on-surface-variant">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="h-11 px-3 rounded-lg border border-outline-variant bg-surface text-primary text-[14px] placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container/30 focus:border-primary-container transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="contact-phone" className="text-[11px] font-medium text-on-surface-variant">
                      Contact Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={cPhone}
                      onChange={(e) => setCPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="h-11 px-3 rounded-lg border border-outline-variant bg-surface text-primary text-[14px] placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container/30 focus:border-primary-container transition-all tabular-nums"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="contact-email" className="text-[11px] font-medium text-on-surface-variant">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={cEmail}
                    onChange={(e) => setCEmail(e.target.value)}
                    placeholder="priya@domain.com"
                    className="h-11 px-3 rounded-lg border border-outline-variant bg-surface text-primary text-[14px] placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container/30 focus:border-primary-container transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="contact-subject" className="text-[11px] font-medium text-on-surface-variant">
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={cSubject}
                    onChange={(e) => setCSubject(e.target.value)}
                    className="h-11 px-3 rounded-lg border border-outline-variant bg-surface text-primary text-[14px] focus:outline-none focus:ring-2 focus:ring-primary-container/30 focus:border-primary-container transition-all cursor-pointer"
                  >
                    <option value="consumer">Consumer Inquiries &amp; Pre-orders</option>
                    <option value="nutrition">Formulation &amp; Fibre Nutrition</option>
                    <option value="press">Press &amp; Media Features</option>
                    <option value="careers">Careers &amp; Laboratory Fellowship</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="contact-message" className="text-[11px] font-medium text-on-surface-variant">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={cMessage}
                    onChange={(e) => setCMessage(e.target.value)}
                    placeholder="How can our clinical and hydration teams assist you?"
                    className="p-3 rounded-lg border border-outline-variant bg-surface text-primary text-[14px] placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container/30 focus:border-primary-container transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-11 bg-primary-container text-on-primary text-[12px] font-semibold uppercase tracking-[0.06em] rounded-lg hover:bg-accent-purple-hover transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {cSuccess && (
                  <div className="p-3 rounded-lg bg-surface-container-low text-primary text-[13px] flex items-start gap-2 animate-fira-in">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>
                      Thank you. Your message has been logged for our Ahmedabad office. We reply within 24 business hours.
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Right: Institutional & B2B Pilot Form */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="bg-surface border border-surface-container-high/60 rounded-xl p-6 shadow-sm flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-on-secondary-container text-[10px] font-semibold uppercase tracking-[0.08em] mb-1">
                    <Building2 className="w-4 h-4 text-secondary" />
                    <span>Institutional Partners &amp; Wholesale</span>
                  </div>
                  <h2 className="font-display text-[22px] lg:text-[24px] font-bold text-primary">
                    Retailers, Gyms, Corporate Offices &amp; Cafes
                  </h2>
                </div>
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.06em] text-primary">
                  Pilot Batch 2025
                </span>
              </div>

              <p className="text-[14px] lg:text-[15px] text-on-surface-variant leading-6 -mt-1">
                Bring effortless daily fibre hydration to your team or customers. We offer dedicated pilot programs for wellness-forward workplaces, boutique gyms, and high-footfall retail spaces.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3.5 rounded-xl bg-surface-container-low">
                <div className="flex items-center gap-3 p-1">
                  <Building2 className="w-5 h-5 text-on-secondary-container shrink-0" />
                  <div>
                    <p className="font-display text-[14px] font-semibold text-primary">Corporate Desks</p>
                    <p className="text-[12px] text-on-surface-variant">Daily wellness crates</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-1">
                  <Dumbbell className="w-5 h-5 text-on-secondary-container shrink-0" />
                  <div>
                    <p className="font-display text-[14px] font-semibold text-primary">Athletic Clubs</p>
                    <p className="text-[12px] text-on-surface-variant">Zero-sugar hydration</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-1">
                  <Store className="w-5 h-5 text-on-secondary-container shrink-0" />
                  <div>
                    <p className="font-display text-[14px] font-semibold text-primary">Modern Cafes</p>
                    <p className="text-[12px] text-on-surface-variant">Functional chiller display</p>
                  </div>
                </div>
              </div>

              <form className="space-y-4" onSubmit={handleB2BSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="b2b-org" className="text-[11px] font-medium text-on-surface-variant">
                      Organization / Brand Name
                    </label>
                    <input
                      id="b2b-org"
                      type="text"
                      required
                      value={bOrg}
                      onChange={(e) => setBOrg(e.target.value)}
                      placeholder="e.g. CultFit / Blue Tokai / TechPark"
                      className="h-11 px-3 rounded-lg border border-outline-variant bg-surface-container-low/40 text-primary text-[14px] placeholder:text-outline focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30 focus:border-primary-container transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="b2b-type" className="text-[11px] font-medium text-on-surface-variant">
                      Facility / Business Type
                    </label>
                    <select
                      id="b2b-type"
                      value={bType}
                      onChange={(e) => setBType(e.target.value)}
                      className="h-11 px-3 rounded-lg border border-outline-variant bg-surface-container-low/40 text-primary text-[14px] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30 focus:border-primary-container transition-all cursor-pointer"
                    >
                      <option value="corporate">Corporate Office / Campus</option>
                      <option value="gym">Gym &amp; Fitness Studio</option>
                      <option value="retail">Modern Retail / Gourmet Supermarket</option>
                      <option value="cafe">Cafe &amp; Hospitality Group</option>
                      <option value="distributor">Regional Beverage Distributor</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="b2b-volume" className="text-[11px] font-medium text-on-surface-variant">
                      Estimated Monthly Bottles
                    </label>
                    <select
                      id="b2b-volume"
                      value={bVolume}
                      onChange={(e) => setBVolume(e.target.value)}
                      className="h-11 px-3 rounded-lg border border-outline-variant bg-surface-container-low/40 text-primary text-[14px] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30 focus:border-primary-container transition-all cursor-pointer"
                    >
                      <option value="tier-1">250 – 500 bottles (Pilot Trial)</option>
                      <option value="tier-2">500 – 2,500 bottles (Active Facility)</option>
                      <option value="tier-3">2,500 – 10,000 bottles (Enterprise)</option>
                      <option value="tier-4">10,000+ bottles (Master Distribution)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="b2b-city" className="text-[11px] font-medium text-on-surface-variant">
                      Target Location / City
                    </label>
                    <input
                      id="b2b-city"
                      type="text"
                      required
                      value={bCity}
                      onChange={(e) => setBCity(e.target.value)}
                      placeholder="Ahmedabad, Mumbai, Bengaluru, etc."
                      className="h-11 px-3 rounded-lg border border-outline-variant bg-surface-container-low/40 text-primary text-[14px] placeholder:text-outline focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30 focus:border-primary-container transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="b2b-contact-person" className="text-[11px] font-medium text-on-surface-variant">
                      Procurement / Contact Lead
                    </label>
                    <input
                      id="b2b-contact-person"
                      type="text"
                      required
                      value={bPerson}
                      onChange={(e) => setBPerson(e.target.value)}
                      placeholder="Representative Name"
                      className="h-11 px-3 rounded-lg border border-outline-variant bg-surface-container-low/40 text-primary text-[14px] placeholder:text-outline focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30 focus:border-primary-container transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="b2b-contact-email" className="text-[11px] font-medium text-on-surface-variant">
                      Work Email Address
                    </label>
                    <input
                      id="b2b-contact-email"
                      type="email"
                      required
                      value={bEmail}
                      onChange={(e) => setBEmail(e.target.value)}
                      placeholder="procurement@company.com"
                      className="h-11 px-3 rounded-lg border border-outline-variant bg-surface-container-low/40 text-primary text-[14px] placeholder:text-outline focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30 focus:border-primary-container transition-all"
                    />
                  </div>
                </div>

                {/* Dynamic volume tier preview */}
                <div className="p-3.5 rounded-lg bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-start sm:items-center gap-2 text-primary text-[13px]">
                    <Package className="w-4 h-4 text-on-secondary-container shrink-0 mt-0.5 sm:mt-0" />
                    <span>{selectedTier.perk}</span>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-primary-container whitespace-nowrap shrink-0">
                    {selectedTier.label}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full h-12 bg-primary-container text-on-primary text-[12px] font-semibold uppercase tracking-[0.06em] rounded-lg hover:bg-accent-purple-hover transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <BadgeCheck className="w-4 h-4" />
                  <span>Request B2B Pilot Program</span>
                </button>

                {bSuccess && (
                  <div className="p-3.5 rounded-lg bg-surface-container-low text-primary text-[13px] font-medium flex items-start gap-2 animate-fira-in">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>
                      Pilot request registered. Our B2B partnership manager will contact you with wholesale pricing and sample kits within 24 hours.
                    </span>
                  </div>
                )}
              </form>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-surface border border-surface-container-high/60 p-5 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
                    Packaging Purity
                  </span>
                  <h4 className="font-display text-[16px] font-semibold text-primary mt-1">
                    Crystal Clear Form Factor
                  </h4>
                  <p className="text-[13px] leading-5 text-on-surface-variant mt-1">
                    100% rPET pharmaceutical grade bottle designed to blend into modern executive desks and active studios.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-[11px] text-on-surface-variant tabular-nums">
                  <span>Soluble Fibre: 7.5g</span>
                  <span className="text-primary font-semibold">500ml e</span>
                </div>
              </div>

              <div className="rounded-xl bg-surface border border-surface-container-high/60 p-5 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
                    Cold Chain Logistics
                  </span>
                  <h4 className="font-display text-[16px] font-semibold text-primary mt-1">
                    Dedicated Hub Delivery
                  </h4>
                  <p className="text-[13px] leading-5 text-on-surface-variant mt-1">
                    Direct ambient temperature dispatch ensuring 12-month enzymatic and dietary fibre stability.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-[11px] text-on-surface-variant">
                  <span>Dispatches from Gujarat</span>
                  <span className="text-primary font-semibold">FSSAI Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Launch City Timeline */}
      <section className="w-full bg-surface-container-low/40 py-12 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-secondary-container">
                Distribution Trajectory
              </span>
              <h2 className="font-display text-[28px] lg:text-[32px] font-bold text-primary mt-1">
                Launch City Timeline
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-1">
                FIRA is launching across curated urban nodes in sequential phases to ensure supply chain freshness.
              </p>
            </div>
            <span className="text-[11px] font-semibold text-primary">
              Phase 1 In Progress
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Phase 1 */}
            <div className="rounded-xl bg-surface p-6 shadow-sm border border-surface-container-high/50 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-primary">
                    Phase 01 · Active Rollout
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-on-secondary-container inline-flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-secondary" /> Pre-Order Live
                  </span>
                </div>
                <h3 className="font-display text-[22px] lg:text-[24px] font-bold text-primary">
                  Ahmedabad &amp; Mumbai
                </h3>
                <p className="text-[14px] lg:text-[15px] text-on-surface-variant mt-1.5 leading-6">
                  Immediate corporate pantry drops, select artisanal wellness cafes, and direct-to-door monthly subscriptions across western commercial corridors.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                  <div className="p-3.5 bg-surface-container-low rounded-lg">
                    <span className="text-[10px] uppercase tracking-[0.06em] text-on-surface-variant block font-semibold">
                      Ahmedabad
                    </span>
                    <span className="font-display text-[15px] font-semibold text-primary block mt-0.5">
                      Founding Hub
                    </span>
                    <span className="text-[12px] text-on-surface-variant block mt-0.5">
                      Bodakdev, SG Highway &amp; Sindhu Bhavan
                    </span>
                  </div>
                  <div className="p-3.5 bg-surface-container-low rounded-lg">
                    <span className="text-[10px] uppercase tracking-[0.06em] text-on-surface-variant block font-semibold">
                      Mumbai
                    </span>
                    <span className="font-display text-[15px] font-semibold text-primary block mt-0.5">
                      Coastal Tier 1
                    </span>
                    <span className="text-[12px] text-on-surface-variant block mt-0.5">
                      BKC, Lower Parel, Bandra &amp; Andheri
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-3 border-t border-surface-container-low flex flex-wrap items-center justify-between gap-2 text-[11px] text-on-surface-variant">
                <span>Availability: Immediate for B2B Pilot Batches</span>
                <span className="text-primary font-semibold">Priority Delivery</span>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="rounded-xl bg-surface p-6 shadow-sm border border-surface-container-high/50 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-primary">
                    Phase 02 · Q3–Q4 Expansion
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary-container inline-flex items-center gap-1">
                    <Clock className="w-4 h-4" /> Waitlist Open
                  </span>
                </div>
                <h3 className="font-display text-[22px] lg:text-[24px] font-bold text-primary">
                  Bengaluru, Delhi NCR &amp; Pune
                </h3>
                <p className="text-[14px] lg:text-[15px] text-on-surface-variant mt-1.5 leading-6">
                  Scaling cold hubs and express courier distribution across tech enterprise zones, modern high-street fitness chains, and quick-commerce channels.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
                  <div className="p-3.5 bg-surface-container-low rounded-lg">
                    <span className="text-[10px] uppercase tracking-[0.06em] text-on-surface-variant block font-semibold">
                      Bengaluru
                    </span>
                    <span className="font-display text-[14px] font-semibold text-primary block mt-0.5">
                      Tech Hubs
                    </span>
                    <span className="text-[12px] text-on-surface-variant block mt-0.5">
                      Indiranagar &amp; HSR
                    </span>
                  </div>
                  <div className="p-3.5 bg-surface-container-low rounded-lg">
                    <span className="text-[10px] uppercase tracking-[0.06em] text-on-surface-variant block font-semibold">
                      Delhi NCR
                    </span>
                    <span className="font-display text-[14px] font-semibold text-primary block mt-0.5">
                      Capital Metro
                    </span>
                    <span className="text-[12px] text-on-surface-variant block mt-0.5">
                      Gurugram &amp; South Delhi
                    </span>
                  </div>
                  <div className="p-3.5 bg-surface-container-low rounded-lg">
                    <span className="text-[10px] uppercase tracking-[0.06em] text-on-surface-variant block font-semibold">
                      Pune
                    </span>
                    <span className="font-display text-[14px] font-semibold text-primary block mt-0.5">
                      Modern Corridor
                    </span>
                    <span className="text-[12px] text-on-surface-variant block mt-0.5">
                      Koregaon Park &amp; Baner
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-3 border-t border-surface-container-low flex flex-wrap items-center justify-between gap-2 text-[11px] text-on-surface-variant">
                <span>Corporate pre-allocations open</span>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'waitlist')}
                  className="text-primary-container hover:underline font-semibold cursor-pointer"
                >
                  Join City Waitlist →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Ribbon */}
      <section className="w-full bg-surface py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-surface border border-surface-container-high/60 p-5 rounded-xl shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary-container shrink-0">
              <Timer className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display text-[15px] font-semibold text-primary">
                Guaranteed 24-hour Response
              </h4>
              <p className="text-[13px] leading-5 text-on-surface-variant mt-1">
                Direct access to our core laboratory and supply leads without automated answering scripts.
              </p>
            </div>
          </div>

          <div className="bg-surface border border-surface-container-high/60 p-5 rounded-xl shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-on-secondary-container shrink-0">
              <BadgeCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display text-[15px] font-semibold text-primary">
                FSSAI Compliant Distribution
              </h4>
              <p className="text-[13px] leading-5 text-on-surface-variant mt-1 tabular-nums">
                Strict compliance with standard food authority guidelines under License No. 10020011000842.
              </p>
            </div>
          </div>

          <div className="bg-surface border border-surface-container-high/60 p-5 rounded-xl shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-on-secondary-container shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display text-[15px] font-semibold text-primary">
                Direct Brand Supply
              </h4>
              <p className="text-[13px] leading-5 text-on-surface-variant mt-1">
                Freshly bottled batches straight from our automated plant to ensure fibre clarity and zero settling.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
