import { ArrowRight, Info, MessageCircle, Phone } from 'lucide-react';
import { PageRoute, StayQuery } from '../types';
import {
  EXTRA_BEDDING_INDICATIVE,
  PROPERTY,
  ROOMS,
  buildWhatsAppUrl,
  formatINR,
  getNights,
} from '../data/siteData';
import { StaySelector } from '../components/StaySelector';

interface PricingPageProps {
  stay: StayQuery;
  onStayChange: (next: StayQuery) => void;
  onNavigate: (route: PageRoute) => void;
}

export function PricingPage({ stay, onStayChange, onNavigate }: PricingPageProps) {
  const nights = getNights(stay.checkIn, stay.checkOut);
  const selectedRoom = ROOMS.find((r) => r.id === stay.roomId) || ROOMS[0];

  const isPerBed = selectedRoom.rateUnit === 'per bed / night';
  const isCustom = selectedRoom.rateUnit === 'on request';
  const multiplier = isPerBed ? Math.max(1, stay.adults) : 1;

  const extraMin = stay.extraBeds * EXTRA_BEDDING_INDICATIVE.min * Math.max(0, nights);
  const extraMax = stay.extraBeds * EXTRA_BEDDING_INDICATIVE.max * Math.max(0, nights);

  const totalMin = isCustom
    ? 0
    : selectedRoom.indicativeMin * multiplier * Math.max(0, nights) + extraMin;
  const totalMax = isCustom
    ? 0
    : selectedRoom.indicativeMax * multiplier * Math.max(0, nights) + extraMax;

  return (
    <div className="animate-page-reveal">
      {/* Header */}
      <section className="border-b border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <p className="text-xs font-medium text-[#8A6D3B] mb-2">Pricing &amp; Terms</p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141413] mb-4 max-w-2xl">
            Indicative stay tariff &amp; donation notes
          </h1>
          <p className="text-base text-[#52524E] leading-relaxed max-w-2xl">
            All figures listed on this page are indicative estimates for planning purposes only and
            remain subject to direct confirmation based on travel dates, peak Jain festival periods,
            headcount, and applicable deposit or donation-based terms.
          </p>
        </div>
      </section>

      {/* Transparent Confirmation Notice */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10">
        <div className="border border-[#CECCC4] bg-[#F3F2EE] p-5 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-[#1E3A2F] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-[#141413] leading-relaxed">
            <strong>Subject to confirmation:</strong> Tariffs are not final online quotes. Please
            confirm exact room charges, refundable security deposit requirements (if any), or
            seva/donation-based guidelines directly with the desk at{' '}
            <a
              href={PROPERTY.phoneHref}
              className="underline underline-offset-4 font-medium tabular-nums"
            >
              {PROPERTY.phoneDisplay}
            </a>{' '}
            before making travel payments.
          </div>
        </div>
      </section>

      {/* Live Estimate Calculator */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <h2 className="font-display text-3xl font-medium text-[#141413] mb-5">
          Estimate your stay range
        </h2>

        <StaySelector stay={stay} onChange={onStayChange} showExtraBeds compact />

        <div className="mt-6 border border-[#E5E4DF] bg-[#FFFFFF] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs text-[#6E6D67]">
              Selected option · {selectedRoom.capacityLabel} · {selectedRoom.coolingLabel}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#141413]">
              {selectedRoom.name}
            </h3>
            <p className="text-sm text-[#52524E] tabular-nums">
              {nights > 0
                ? `${nights} night${nights > 1 ? 's' : ''}${
                    isPerBed ? ` × ${multiplier} guest bed${multiplier > 1 ? 's' : ''}` : ''
                  }${
                    stay.extraBeds > 0
                      ? ` + ${stay.extraBeds} extra mattress${stay.extraBeds > 1 ? 'es' : ''}`
                      : ''
                  }`
                : 'Choose valid check-in and check-out dates above.'}
            </p>
            <p className="text-xs text-[#6E6D67] pt-1">{selectedRoom.depositNote}</p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#E5E4DF] lg:pl-8 flex flex-col gap-4">
            <div>
              <p className="text-xs text-[#6E6D67] mb-1">Indicative total (subject to confirmation)</p>
              {isCustom ? (
                <p className="font-display text-3xl text-[#141413]">Confirmed on call</p>
              ) : nights > 0 ? (
                <p className="font-display text-3xl sm:text-4xl font-medium text-[#141413] tabular-nums">
                  {formatINR(totalMin)} – {formatINR(totalMax)}
                </p>
              ) : (
                <p className="font-display text-2xl text-[#6E6D67]">Select dates</p>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors cursor-pointer"
              >
                <span>Request Exact Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Namaste, could you please confirm the exact rate for ${selectedRoom.name} from ${stay.checkIn} to ${stay.checkOut} (${nights} night(s), ${stay.adults} guest(s), ${stay.extraBeds} extra bed(s))?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#141413] border border-[#CECCC4] hover:border-[#141413] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#1E3A2F]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tariff Comparison Table */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-16">
        <h2 className="font-display text-3xl font-medium text-[#141413] mb-6">
          Indicative tariff guide
        </h2>

        <div className="overflow-x-auto border border-[#E5E4DF] bg-[#FFFFFF]">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#E5E4DF] bg-[#FAFAF8] text-xs font-medium text-[#52524E]">
                <th className="py-3.5 px-5">Stay Category</th>
                <th className="py-3.5 px-4">Capacity</th>
                <th className="py-3.5 px-4">Cooling</th>
                <th className="py-3.5 px-4">Indicative Range</th>
                <th className="py-3.5 px-5">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E4DF] text-sm">
              {ROOMS.map((room) => (
                <tr key={room.id} className="hover:bg-[#FAFAF8] transition-colors">
                  <td className="py-4 px-5 font-medium text-[#141413]">{room.name}</td>
                  <td className="py-4 px-4 text-[#52524E]">{room.capacityLabel}</td>
                  <td className="py-4 px-4 text-[#52524E]">{room.coolingLabel}</td>
                  <td className="py-4 px-4 font-medium text-[#141413] tabular-nums whitespace-nowrap">
                    {room.rateUnit === 'on request'
                      ? 'On request'
                      : `${formatINR(room.indicativeMin)}–${formatINR(room.indicativeMax)}`}
                    {room.rateUnit !== 'on request' && (
                      <span className="block text-xs font-normal text-[#6E6D67]">
                        {room.rateUnit}
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-5 text-xs text-[#6E6D67]">
                    Subject to confirmation
                  </td>
                </tr>
              ))}
              <tr className="bg-[#FAFAF8]">
                <td className="py-4 px-5 font-medium text-[#141413]">Extra Bedding Mattress</td>
                <td className="py-4 px-4 text-[#52524E]">1 guest</td>
                <td className="py-4 px-4 text-[#52524E]">Add-on</td>
                <td className="py-4 px-4 font-medium text-[#141413] tabular-nums whitespace-nowrap">
                  {formatINR(EXTRA_BEDDING_INDICATIVE.min)}–{formatINR(EXTRA_BEDDING_INDICATIVE.max)}
                  <span className="block text-xs font-normal text-[#6E6D67]">per mattress / night</span>
                </td>
                <td className="py-4 px-5 text-xs text-[#6E6D67]">Prior request advised</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Deposit & Donation-Based Terms */}
      <section className="border-t border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <h2 className="font-display text-3xl font-medium text-[#141413] mb-8">
            Deposit, advance &amp; donation-based notes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-t border-[#141413] pt-5">
              <h3 className="font-display text-2xl font-medium text-[#141413] mb-2">
                Advance Confirmation
              </h3>
              <p className="text-sm text-[#52524E] leading-relaxed">
                Peak yatra weekends, Kartik / Shravan periods, and Jain festival dates fill quickly.
                Management may request a small advance to hold rooms or group hall wings.
              </p>
            </div>
            <div className="border-t border-[#141413] pt-5">
              <h3 className="font-display text-2xl font-medium text-[#141413] mb-2">
                Deposit Terms
              </h3>
              <p className="text-sm text-[#52524E] leading-relaxed">
                Any refundable key or booking deposit applicable for group allocations or extended
                stays is communicated clearly in advance over call or WhatsApp.
              </p>
            </div>
            <div className="border-t border-[#141413] pt-5">
              <h3 className="font-display text-2xl font-medium text-[#141413] mb-2">
                Donation / Seva Basis
              </h3>
              <p className="text-sm text-[#52524E] leading-relaxed">
                Where specific dharamshala rooms or sangh halls operate on a donation-based or
                seva-contribution model, the desk will clarify receipt and contribution details
                before check-in.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-[#E5E4DF] flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#52524E]">
              Questions about tariffs or group concessions? Speak directly with the property desk.
            </p>
            <a
              href={PROPERTY.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {PROPERTY.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
