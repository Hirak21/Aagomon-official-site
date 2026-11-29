import { cn } from '@/lib/utils';
import lockupLight from '@/assets/brand/aagomon-lockup.png';
import lockupDark from '@/assets/brand/aagomon-wordmark-cream.png';
import horizontalLight from '@/assets/brand/aagomon-logo-horizontal.png';

/**
 * AAGOMON logo.
 *
 * Uses the supplied brandkit lockup artwork directly — no redrawn marks.
 * Use `horizontal` in navigation bars so the welcoming gamosa namaskar hands
 * and AAGOMON wordmark stay crisp and balanced at compact heights.
 */
export const Logo = ({ dark = false, horizontal = false, size = 'md', className }) => {
  if (horizontal && !dark) {
    const heightClass = size === 'lg' ? 'h-12' : size === 'sm' ? 'h-9' : 'h-10 sm:h-11';
    return (
      <div className={cn('flex items-center', className)}>
        <img
          src={horizontalLight}
          alt="AAGOMON"
          className={cn('block w-auto shrink-0 object-contain', heightClass)}
          aria-hidden="true"
          focusable="false"
          draggable="false"
        />
      </div>
    );
  }

  const dimensions = size === 'lg' ? 48 : size === 'sm' ? 32 : 40;
  const dimClass = size === 'lg' ? 'h-12 w-12' : size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <img
        src={dark ? lockupDark : lockupLight}
        alt="AAGOMON"
        width={dimensions}
        height={dimensions}
        className={cn('block shrink-0 object-contain', dimClass)}
        aria-hidden="true"
        focusable="false"
        draggable="false"
      />
    </div>
  );
};
