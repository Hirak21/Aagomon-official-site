import { Link } from 'react-router-dom';
import { ArrowRight, BedDouble, CalendarCheck, Sparkles } from 'lucide-react';
import { MarketingShell } from '@/components/marketing/MarketingShell';
import { Button } from '@/components/ui/button';

import brandLockup from '@/assets/brand/aagomon-lockup.png';
import heroFallback from '@/assets/landing/aagomon-reception-hero.jpg';
import hero480 from '@/assets/landing/aagomon-reception-hero-480.webp';
import hero768 from '@/assets/landing/aagomon-reception-hero-768.webp';
import hero1152 from '@/assets/landing/aagomon-reception-hero-1152.webp';
import hero1536 from '@/assets/landing/aagomon-reception-hero-1536.webp';

const heroWebpSrcSet = [
  `${hero480} 480w`,
  `${hero768} 768w`,
  `${hero1152} 1152w`,
  `${hero1536} 1536w`,
].join(', ');

const heroSizes = [
  '(min-width: 1280px) 608px',
  '(min-width: 1024px) calc(50vw - 52px)',
  '(min-width: 640px) calc(100vw - 64px)',
  'calc(100vw - 40px)',
].join(', ');

const roomStatuses = [
  { label: 'Vacant Ready', context: 'Guest-ready', dot: 'bg-success' },
  { label: 'Occupied', context: 'Active stay', dot: 'bg-primary' },
  { label: 'Cleaning', context: 'Turnover', dot: 'bg-warning' },
];

export default function LandingPage() {
  return (
    <MarketingShell>
      <link
        rel="preload"
        as="image"
        href={hero1536}
        imageSrcSet={heroWebpSrcSet}
        imageSizes={heroSizes}
        type="image/webp"
      />

      <section aria-labelledby="landing-hero-title" className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-28 top-8 h-72 w-72 rounded-full bg-gold-soft/60 blur-3xl"
            />

            <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-14 lg:py-12 xl:gap-20">
              <div className="max-w-2xl">
                <p className="inline-flex min-h-8 items-center rounded-full border border-border bg-card px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold-strong sm:text-xs">
                  Hospitality operations, simplified
                </p>

                <h1
                  id="landing-hero-title"
                  className="mt-6 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.025em] text-primary sm:text-5xl lg:text-[3.6rem] xl:text-6xl"
                >
                  Every room. Every guest. Every shift.
                  <span className="mt-2 block text-gold-strong [text-shadow:0_1px_0_#f2d8ad,0_2px_0_#8b6433,0_5px_14px_rgba(90,58,20,0.16)]">
                    In sync.
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                  Aagomon connects reservations, check-ins, live room status, guest services,
                  billing, checkout and housekeeping for independent hotels, guest houses and
                  homestays.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="min-h-12 px-6 text-sm font-bold shadow-raised">
                    <Link to="/contact">
                      Book a Live Demo
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-h-12 border-gold-strong bg-card px-6 text-sm font-bold text-primary hover:bg-gold-soft"
                  >
                    <Link to="/workflow">See How It Works</Link>
                  </Button>
                </div>

                <div className="mt-8 grid max-w-xl gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                  <p className="flex min-h-11 items-center gap-3 rounded-lg border border-border/80 bg-card/80 px-3">
                    <BedDouble aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-strong" />
                    Live room and stay status
                  </p>
                  <p className="flex min-h-11 items-center gap-3 rounded-lg border border-border/80 bg-card/80 px-3">
                    <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-strong" />
                    Connected room turnover
                  </p>
                </div>

                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Built in Guwahati for independent Indian properties
                </p>
              </div>

              <figure className="relative mx-auto w-full max-w-2xl lg:max-w-none">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] border border-gold/40 bg-primary shadow-raised lg:aspect-[5/6]">
                  <picture className="block h-full w-full">
                    <source type="image/webp" srcSet={heroWebpSrcSet} sizes={heroSizes} />
                    <img
                      src={heroFallback}
                      width="1536"
                      height="1048"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      alt="Warmly lit Aagomon reception desk with a brass service bell, branded Hospitality OS nameplate and dark navy interior"
                      className="h-full w-full object-cover object-[42%_58%] sm:object-[42%_60%] lg:object-[43%_58%]"
                    />
                  </picture>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1A11]/65 via-transparent to-[#2A1A11]/25"
                  />

                  {/* Signature welcoming crest over the reception photo's open left wall */}
                  <div
                    data-testid="hero-brand-seal"
                    className="absolute left-3 top-3 flex w-[112px] flex-col items-center rounded-2xl border border-[#E5B75E]/60 bg-[#FAF8F5]/95 px-2.5 py-2 text-center shadow-[0_14px_34px_-10px_rgba(42,26,17,0.6)] backdrop-blur-md sm:left-5 sm:top-5 sm:w-[138px] sm:px-3 sm:py-2.5"
                  >
                    <span
                      lang="as"
                      className="font-assamese text-[10px] font-semibold tracking-wide text-[#9A6B1E]"
                    >
                      স্বাগতম · Namaskar
                    </span>
                    <img
                      src={brandLockup}
                      alt="Aagomon welcoming namaskar hand gesture logo and wordmark"
                      className="mt-1 h-auto w-[86px] object-contain sm:w-[108px]"
                      draggable="false"
                    />
                  </div>

                  <div className="absolute right-3 top-3 w-[min(54%,14.5rem)] rounded-xl border border-white/70 bg-card/95 p-3 text-primary shadow-raised backdrop-blur-sm sm:right-5 sm:top-5 sm:p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-strong">
                          Product preview
                        </p>
                        <p className="mt-1 text-sm font-extrabold">Room status</p>
                      </div>
                      <BedDouble aria-hidden="true" className="h-5 w-5 text-gold-strong" />
                    </div>
                    <ul className="mt-3 space-y-2" aria-label="Example room statuses">
                      {roomStatuses.map((status) => (
                        <li key={status.label} className="flex items-center justify-between gap-3 text-xs">
                          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                            <span aria-hidden="true" className={`h-2 w-2 rounded-full ${status.dot}`} />
                            {status.label}
                          </span>
                          <span className="font-bold text-primary">{status.context}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="absolute bottom-3 right-3 w-[min(58%,13rem)] rounded-xl border border-white/70 bg-card/95 p-3 text-primary shadow-raised backdrop-blur-sm sm:bottom-5 sm:right-5 sm:p-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-success-soft text-success">
                        <CalendarCheck aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                          Shift handover
                        </p>
                        <p className="mt-0.5 text-xs font-extrabold sm:text-sm">Operations in sync</p>
                      </div>
                    </div>
                  </div>
                </div>
              </figure>
            </div>
          </section>
      </MarketingShell>
  );
}
