import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../types';
import { AMENITIES, IMAGES } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';

interface AmenitiesPageProps {
  onNavigate: (route: PageRoute) => void;
}

const GROUPS: ('Core Comfort' | 'Room & Bath' | 'Yatra & Arrival')[] = [
  'Core Comfort',
  'Room & Bath',
  'Yatra & Arrival',
];

export function AmenitiesPage({ onNavigate }: AmenitiesPageProps) {
  return (
    <div className="animate-page-reveal">
      {/* Header Split */}
      <section className="border-b border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-5 sm:px-8 lg:pr-12 py-12 sm:py-16 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#8A6D3B] mb-2">Amenities &amp; Facilities</p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141413] mb-4">
              Practical pilgrim comforts, thoughtfully maintained
            </h1>
            <p className="text-base text-[#52524E] leading-relaxed mb-6">
              From round-the-clock water and morning hot water to luggage storage and parking
              guidance, Vimal Bhawan focuses on the dependable basics that make a Parasnath yatra
              peaceful for elders, families, and groups.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A2F] hover:text-[#162B23] underline underline-offset-4 self-start cursor-pointer"
            >
              <span>Compare room categories</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-[#F3F2EE] overflow-hidden">
            <ResilientImage
              src={IMAGES.courtyard}
              alt="Shaded stone veranda and peaceful courtyard garden at Vimal Bhawan"
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Grouped Amenities Directory */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16">
        {GROUPS.map((group) => {
          const items = AMENITIES.filter((a) => a.group === group);
          return (
            <div key={group}>
              <div className="pb-4 border-b border-[#141413] mb-2 flex items-baseline justify-between gap-4">
                <h2 className="font-display text-3xl font-medium text-[#141413]">{group}</h2>
                <span className="text-xs text-[#6E6D67] tabular-nums">{items.length} facilities</span>
              </div>

              <div className="divide-y divide-[#E5E4DF]">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                  >
                    <p className="md:col-span-1 text-xs font-medium text-[#8A6D3B] tabular-nums">
                      {item.number}.
                    </p>
                    <h3 className="md:col-span-4 font-display text-2xl font-medium text-[#141413]">
                      {item.name}
                    </h3>
                    <p className="md:col-span-5 text-sm text-[#52524E] leading-relaxed">
                      {item.detail}
                    </p>
                    <p className="md:col-span-2 md:text-right text-xs text-[#6E6D67]">
                      {item.availability}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Early Yatra Readiness Band */}
      <section className="border-t border-[#E5E4DF] bg-[#F3F2EE]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <p className="text-xs font-medium text-[#8A6D3B] mb-2">Yatra Preparation</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141413] mb-3">
              Designed for early-morning Shikharji departures
            </h2>
            <p className="text-sm text-[#52524E] leading-relaxed max-w-xl">
              Pilgrims typically begin the Shri Sammed Shikharji parikrama well before sunrise.
              Let the front desk know your arrival train time, senior-citizen ground-floor needs,
              or luggage storage request in advance so the transition stays effortless.
            </p>
          </div>
          <div className="md:col-span-5 flex flex-wrap md:justify-end gap-3">
            <button
              type="button"
              onClick={() => onNavigate('policies')}
              className="px-5 py-3 text-sm font-medium text-[#141413] border border-[#CECCC4] bg-[#FFFFFF] hover:border-[#141413] transition-colors cursor-pointer"
            >
              Read Check-in Policies
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 text-sm font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors cursor-pointer"
            >
              Coordinate Arrival
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
