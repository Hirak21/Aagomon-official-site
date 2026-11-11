import type { ReactNode } from 'react'

export function MacBookFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <div className="relative rounded-2xl bg-ink p-2.5 shadow-float">
        <div className="overflow-hidden rounded-xl bg-canvas">{children}</div>
      </div>
      {/* base */}
      <div className="relative mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-xl bg-gradient-to-b from-ink to-black/80">
        <div className="absolute left-1/2 top-1 h-1 w-16 -translate-x-1/2 rounded-full bg-white/10" />
      </div>
    </div>
  )
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-[200px]">
      <div className="rounded-[2.2rem] bg-ink p-2 shadow-float">
        <div className="relative overflow-hidden rounded-[1.7rem] bg-canvas">
          <div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-ink" />
          <div className="pt-4">{children}</div>
        </div>
      </div>
    </div>
  )
}
