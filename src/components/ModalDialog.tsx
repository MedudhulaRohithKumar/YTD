import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  wide?: boolean;
  children: React.ReactNode;
}

export const ModalDialog: React.FC<ModalDialogProps> = ({ open, onClose, title, subtitle, wide, children }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useRef(`dlg-title-${Math.random().toString(36).slice(2, 8)}`).current;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === ref.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      data-wide={wide ? 'true' : undefined}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="rounded-xl glass-panel border gold-ceremonial-border overflow-hidden shadow-2xl shadow-black/75">
        <div className="flex items-start justify-between gap-4 px-6 py-4 bg-temple-inverse/65 border-b border-temple-outline-dim/70">
          <div>
            <h1 id={titleId} className="font-headline text-lg sm:text-xl font-bold text-temple-gold-bright leading-tight">
              {title}
            </h1>
            {subtitle && <p className="text-xs text-temple-muted mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-temple-outline-dim text-temple-muted hover:text-temple-gold hover:border-temple-gold transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 max-h-[82vh] overflow-y-auto">{children}</div>
      </div>
    </dialog>
  );
};
