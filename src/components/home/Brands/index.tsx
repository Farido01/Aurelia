import { Reveal } from '../../motion';

interface BrandsProps {
  logos: string[];
}

export function Brands({ logos }: BrandsProps) {
  return (
    <section className="py-8 sm:py-16 lg:py-24 border-y border-stone-200/80 bg-[#fcfbf7]">
      <div className="mx-auto max-w-[1560px] px-3 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-8">
          <div className="max-w-xs text-center md:text-left">
            <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#c5a880]">ПАРТНЕРСКИЕ ДОМА МОДЫ</span>
            <h3 className="mt-0.5 sm:mt-1 font-serif text-lg sm:text-2xl font-normal text-stone-950">Дизайнерский альянс</h3>
          </div>

          {/* Clean Typography Brand Ticker separated by subtle vertical dividers */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-12 md:justify-end">
            {logos.map((brand, idx) => (
              <div key={brand} className="flex items-center gap-4 sm:gap-12">
                <span className="font-serif text-sm sm:text-2xl font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-stone-800 transition hover:text-[#c5a880]">
                  {brand}
                </span>
                {idx < logos.length - 1 && (
                  <span className="h-3 sm:h-4 w-px bg-stone-300 inline-block" />
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
