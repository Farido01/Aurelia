import Image from 'next/image';
import { homeImages } from '../../../lib/homeImages';

export function WowSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8F5F0] px-6 py-28 sm:px-8 lg:px-10 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,163,115,0.14),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(92,64,46,0.08),transparent_30%)]" />
      <div className="relative mx-auto grid max-w-[1560px] grid-cols-12 gap-x-8 gap-y-12">
        <div className="col-span-12 flex flex-col justify-center gap-10 lg:col-span-5">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#E8E2DA] bg-white/70 px-4 py-2 text-[10px] uppercase tracking-[0.36em] text-[#625A52] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c08a56]" />
              Discover
            </div>
            <div className="space-y-4">
              <h2 className="font-serif text-6xl font-semibold leading-[0.88] text-[#181818] sm:text-7xl lg:text-[7rem]">
                DISCOVER
                <br />
                THE FUTURE
                <br />
                OF STYLE
              </h2>
              <p className="max-w-xl text-lg leading-[1.9] text-[#625A52]">
                A cinematic moment that lifts the entire collection. Minimal text, bold vision and a photographic frame that feels like the first scene of a fashion film.
              </p>
            </div>
            <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.32em] text-[#625A52]">
              <span className="h-px w-16 bg-[#c08a56]" />
              <span>Signature edit</span>
            </div>
          </div>
        </div>

        <div className="group relative col-span-12 min-h-[520px] overflow-hidden rounded-[2rem] border border-[#E8E2DA] bg-white shadow-[var(--shadow-soft-warm)] lg:col-span-7 lg:min-h-[620px]">
          <Image
            src={homeImages.discovery}
            alt="Discover the future of style"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-center opacity-95 transition duration-[900ms] ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_36%,rgba(0,0,0,0.16)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(0,0,0,0.2),transparent_30%)]" />
          <div className="absolute bottom-8 left-8 flex items-center gap-3 rounded-full border border-white/70 bg-white/[0.86] px-5 py-3 text-sm uppercase tracking-[0.32em] text-[#181818] shadow-float backdrop-blur-md">
            <span className="h-2.5 w-2.5 rounded-full bg-[#c08a56]" />
            new editorial drop
          </div>
          <div className="absolute right-8 top-8 h-16 w-px bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(255,255,255,0.0))]" />
        </div>
      </div>
    </section>
  );
}
