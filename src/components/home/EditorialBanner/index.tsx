import Image from 'next/image';
import { homeImages } from '../../../lib/homeImages';
import { Magnetic, Reveal } from '../../motion';
import { ArrowRightIcon } from '../../ui/Icons';
import { BrandBadge } from '../../ui/BrandBadge';

export function EditorialBanner() {
  return (
    <section className="relative overflow-hidden py-8 lg:py-12 bg-[#0c0b09] text-white">
      {/* Ambient warm glow */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-[600px] w-[600px]"
        style={{
          background: 'radial-gradient(circle at 0% 0%, rgba(156,122,70,0.09) 0%, transparent 65%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#9c7a46]/40 to-transparent" />

      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

          {/* Left Column — Photo with AURELIA Hairline Frame */}
          <Reveal mode="fade" className="group relative aurelia-image-frame aurelia-image-frame-dark min-h-[520px] lg:min-h-[600px] overflow-hidden shadow-2xl">
            <Image
              src={homeImages.editorial}
              alt="Журнальный снимок AURELIA"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center transition duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />

            <div className="absolute bottom-10 left-10 right-10 z-20 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-5 bg-[#9c7a46]" />
                <span className="font-mono text-[8.5px] uppercase tracking-[0.35em] text-[#9c7a46]">
                  AURELIA EDITORIAL · VII
                </span>
              </div>
              <h3 className="font-serif text-2xl font-normal leading-[1.1] text-white">
                Тихая роскошь в движении
              </h3>
            </div>
          </Reveal>

          {/* Right Column — Content */}
          <Reveal className="flex flex-col justify-center lg:pl-8 xl:pl-16">
            <BrandBadge number="VII" label="BRAND PHILOSOPHY" dark className="mb-8" />

            <h2
              className="font-serif font-normal leading-[1.06] text-white"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
            >
              Скрытая сила<br /> <span className="italic text-[#9c7a46]">новой классики.</span>
            </h2>

            <div className="aurelia-divider">
              <div className="aurelia-divider-line" />
              <div className="aurelia-divider-dot" />
            </div>

            <p className="mt-4 text-sm leading-[1.9] text-stone-400 max-w-md">
              Мы создаём одежду как кинематографический момент. Минимум громких слов, максимум впечатления — премиальные тактильные ткани и безупречная посадка на годы вперёд.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Magnetic className="inline-flex">
                <a
                  href="#catalog"
                  className="group inline-flex h-[52px] items-center justify-center gap-3 bg-white px-9 text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-950 transition-all duration-300 hover:bg-[#9c7a46] hover:text-white"
                >
                  Читать историю
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Magnetic>

              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#9c7a46] border border-[#9c7a46]/30 px-5 py-3 bg-[#9c7a46]/5">
                ЛИМИТИРОВАННЫЙ ТИРАЖ
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
