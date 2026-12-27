/**
 * Server-side tariff verification & booking ID generator for AWS Amplify Gen 2.
 * Prevents client-side price tampering for Darshan, Arjitha Seva, Accommodation & e-Hundi.
 */

const DARSHAN_PRICES: Record<string, { name: string; price: number }> = {
  sarva: { name: 'Sarva Darshan (Free)', price: 0 },
  'athi-seeghra': { name: 'Athi Seeghra Darshan', price: 100 },
  seeghra: { name: 'Seeghra Darshan', price: 150 },
  vip: { name: 'VIP Break Darshan', price: 300 },
};

const SEVA_PRICES: Record<string, { name: string; price: number }> = {
  suprabhatam: { name: 'Suprabhatam', price: 50 },
  nijabhishekam: { name: 'Nijabhishekam (Daily)', price: 100 },
  'nitya-kalyanotsavam': { name: 'Nitya Kalyanotsavam', price: 1250 },
  'sudarshana-homam': { name: 'Sudarshana Narasimha Homam', price: 1116 },
  'lakshmi-narasimha-homam': { name: 'Sri Lakshmi Narasimha Homam', price: 1116 },
  'swathi-abhishekam': { name: 'Swathi Astothara Shathagatabhishekam', price: 750 },
};

const ROOM_RATES: Record<string, { name: string; nonAc: number; ac: number }> = {
  'haritha-cottage': { name: 'Haritha Hilltop Cottages', nonAc: 400, ac: 1000 },
  'shiva-sadan': { name: 'Shiva Sadan (Uphill)', nonAc: 100, ac: 500 },
  'temple-guesthouse': { name: 'Devasthanam AC Suites', nonAc: 1000, ac: 2000 },
  'prakash-sadan': { name: 'Prakash Sadan (Downhill)', nonAc: 100, ac: 400 },
};

interface VerifiedBookingArgs {
  type: 'Darshan' | 'Seva' | 'Accommodation' | 'e-Hundi';
  serviceId?: string;
  title?: string;
  date: string;
  slot?: string;
  persons?: number;
  nights?: number;
  roomTier?: 'AC' | 'Non-AC';
  extraLaddus?: number;
  customAmount?: number;
  devoteeName: string;
}

export const handler = async (event: { arguments: VerifiedBookingArgs }) => {
  const args = event.arguments;
  const persons = Math.max(1, Math.min(10, Math.floor(args.persons || 1)));
  const nights = Math.max(1, Math.min(7, Math.floor(args.nights || 1)));
  const extraLaddus = Math.max(0, Math.min(30, Math.floor(args.extraLaddus || 0)));

  let verifiedAmount = 0;
  let resolvedTitle = args.title || args.type;

  if (args.type === 'Darshan') {
    const tier = args.serviceId ? DARSHAN_PRICES[args.serviceId] : undefined;
    const unit = tier ? tier.price : 150;
    resolvedTitle = tier ? tier.name : resolvedTitle;
    verifiedAmount = unit * persons + extraLaddus * 30;
  } else if (args.type === 'Seva') {
    const seva = args.serviceId ? SEVA_PRICES[args.serviceId] : undefined;
    resolvedTitle = seva ? seva.name : resolvedTitle;
    verifiedAmount = seva ? seva.price : Math.max(50, Math.floor(args.customAmount || 0));
  } else if (args.type === 'Accommodation') {
    const block = args.serviceId ? ROOM_RATES[args.serviceId] : undefined;
    const rate = block ? (args.roomTier === 'AC' ? block.ac : block.nonAc) : 500;
    resolvedTitle = block ? `${block.name} (${args.roomTier || 'Non-AC'})` : resolvedTitle;
    verifiedAmount = rate * nights;
  } else {
    const offering = Math.floor(args.customAmount || 0);
    if (offering < 11) {
      throw new Error('Minimum e-Hundi sacred offering is INR 11.');
    }
    verifiedAmount = offering;
  }

  const prefix =
    args.type === 'Darshan'
      ? 'DRN'
      : args.type === 'Seva'
      ? 'SEV'
      : args.type === 'Accommodation'
      ? 'ACC'
      : 'HND';
  const refId = `YGD-${prefix}-${Math.floor(10000 + Math.random() * 89999)}`;

  return {
    refId,
    title: resolvedTitle,
    amount: verifiedAmount,
    status: args.type === 'e-Hundi' ? 'Completed' : 'Confirmed',
    verifiedAt: new Date().toISOString(),
  };
};
