import Image from 'next/image';
import type { Testimonial } from '../../../types/home';
import { Reveal, StaggerGroup, StaggerItem } from '../../motion';
import { StarIcon, SparklesIcon } from '../../ui/Icons';

interface TestimonialsProps {
  items: Testimonial[];
}

export function Testimonials({ items }: TestimonialsProps) {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-8 items-stretch">
          <Reveal as="article" className="col-span-12 rounded-3xl border border-[#e8e4dc]/70 bg-white p-8 sm:p-12 shadow-lg lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c5a880]">
                <SparklesIcon className="h-3.5 w-3.5" />
                <span>Отзывы клиентов</span>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-tight text-stone-950">
                Доверие и безупречные впечатления.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone-600">
                Личные впечатления наших покупателей о качестве тканей, крое и премиальном сервисе AURELIA.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-stone-100 flex items-center gap-3">
              <div className="flex text-[#c5a880]">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <span className="text-xs font-semibold text-stone-900">Средняя оценка 4.96 из 5</span>
            </div>
          </Reveal>

          <StaggerGroup className="col-span-12 grid gap-6 lg:col-span-8 sm:grid-cols-3">
            {items.map((item) => (
              <StaggerItem key={item.name} hover="lift">
                <div className="h-full flex flex-col justify-between rounded-2xl border border-[#e8e4dc]/70 bg-white p-6 shadow-sm transition hover:shadow-lg hover:border-stone-300">
                  <div>
                    <div className="flex items-center gap-1 text-[#c5a880] mb-4">
                      {[...Array(item.rating)].map((_, index) => (
                        <StarIcon key={index} className="h-3.5 w-3.5" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-stone-700 italic">“{item.text}”</p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-stone-100 pt-4">
                    <div className="relative flex h-10 w-10 overflow-hidden rounded-full bg-stone-100 font-serif font-semibold text-stone-700">
                      {item.avatar ? (
                        <Image src={item.avatar} alt={item.name} fill sizes="40px" className="object-cover" />
                      ) : (
                        <span className="m-auto text-sm">{item.name[0]}</span>
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-stone-950">{item.name}</p>
                      <p className="text-[10px] text-stone-500 uppercase tracking-wider">Подтверждённая покупка</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
