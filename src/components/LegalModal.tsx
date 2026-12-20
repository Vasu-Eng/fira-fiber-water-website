import { X } from 'lucide-react';
import { LegalDocType } from '../types';

interface LegalModalProps {
  doc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  if (!doc) return null;

  const isPrivacy = doc === 'privacy';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-on-surface/40 backdrop-blur-xs"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="relative z-10 w-full max-w-lg bg-surface rounded-xl shadow-2xl border border-surface-container-high p-6 animate-fira-in max-h-[85vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-surface-container-low">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
              FIRA Beverages Private Limited
            </p>
            <h3
              id="legal-modal-title"
              className="font-display text-xl font-bold text-primary mt-0.5"
            >
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-4 space-y-3 text-sm leading-relaxed text-on-surface-variant">
          {isPrivacy ? (
            <>
              <p>
                In this pre-launch web preview, details submitted through the waitlist or inquiry forms are stored locally in your browser so you can review your reservation pass.
              </p>
              <p>
                When FIRA commercial pre-orders launch, waitlist contact information (name, email, phone number, and city) will be used strictly to notify you about Batch #01 dispatch availability and sample pack delivery.
              </p>
              <p>
                We never sell personal data to third-party advertisers. For any data questions, write to{' '}
                <a href="mailto:hello@fira.co.in" className="text-primary font-semibold hover:underline">
                  hello@fira.co.in
                </a>.
              </p>
            </>
          ) : (
            <>
              <p>
                FIRA is formulated and categorized as a functional dietary beverage containing 7.5g of soluble resistant dextrin per 500ml bottle. It is not a medicine, cure, or treatment for any medical condition.
              </p>
              <p>
                Recommended intake is strictly one 500ml bottle per day, preferably consumed alongside a meal. Excess consumption may cause mild loose motions as your digestive flora adapts.
              </p>
              <p>
                FSSAI Lic. No. 10020011000842. Pre-launch allocation dates and city timelines are subject to production readiness and distribution partner onboarding.
              </p>
            </>
          )}
        </div>

        <div className="pt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
