export type PageRoute = 'home' | 'about' | 'contact';

export type Language = 'en' | 'hi';

export type LegalDocType = 'privacy' | 'terms' | null;

export interface WaitlistRecord {
  name: string;
  email: string;
  phone: string;
  city: string;
  consent: boolean;
  submittedAt: string;
  reservationCode: string;
}

export interface ContactInquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface B2BInquiryRecord {
  id: string;
  organization: string;
  businessType: string;
  volumeTier: string;
  city: string;
  contactPerson: string;
  workEmail: string;
  submittedAt: string;
}

export interface MealOption {
  id: string;
  label: string;
  labelHi: string;
  carbs: number;
  fibre: number;
  spike: string;
  spikeHi: string;
  outcome: string;
  outcomeHi: string;
}
