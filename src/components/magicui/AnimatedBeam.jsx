'use client';

import { useEffect, useId, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Adapted from @magicui/animated-beam using ResizeObserver + GPU SVG gradient flow
 * so beams track device coordinates cleanly without adding a duplicate Motion runtime.
 */
export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 4.2,
  delay = 0,
  pathColor = 'rgba(235, 214, 178, 0.16)',
  pathWidth = 2,
  pathOpacity = 0.25,
  gradientStartColor = '#F2C97D',
  gradientStopColor = '#DBA84B',
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
  active = true,
}) {
  const id = useId().replace(/:/g, '');
  const [pathD, setPathD] = useState('');
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    setReducedMotion(Boolean(mq?.matches));
    const onChange = (e) => setReducedMotion(e.matches);
    mq?.addEventListener?.('change', onChange);
    return () => mq?.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const updatePath = () => {
      if (!containerRef?.current || !fromRef?.current || !toRef?.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const rectA = fromRef.current.getBoundingClientRect();
      const rectB = toRef.current.getBoundingClientRect();

      const svgWidth = Math.max(1, containerRect.width);
      const svgHeight = Math.max(1, containerRect.height);
      setSvgDimensions({ width: svgWidth, height: svgHeight });

      const startX = rectA.left - containerRect.left + rectA.width / 2 + startXOffset;
      const startY = rectA.top - containerRect.top + rectA.height / 2 + startYOffset;
      const endX = rectB.left - containerRect.left + rectB.width / 2 + endXOffset;
      const endY = rectB.top - containerRect.top + rectB.height / 2 + endYOffset;

      const midX = (startX + endX) / 2;
      const controlY = (startY + endY) / 2 - curvature;
      setPathD(`M ${startX.toFixed(1)},${startY.toFixed(1)} Q ${midX.toFixed(1)},${controlY.toFixed(1)} ${endX.toFixed(1)},${endY.toFixed(1)}`);
    };

    let ro;
    if (typeof ResizeObserver !== 'undefined' && containerRef?.current) {
      ro = new ResizeObserver(updatePath);
      ro.observe(containerRef.current);
      if (fromRef?.current) ro.observe(fromRef.current);
      if (toRef?.current) ro.observe(toRef.current);
    }

    const rafId = window.requestAnimationFrame(updatePath);
    window.addEventListener('resize', updatePath, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updatePath);
      ro?.disconnect();
    };
  }, [containerRef, fromRef, toRef, curvature, startXOffset, startYOffset, endXOffset, endYOffset]);

  if (!pathD || svgDimensions.width <= 2 || svgDimensions.height <= 2) {
    return null;
  }

  return (
    <svg
      fill="none"
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none absolute left-0 top-0 transform-gpu', className)}
      viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
    >
      <path
        d={pathD}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap="round"
      />
      <path
        d={pathD}
        stroke={`url(#beam-${id})`}
        strokeWidth={pathWidth}
        strokeOpacity={active ? 0.92 : 0.45}
        strokeLinecap="round"
        strokeDasharray={reducedMotion ? undefined : '16 140'}
        style={
          reducedMotion || !active
            ? undefined
            : {
                animation: `aagomon-beam-flow ${duration}s linear ${delay}s infinite ${reverse ? 'reverse' : 'normal'}`,
              }
        }
      />
      <defs>
        <linearGradient
          id={`beam-${id}`}
          gradientUnits="userSpaceOnUse"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor={gradientStartColor} stopOpacity="0" />
          <stop offset="30%" stopColor={gradientStartColor} stopOpacity="1" />
          <stop offset="70%" stopColor={gradientStopColor} stopOpacity="1" />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
