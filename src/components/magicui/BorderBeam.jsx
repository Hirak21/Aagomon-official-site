import { cn } from '@/lib/utils';

/**
 * Adapted from @magicui/border-beam using pure GPU CSS conic/offset mask animation
 * tuned strictly to Aagomon Burnished Gold (#DBA84B / #F2C97D) + Assamese Crimson (#8F2418).
 */
export function BorderBeam({
  className,
  size = 180,
  duration = 9,
  delay = 0,
  colorFrom = '#F2C97D',
  colorTo = '#8F2418',
  borderWidth = 1,
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]',
        className,
      )}
      style={{ padding: `${borderWidth}px` }}
    >
      <div
        className="aagomon-border-beam-runner absolute aspect-square"
        style={{
          width: `${size}px`,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
          animation: `aagomon-border-beam ${duration}s linear ${-delay}s infinite`,
        }}
      />
    </div>
  );
}
