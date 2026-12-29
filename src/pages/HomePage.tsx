import { ArrowRight, MessageCircle, Phone, Star } from 'lucide-react';
import { PageRoute, StayQuery } from '../types';
import {
  AMENITIES,
  IMAGES,
  PROPERTY,
  ROOMS,
  buildWhatsAppUrl,
  formatINR,
} from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { StaySelector } from '../components/StaySelector';

interface HomePageProps {
  stay: StayQuery;
  onStayChange: (next: StayQuery) => void;
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ stay, onStayChange, onNavigate }: HomePageProps) {
  const featuredAc = ROOMS[0];
  const featuredNonAc = ROOMS[2];
  const featuredGroup = ROOMS[4];

  const handleQuickSelectRoom = (roomId: string) => {
    onStayChange({ ...stay, roomId });
    onNavigate('contact');
  };

  return (
    <div className="animate-page-reveal">
      {/* Hero Section */}
      <section className="relative w-full min-h-[540px] lg:min-h-[620px] flex items-end overflow-hidden bg-[#141413]">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.hero}
            alt="Serene courtyard and sandstone facade of Vimal Bhawan with misty Parasnath hills rising in the background"
            loading="eager"
            className="w-full h-full object-cover object-center"
            containerClassName="w-full h-full"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/42 to-black/15"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto w-full px-5 sm:px-8 pt-24 pb-12 sm:pb-16">
          <div className="max-w-2xl">
            <p className="text-sm text-[#E5E4DF] mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-[#D9B675] text-[#D9B675]" aria-hidden="true" />
                <span>
                  {PROPERTY.rating}/5 ({PROPERTY.reviewCount} reviews)
                </span>
              </span>
              <span aria-hidden="true">·</span>
              <span>Madhuban, Giridih, Jharkhand 825329</span>
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[1.06] tracking-tight text-[#FAFAF8] mb-5">
              A quiet pilgrim stay at the foothills of Parasnath
            </h1>

            <p className="text-base sm:text-lg text-[#E5E4DF] leading-relaxed max-w-xl mb-8">
              Spotless AC, non-AC, and group stays near Samundar and Shri Sammed Shikharji — built
              for calm rest, family comfort, and early-morning yatra departures.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#141413] bg-[#FAFAF8] hover:bg-[#E5E4DF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Send Stay Inquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={PROPERTY.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#FAFAF8] border border-[#FAFAF8]/45 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {PROPERTY.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts Strip */}
      <section className="bg-[#FFFFFF] border-b border-[#E5E4DF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E5E4DF]">
          <div className="py-6 pr-4 lg:pr-6">
            <p className="font-display text-3xl text-[#141413] tabular-nums">
              {PROPERTY.rating} <span className="text-xl text-[#6E6D67]">/ 5</span>
            </p>
            <p className="text-xs text-[#6E6D67] mt-1 tabular-nums">
              From {PROPERTY.reviewCount} guest reviews
            </p>
          </div>
          <div className="py-6 pl-4 lg:px-6">
            <p className="font-display text-3xl text-[#141413]">Madhuban</p>
            <p className="text-xs text-[#6E6D67] mt-1">Near Samundar & Parasnath foothills</p>
          </div>
          <div className="py-6 pr-4 lg:px-6">
            <p className="font-display text-3xl text-[#141413]">AC &amp; Non-AC</p>
            <p className="text-xs text-[#6E6D67] mt-1">Private rooms &amp; sangh group halls</p>
          </div>
          <div className="py-6 pl-4 lg:pl-6">
            <p className="font-display text-3xl text-[#141413] tabular-nums">{PROPERTY.phoneDisplay}</p>
            <p className="text-xs text-[#6E6D67] mt-1">Direct call &amp; WhatsApp desk</p>
          </div>
        </div>
      </section>

      {/* Interactive Check-in / Check-out Selector */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-[#8A6D3B] mb-2">Plan your yatra dates</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141413]">
              Check-in &amp; check-out selector
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A2F] hover:text-[#162B23] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>View indicative tariff guide</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <StaySelector
          stay={stay}
          onChange={onStayChange}
          primaryActionLabel="Continue to Inquiry"
          onPrimaryAction={() => onNavigate('contact')}
        />
      </section>

      {/* Asymmetric Rooms & Group Stay Showcase */}
      <section className="border-t border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#8A6D3B] mb-2">Accommodations</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141413]">
                Rooms &amp; group stays for every yatra
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A2F] hover:text-[#162B23] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <span>Explore all rooms</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Marquee AC Card */}
            <article className="lg:col-span-7 flex flex-col border border-[#E5E4DF] bg-[#FAFAF8]">
              <div className="aspect-[4/3] overflow-hidden bg-[#F3F2EE]">
                <ResilientImage
                  src={featuredAc.image || IMAGES.acRoom}
                  alt={featuredAc.imageAlt || featuredAc.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  containerClassName="w-full h-full"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <p className="text-xs text-[#6E6D67] mb-2">
                  {featuredAc.capacityLabel} · {featuredAc.coolingLabel} · {featuredAc.bathLabel}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#141413] mb-3">
                  {featuredAc.name}
                </h3>
                <p className="text-sm text-[#52524E] leading-relaxed mb-6 max-w-lg">
                  {featuredAc.description}
                </p>
                <div className="mt-auto pt-5 border-t border-[#E5E4DF] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#141413] tabular-nums">
                      {formatINR(featuredAc.indicativeMin)} – {formatINR(featuredAc.indicativeMax)}{' '}
                      <span className="font-normal text-[#6E6D67]">{featuredAc.rateUnit}</span>
                    </p>
                    <p className="text-xs text-[#6E6D67]">Indicative · Subject to confirmation</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuickSelectRoom(featuredAc.id)}
                    className="px-4 py-2 text-xs font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inquire for this room
                  </button>
                </div>
              </div>
            </article>

            {/* Stacked Secondary Pair */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {[featuredNonAc, featuredGroup].map((room) => (
                <article
                  key={room.id}
                  className="flex flex-col flex-1 border border-[#E5E4DF] bg-[#FAFAF8]"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#F3F2EE]">
                    <ResilientImage
                      src={room.image || IMAGES.nonAcRoom}
                      alt={room.imageAlt || room.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs text-[#6E6D67] mb-1.5">
                      {room.capacityLabel} · {room.coolingLabel}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[#141413] mb-2">
                      {room.name}
                    </h3>
                    <p className="text-sm text-[#52524E] leading-relaxed mb-5">{room.summary}</p>
                    <div className="mt-auto pt-4 border-t border-[#E5E4DF] flex items-center justify-between gap-3">
                      <span className="text-xs text-[#141413] font-medium tabular-nums">
                        {formatINR(room.indicativeMin)}–{formatINR(room.indicativeMax)}{' '}
                        <span className="text-[#6E6D67] font-normal">est.</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuickSelectRoom(room.id)}
                        className="text-xs font-medium text-[#1E3A2F] hover:text-[#162B23] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Inquire
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Essential Pilgrim Amenities Preview */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-[#8A6D3B] mb-2">Thoughtful essentials</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141413]">
              Built around the rhythm of a Shikharji yatra
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('amenities')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A2F] hover:text-[#162B23] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <span>See all amenities</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#E5E4DF]">
          {AMENITIES.slice(0, 6).map((item) => (
            <div
              key={item.id}
              className="py-6 md:pr-8 border-b border-[#E5E4DF] flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#8A6D3B] tabular-nums mb-2">{item.number}.</p>
                <h3 className="font-display text-2xl font-medium text-[#141413] mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-[#52524E] leading-relaxed">{item.detail}</p>
              </div>
              <p className="text-xs text-[#6E6D67] mt-4">{item.availability}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Parasnath Foothills Location Feature */}
      <section className="border-t border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[420px] bg-[#F3F2EE] overflow-hidden">
            <ResilientImage
              src={IMAGES.foothills}
              alt="Misty forested sunrise over the Parasnath foothills in Madhuban, Jharkhand"
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center bg-[#F3F2EE]">
            <p className="text-xs font-medium text-[#8A6D3B] mb-2">Madhuban · Jharkhand 825329</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141413] mb-4">
              Near Samundar &amp; the sacred foothills
            </h2>
            <p className="text-sm text-[#52524E] leading-relaxed mb-6">
              Located in Madhuban within easy reach of the Shri Sammed Shikharji foothills approach,
              local bhojanalayas, and Jain temples, Vimal Bhawan offers a serene base before your
              dawn climb and a restful return afterward.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('location')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors cursor-pointer"
              >
                <span>View Map &amp; Route</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('policies')}
                className="text-sm font-medium text-[#141413] hover:text-[#1E3A2F] underline underline-offset-4 cursor-pointer"
              >
                Check-in &amp; Rules
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Calm Closing CTA Band */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="border border-[#E5E4DF] bg-[#FFFFFF] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141413] mb-3">
              Confirm room availability directly
            </h2>
            <p className="text-sm text-[#52524E] leading-relaxed">
              Speak with the desk for accurate availability, seasonal yatra tariffs, extra bedding,
              or sangh group bookings. No automated middlemen.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PROPERTY.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{PROPERTY.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                `Namaste, I would like to check room availability at Vimal Bhawan (${stay.checkIn} to ${stay.checkOut}, ${stay.adults} guest(s)).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#141413] border border-[#CECCC4] hover:border-[#141413] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#1E3A2F]" aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
