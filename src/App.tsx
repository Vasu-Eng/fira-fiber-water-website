import { useEffect, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { BASE_WAITLIST_COUNT } from './data/content';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import {
  B2BInquiryRecord,
  ContactInquiryRecord,
  Language,
  LegalDocType,
  PageRoute,
  WaitlistRecord,
} from './types';

const STORAGE_KEYS = {
  waitlist: 'fira_waitlist_record_v1',
  contact: 'fira_contact_inquiries_v1',
  b2b: 'fira_b2b_inquiries_v1',
  lang: 'fira_lang_v1',
} as const;

function readJson<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [lang, setLang] = useState<Language>(() => {
    const saved = readJson<Language>(STORAGE_KEYS.lang);
    return saved === 'hi' ? 'hi' : 'en';
  });
  const [waitlistRecord, setWaitlistRecord] = useState<WaitlistRecord | null>(() =>
    readJson<WaitlistRecord>(STORAGE_KEYS.waitlist),
  );
  const [accountOpen, setAccountOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const waitlistCount = BASE_WAITLIST_COUNT + (waitlistRecord ? 1 : 0);

  const handleLangChange = (next: Language) => {
    setLang(next);
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    setActiveSection(sectionId ?? null);

    if (page === 'home' && sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Track active Home section for header nav highlight
  useEffect(() => {
    if (currentPage !== 'home') {
      return;
    }
    const sectionIds = ['how-it-works', 'ingredients', 'faq'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current: string | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY && el.offsetTop + el.offsetHeight > scrollY) {
          current = id;
          break;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleSubmitWaitlist = (
    data: Omit<WaitlistRecord, 'submittedAt' | 'reservationCode'>,
  ) => {
    const code = `FIRA-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const record: WaitlistRecord = {
      ...data,
      submittedAt: new Date().toISOString(),
      reservationCode: code,
    };
    setWaitlistRecord(record);
    try {
      window.localStorage.setItem(STORAGE_KEYS.waitlist, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }
  };

  const handleQuickWaitlistEmail = (email: string) => {
    if (waitlistRecord) return;
    const record: WaitlistRecord = {
      name: 'Early Supporter',
      email,
      phone: '—',
      city: 'Ahmedabad',
      consent: true,
      submittedAt: new Date().toISOString(),
      reservationCode: `FIRA-${String(Math.floor(1000 + Math.random() * 9000))}`,
    };
    setWaitlistRecord(record);
    try {
      window.localStorage.setItem(STORAGE_KEYS.waitlist, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }
  };

  const handleClearWaitlist = () => {
    setWaitlistRecord(null);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.waitlist);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSaveContactInquiry = (
    inquiry: Omit<ContactInquiryRecord, 'id' | 'submittedAt'>,
  ) => {
    const existing = readJson<ContactInquiryRecord[]>(STORAGE_KEYS.contact) ?? [];
    const next: ContactInquiryRecord[] = [
      {
        ...inquiry,
        id: `inq_${Date.now()}`,
        submittedAt: new Date().toISOString(),
      },
      ...existing,
    ];
    try {
      window.localStorage.setItem(STORAGE_KEYS.contact, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSaveB2BInquiry = (
    inquiry: Omit<B2BInquiryRecord, 'id' | 'submittedAt'>,
  ) => {
    const existing = readJson<B2BInquiryRecord[]>(STORAGE_KEYS.b2b) ?? [];
    const next: B2BInquiryRecord[] = [
      {
        ...inquiry,
        id: `b2b_${Date.now()}`,
        submittedAt: new Date().toISOString(),
      },
      ...existing,
    ];
    try {
      window.localStorage.setItem(STORAGE_KEYS.b2b, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        currentPage={currentPage}
        activeSection={activeSection}
        lang={lang}
        hasWaitlistRecord={Boolean(waitlistRecord)}
        onLangChange={handleLangChange}
        onNavigate={handleNavigate}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main className="flex-1 w-full pt-16 lg:pt-20 bg-surface">
        {currentPage === 'home' && (
          <HomePage
            lang={lang}
            waitlistRecord={waitlistRecord}
            waitlistCount={waitlistCount}
            onSubmitWaitlist={handleSubmitWaitlist}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            lang={lang}
            onQuickWaitlistEmail={handleQuickWaitlistEmail}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            onSaveContactInquiry={handleSaveContactInquiry}
            onSaveB2BInquiry={handleSaveB2BInquiry}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onNavigate={handleNavigate}
        onOpenLegal={setLegalDoc}
      />

      <MobileBottomNav
        currentPage={currentPage}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <AccountModal
        open={accountOpen}
        record={waitlistRecord}
        waitlistCount={waitlistCount}
        onClose={() => setAccountOpen(false)}
        onJoinWaitlist={() => handleNavigate('home', 'waitlist')}
        onClearRecord={handleClearWaitlist}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
