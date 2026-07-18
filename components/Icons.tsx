type IconProps = { size?: number; className?: string }

export const HeartIcon = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M12 20.5S3.5 15 3.5 8.9C3.5 6.2 5.6 4 8.2 4c1.7 0 3 .9 3.8 2.2C12.8 4.9 14.1 4 15.8 4c2.6 0 4.7 2.2 4.7 4.9C20.5 15 12 20.5 12 20.5z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
)

export const UserIcon = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.6" />
    <path d="M5.5 19.5c.7-3.3 3.3-5 6.5-5s5.8 1.7 6.5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const ChevronDown = ({ size = 16, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ArrowRight = ({ size = 18, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const CheckIcon = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const PinIcon = ({ size = 16, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export const ClockIcon = ({ size = 16, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M12 8v4.3l2.8 1.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const PlayIcon = ({ size = 18, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M8 5.5v13l11-6.5-11-6.5z" fill="currentColor" />
  </svg>
)

export const CalendarIcon = ({ size = 24, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3.5" y="5" width="17" height="15" rx="3" stroke="currentColor" strokeWidth="1.6" />
    <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const PercentIcon = ({ size = 24, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M6 18L18 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="7.5" cy="7.5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="16.5" cy="16.5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export const CarIcon = ({ size = 24, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M4 16v-2.4l1.7-4.1A2 2 0 017.5 8.2h9a2 2 0 011.8 1.3l1.7 4.1V16"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M3.5 16h17M4 16v2M20 16v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="7.5" cy="16.2" r="1.5" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="16.5" cy="16.2" r="1.5" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export const BankIcon = ({ size = 24, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M4 9.5L12 4l8 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M5.5 10v7M9.5 10v7M14.5 10v7M18.5 10v7M4 20h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const StarIcon = ({ size = 16, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.35 6.1 20.4l1.1-6.47L2.5 9.35l6.5-.95L12 2.5z" />
  </svg>
)

export const QuoteIcon = ({ size = 30, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" className={className}>
    <path d="M13 8c-3.9 1.4-6.2 4.5-6.2 8.7V24H14v-7.3h-3.4c.2-2.2 1.4-3.6 3.6-4.4L13 8zm11 0c-3.9 1.4-6.2 4.5-6.2 8.7V24H25v-7.3h-3.4c.2-2.2 1.4-3.6 3.6-4.4L24 8z" />
  </svg>
)

export const PhoneIcon = ({ size = 18, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M6.5 4h3l1.3 3.3-2 1.4a11 11 0 004.5 4.5l1.4-2 3.3 1.3v3a1.5 1.5 0 01-1.6 1.5C11.6 20.4 4.6 13.4 4.9 5.6A1.5 1.5 0 016.5 4z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
)

export const solutionIcon = {
  calendar: CalendarIcon,
  percent: PercentIcon,
  car: CarIcon,
  bank: BankIcon,
}

export const Logo = ({ className }: { className?: string }) => (
  <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden>
      <rect width="32" height="32" rx="7" fill="var(--green)" />
      <path
        d="M10 8h7.2c3 0 5 1.5 5 4.2 0 1.7-.9 2.9-2.4 3.5 1.9.5 3 1.9 3 4 0 3-2.2 4.3-5.4 4.3H10V8zm4 6.4h2.6c1.2 0 1.9-.6 1.9-1.6s-.7-1.5-1.9-1.5H14v3.1zm0 6.2h2.9c1.3 0 2-.6 2-1.7 0-1.1-.7-1.7-2.1-1.7H14v3.4z"
        fill="#fff"
      />
    </svg>
    <span style={{ fontWeight: 800, fontSize: 19, letterSpacing: '-0.02em' }}>
      BIY<span style={{ color: 'var(--green)' }}>.</span>COM
    </span>
  </span>
)
