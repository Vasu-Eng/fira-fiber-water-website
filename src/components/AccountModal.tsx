import { CheckCircle2, Droplets, MapPin, Trash2, X } from 'lucide-react';
import { WaitlistRecord } from '../types';

interface AccountModalProps {
  open: boolean;
  record: WaitlistRecord | null;
  waitlistCount: number;
  onClose: () => void;
  onJoinWaitlist: () => void;
  onClearRecord: () => void;
}

export function AccountModal({
  open,
  record,
  waitlistCount,
  onClose,
  onJoinWaitlist,
  onClearRecord,
}: AccountModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-on-surface/40 backdrop-blur-xs"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-modal-title"
        className="relative z-10 w-full max-w-md bg-surface rounded-xl shadow-2xl border border-surface-container-high p-6 animate-fira-in"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-surface-container-low">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
              Batch #01 Allocation
            </p>
            <h3
              id="account-modal-title"
              className="font-display text-xl font-bold text-primary mt-0.5"
            >
              {record ? 'Your VIP Waitlist Pass' : 'Reserve Priority Access'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {record ? (
          <div className="pt-5 flex flex-col gap-4">
            <div className="p-4 rounded-xl bg-surface-container-soft border border-surface-container-high flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <CheckCircle2 className="w-4 h-4 text-secondary" />
                  Confirmed Reservation
                </div>
                <span className="font-mono text-xs font-semibold text-primary-container tabular-nums">
                  {record.reservationCode}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-surface-container-high">
                <div>
                  <p className="text-on-surface-variant">Name</p>
                  <p className="font-semibold text-primary mt-0.5 truncate">{record.name}</p>
                </div>
                <div>
                  <p className="text-on-surface-variant">City</p>
                  <p className="font-semibold text-primary mt-0.5 inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-secondary" />
                    {record.city}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-on-surface-variant">Email</p>
                  <p className="font-semibold text-primary mt-0.5 truncate">{record.email}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-on-surface-variant">WhatsApp</p>
                  <p className="font-semibold text-primary mt-0.5 tabular-nums">+91 {record.phone}</p>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-surface-container-low text-xs text-on-surface-variant leading-relaxed">
              Your complimentary 3-day sample trial pass is queued for Batch #01 dispatch. You are among{' '}
              <strong className="text-primary tabular-nums">{waitlistCount.toLocaleString()}</strong>{' '}
              registered early supporters.
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={onClearRecord}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-error hover:underline cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear local pass
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="pt-5 flex flex-col gap-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-surface-container-soft">
              <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center shadow-sm shrink-0">
                <Droplets className="w-5 h-5 text-secondary" />
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                No reservation found on this device yet. Join{' '}
                <strong className="text-primary tabular-nums">{waitlistCount.toLocaleString()}</strong>{' '}
                early subscribers for Batch #01 priority access and a free 3-day trial pack.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJoinWaitlist();
              }}
              className="w-full h-11 rounded-lg bg-primary-container text-on-primary text-xs font-semibold uppercase tracking-[0.06em] hover:bg-primary transition-colors fira-cta-shadow cursor-pointer"
            >
              Join the Waitlist
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
