import { useState } from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { PageRoute, RoomCategory, StayQuery } from '../types';
import { ROOMS, buildWhatsAppUrl, formatINR } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { FloorplanIllustration } from '../components/FloorplanIllustration';

interface RoomsPageProps {
  stay: StayQuery;
  onStayChange: (next: StayQuery) => void;
  onNavigate: (route: PageRoute) => void;
}

const FILTER_TABS: { id: RoomCategory; label: string }[] = [
  { id: 'all', label: 'All Stays' },
  { id: 'ac', label: 'AC Rooms' },
  { id: 'non-ac', label: 'Non-AC Rooms' },
  { id: 'group', label: 'Group & Sangh' },
];

export function RoomsPage({ stay, onStayChange, onNavigate }: RoomsPageProps) {
  const [filter, setFilter] = useState<RoomCategory>('all');

  const visibleRooms =
    filter === 'all' ? ROOMS : ROOMS.filter((room) => room.category === filter);

  const handleInquire = (roomId: string) => {
    onStayChange({ ...stay, roomId });
    onNavigate('contact');
  };

  return (
    <div className="animate-page-reveal">
      {/* Page Header */}
      <section className="border-b border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <p className="text-xs font-medium text-[#8A6D3B] mb-2">Rooms &amp; Stays</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141413] mb-4">
                Calm accommodation for families, elders, and yatri groups
              </h1>
              <p className="text-base text-[#52524E] leading-relaxed">
                Every stay option offers spotless white linens, dependable water supply, and quiet
                rest near Samundar and the Parasnath foothills. Indicative rates below remain
                subject to confirmation on call.
              </p>
            </div>

            {/* Functional segmented filter tabs */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F3F2EE] shrink-0 self-start md:self-auto"
              role="tablist"
              aria-label="Filter rooms by category"
            >
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FFFFFF] text-[#141413] border border-[#E5E4DF]'
                        : 'text-[#52524E] border border-transparent hover:text-[#141413]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Room Listing Grid */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleRooms.map((room) => (
            <article
              key={room.id}
              className="border border-[#E5E4DF] bg-[#FFFFFF] flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F3F2EE]">
                {room.visualType === 'floorplan' ? (
                  <FloorplanIllustration
                    variant={room.id === 'non-ac-elder-ground' ? 'elder' : 'wing'}
                  />
                ) : (
                  <ResilientImage
                    src={room.image || ''}
                    alt={room.imageAlt || room.name}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                    fallbackLabel={room.name}
                  />
                )}
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <p className="text-xs text-[#6E6D67] mb-2">
                  {room.capacityLabel} · {room.coolingLabel} · {room.bathLabel}
                </p>

                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#141413] mb-3">
                  {room.name}
                </h2>

                <p className="text-sm text-[#52524E] leading-relaxed mb-5">{room.description}</p>

                <ul className="space-y-1.5 text-sm text-[#141413] mb-6 border-t border-[#E5E4DF] pt-4">
                  {room.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span className="text-[#8A6D3B] select-none" aria-hidden="true">
                        –
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5 border-t border-[#E5E4DF] space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      {room.rateUnit === 'on request' ? (
                        <p className="text-lg font-medium text-[#141413]">Custom quote on call</p>
                      ) : (
                        <p className="text-lg font-medium text-[#141413] tabular-nums">
                          {formatINR(room.indicativeMin)} – {formatINR(room.indicativeMax)}{' '}
                          <span className="text-xs font-normal text-[#6E6D67]">
                            {room.rateUnit}
                          </span>
                        </p>
                      )}
                      <p className="text-xs text-[#6E6D67] mt-0.5">
                        Indicative · Subject to confirmation · {room.floorNote}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[#52524E] bg-[#F3F2EE] px-3 py-2">
                    {room.depositNote}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleInquire(room.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors cursor-pointer"
                    >
                      <span>Inquire for Room</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        `Namaste, I am interested in the ${room.name} at Vimal Bhawan (${stay.checkIn} to ${stay.checkOut}, ${stay.adults} guest(s)). Please share current availability and tariff.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#141413] border border-[#CECCC4] hover:border-[#141413] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#1E3A2F]" aria-hidden="true" />
                      <span>Ask on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quiet note for photo & verification */}
        <p className="text-xs text-[#6E6D67] mt-10 pt-6 border-t border-[#E5E4DF]">
          Representative photography and architectural layout diagrams shown for this client-ready
          demo. Exact room photographs, inventory counts, and finalized tariffs can be updated by
          Vimal Bhawan management at any time.
        </p>
      </section>
    </div>
  );
}
