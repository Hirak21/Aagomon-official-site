import { cn } from '@/lib/utils';
import lockupLight from '@/assets/brand/aagomon-lockup.png';
import markTileLight from '@/assets/brand/aagomon-mark-light.png';
import wordmarkCream from '@/assets/brand/aagomon-wordmark-cream.png';
import horizontalLight from '@/assets/brand/aagomon-logo-horizontal.png';

/**
 * AAGOMON logo using official brandkit artwork.
 * When `dark` is true (default on Obsidian dark chrome), pairs the gamosa monogram
 * with the cream wordmark so contrast stays razor-sharp against `#3A3029` / `#463A30`.
 */
export const Logo = ({ dark = true, horizontal = false, size = 'md', className }) => {
  if (horizontal && dark) {
    const markSize = size === 'lg' ? 'h-9 w-9' : size === 'sm' ? 'h-7 w-7' : 'h-8 w-8 sm:h-9 sm:w-9';
    const wordHeight = size === 'lg' ? 'h-4 sm:h-5' : size === 'sm' ? 'h-3.5' : 'h-[15px] sm:h-[18px]';
    return (
      <div className={cn('flex items-center gap-2.5', className)}>
        <img
          src={markTileLight}
          alt=""
          width="36"
          height="36"
          className={cn('block shrink-0 rounded-lg border border-gold/30 object-cover', markSize)}
          aria-hidden="true"
          focusable="false"
          draggable="false"
        />
        <img
          src={wordmarkCream}
          alt="AAGOMON"
          className={cn('block w-auto shrink-0 object-contain', wordHeight)}
          aria-hidden="true"
          focusable="false"
          draggable="false"
        />
      </div>
    );
  }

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
        src={dark ? markTileLight : lockupLight}
        alt="AAGOMON"
        width={dimensions}
        height={dimensions}
        className={cn('block shrink-0 rounded-lg object-contain', dimClass)}
        aria-hidden="true"
        focusable="false"
        draggable="false"
      />
    </div>
  );
};
