import React from 'react';
import { Printer, CheckCircle2, Calendar, Users, MapPin, IndianRupee } from 'lucide-react';
import { BookingRecord } from '../context/AppContext';
import { ModalDialog } from './ModalDialog';

function DeterministicQR({ code }: { code: string }) {
  const size = 11;
  let hash = 0;
  for (let i = 0; i < code.length; i++) {
    hash = (hash * 31 + code.charCodeAt(i)) >>> 0;
  }
  const cells: React.ReactElement[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const corner =
        (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);
      const border =
        corner && (r === 0 || r === 2 || r === size - 1 || r === size - 3 || c === 0 || c === 2 || c === size - 1 || c === size - 3);
      const filled = corner ? border || (r === 1 && c === 1) || (r === 1 && c === size - 2) || (r === size - 2 && c === 1) : ((hash >> ((r * size + c) % 24)) & 1) === 1;
      if (filled) {
        cells.push(<rect key={`${r}-${c}`} x={c * 8 + 4} y={r * 8 + 4} width={7} height={7} rx={1} fill="#081636" />);
      }
    }
  }
  return (
    <svg viewBox="0 0 96 96" className="w-24 h-24 rounded-md bg-temple-gold-bright p-1.5 shrink-0" aria-label={`Verification QR code for ${code}`}>
      {cells}
    </svg>
  );
}

export const PassModal: React.FC<{ booking: BookingRecord | null; onClose: () => void }> = ({ booking, onClose }) => {
  if (!booking) return null;
  return (
    <ModalDialog
      open={!!booking}
      onClose={onClose}
      title={booking.type === 'e-Hundi' ? 'Sacred Offering Receipt' : 'Devasthanam Digital e-Pass'}
      subtitle={`Reference ID: ${booking.id} • Demo Confirmation`}
    >
      <div className="space-y-6">
        <div className="flex items-center gap-3 p-4 rounded-lg bg-success/10 border border-success/35">
          <CheckCircle2 className="w-6 h-6 text-success shrink-0" />
          <div>
            <p className="font-semibold text-temple-text">
              {booking.type === 'e-Hundi'
                ? 'Om Namo Narasimhaya — Your Sacred Offering is Recorded'
                : `${booking.title} — ${booking.status}`}
            </p>
            <p className="text-xs text-temple-muted">
              Saved to your Devotee Account history on this device. Please note this is a frontend demo receipt.
            </p>
          </div>
        </div>

        <div className="rounded-xl border gold-ceremonial-border bg-temple-low/60 p-5 flex flex-col sm:flex-row gap-5 items-center sm:items-start">
          <DeterministicQR code={booking.id} />
          <div className="flex-1 space-y-2.5 text-sm w-full">
            <div className="flex justify-between gap-4 border-b border-temple-outline-dim pb-2">
              <span className="text-temple-muted">Pass Type</span>
              <span className="font-semibold text-temple-gold-bright">{booking.type}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-temple-outline-dim pb-2">
              <span className="text-temple-muted">Service</span>
              <span className="font-semibold text-right">{booking.title}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-temple-outline-dim pb-2">
              <span className="text-temple-muted">Primary Devotee</span>
              <span className="font-semibold">{booking.devoteeName}</span>
            </div>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-temple-muted">
              <span className="inline-flex items-center gap-1 font-mono">
                <Calendar className="w-3.5 h-3.5 text-temple-gold" /> {booking.date}
              </span>
              {booking.slot && (
                <span className="inline-flex items-center gap-1 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-temple-gold" /> {booking.slot}
                </span>
              )}
              {booking.persons && (
                <span className="inline-flex items-center gap-1 font-mono">
                  <Users className="w-3.5 h-3.5 text-temple-gold" /> {booking.persons} devotee(s)
                </span>
              )}
              {booking.gotram && <span className="text-temple-gold-bright">Gotram: {booking.gotram}</span>}
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-temple-outline-dim">
              <span className="text-temple-muted">Total Amount</span>
              <span className="inline-flex items-center font-mono text-lg font-bold text-temple-gold-bright tabular-nums">
                <IndianRupee className="w-4 h-4" />
                {booking.amount === 0 ? 'Free' : booking.amount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-temple-gold/50 text-temple-gold hover:bg-temple-gold/10 font-semibold text-sm cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Print Pass
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded bg-temple-gold text-temple-on-gold font-semibold text-sm hover:bg-temple-gold-bright cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </ModalDialog>
  );
};
