interface LogoProps {
  className?: string
  showWordmark?: boolean
  size?: number
}

export function Logo({ className = '', showWordmark = true, size = 32 }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo-icon.png"
        alt="Aagomon logo"
        width={size}
        height={size}
        aria-hidden="true"
        focusable="false"
        className="block"
      />
      {showWordmark && (
        <span className="text-[1.18rem] font-extrabold tracking-tight text-ink">
          Aagomon
        </span>
      )}
    </span>
  )
}
