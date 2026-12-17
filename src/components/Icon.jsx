import {
  Coins, Gem, Diamond, Disc2, Unlock, CalendarClock, ArrowLeftRight, TrendingUp, Banknote, BadgeCheck,
  ScanSearch, Cpu, ShieldCheck, Wallet, BadgeIndianRupee, Microscope, Layers, Zap, Landmark, Building2,
  IndianRupee, CalendarRange, Repeat, Receipt, AlertTriangle, Scale, FileCheck2, HandCoins,
} from 'lucide-react'

const map = {
  Coins, Gem, Diamond, Disc2, Unlock, CalendarClock, ArrowLeftRight, TrendingUp, Banknote, BadgeCheck,
  ScanSearch, Cpu, ShieldCheck, Wallet, BadgeIndianRupee, Microscope, Layers, Zap, Landmark, Building2,
  IndianRupee, CalendarRange, Repeat, Receipt, AlertTriangle, Scale, FileCheck2, HandCoins,
}

export default function Icon({ name, ...props }) {
  const C = map[name] || Gem
  return <C strokeWidth={1.5} {...props} />
}

/** Brand WhatsApp emblem inheriting `currentColor`. */
export function WhatsAppIcon({ size = 18, className, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.87L2 22l5.28-1.38A9.91 9.91 0 1 0 12.04 2Zm5.78 14.07c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12a17.4 17.4 0 0 1-1.72-.63c-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.05-2.52c.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.53.26.62.87 2.13.95 2.28.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.58.35.07.13.07.75-.17 1.43Z" />
    </svg>
  )
}
