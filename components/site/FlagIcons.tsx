import type { Locale } from "@/lib/i18n/config";

type FlagProps = { className?: string };

const box = {
  viewBox: "0 0 60 40",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": true,
} as const;

function FranceFlag({ className }: FlagProps) {
  return (
    <svg {...box} className={className}>
      <rect width="20" height="40" fill="#002395" />
      <rect x="20" width="20" height="40" fill="#FFFFFF" />
      <rect x="40" width="20" height="40" fill="#ED2939" />
    </svg>
  );
}

function UnitedKingdomFlag({ className }: FlagProps) {
  return (
    <svg {...box} className={className}>
      <rect width="60" height="40" fill="#012169" />
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="8" />
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="13" />
      <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="8" />
    </svg>
  );
}

function TunisiaFlag({ className }: FlagProps) {
  return (
    <svg {...box} className={className}>
      <rect width="60" height="40" fill="#E70013" />
      <circle cx="30" cy="20" r="12" fill="#FFFFFF" />
      <circle cx="31" cy="20" r="8" fill="#E70013" />
      <circle cx="33.5" cy="20" r="6.5" fill="#FFFFFF" />
      <path
        d="M34,16 L34.94,18.71 L37.8,18.76 L35.52,20.49 L36.35,23.24 L34,21.6 L31.65,23.24 L32.48,20.49 L30.2,18.76 L33.06,18.71 Z"
        fill="#E70013"
      />
    </svg>
  );
}

export const flags: Record<Locale, (props: FlagProps) => React.ReactElement> = {
  fr: FranceFlag,
  en: UnitedKingdomFlag,
  ar: TunisiaFlag,
};
