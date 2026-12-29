import { Calendar, Users } from 'lucide-react';
import { StayQuery } from '../types';
import { ROOMS, getNights } from '../data/siteData';

interface StaySelectorProps {
  stay: StayQuery;
  onChange: (next: StayQuery) => void;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  showExtraBeds?: boolean;
  compact?: boolean;
}

export function StaySelector({
  stay,
  onChange,
  primaryActionLabel,
  onPrimaryAction,
  showExtraBeds = false,
  compact = false,
}: StaySelectorProps) {
  const nights = getNights(stay.checkIn, stay.checkOut);
  const totalGuests = stay.adults + stay.children;

  const updateCheckIn = (val: string) => {
    let nextOut = stay.checkOut;
    if (val && nextOut && nextOut <= val) {
      const d = new Date(`${val}T00:00:00`);
      d.setDate(d.getDate() + 1);
      nextOut = d.toISOString().split('T')[0];
    }
    onChange({ ...stay, checkIn: val, checkOut: nextOut });
  };

  return (
    <div className={`bg-[#FFFFFF] border border-[#E5E4DF] ${compact ? 'p-5' : 'p-6 sm:p-7'}`}>
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          showExtraBeds ? 'lg:grid-cols-5' : 'lg:grid-cols-12'
        } gap-4 items-end`}
      >
        <div className={showExtraBeds ? '' : 'lg:col-span-3'}>
          <label
            htmlFor="stay-checkin"
            className="flex items-center gap-1.5 text-xs font-medium text-[#52524E] mb-2"
          >
            <Calendar className="w-3.5 h-3.5 text-[#1E3A2F]" aria-hidden="true" />
            <span>Check-in Date</span>
          </label>
          <input
            id="stay-checkin"
            type="date"
            value={stay.checkIn}
            onChange={(e) => updateCheckIn(e.target.value)}
            className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] tabular-nums focus:border-[#1E3A2F]"
          />
        </div>

        <div className={showExtraBeds ? '' : 'lg:col-span-3'}>
          <label
            htmlFor="stay-checkout"
            className="flex items-center gap-1.5 text-xs font-medium text-[#52524E] mb-2"
          >
            <Calendar className="w-3.5 h-3.5 text-[#1E3A2F]" aria-hidden="true" />
            <span>Check-out Date</span>
          </label>
          <input
            id="stay-checkout"
            type="date"
            value={stay.checkOut}
            min={stay.checkIn || undefined}
            onChange={(e) => onChange({ ...stay, checkOut: e.target.value })}
            className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] tabular-nums focus:border-[#1E3A2F]"
          />
        </div>

        <div className={showExtraBeds ? '' : 'lg:col-span-2'}>
          <label
            htmlFor="stay-adults"
            className="flex items-center gap-1.5 text-xs font-medium text-[#52524E] mb-2"
          >
            <Users className="w-3.5 h-3.5 text-[#1E3A2F]" aria-hidden="true" />
            <span>Guests</span>
          </label>
          <select
            id="stay-adults"
            value={stay.adults}
            onChange={(e) => onChange({ ...stay, adults: Number(e.target.value) })}
            className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] tabular-nums focus:border-[#1E3A2F]"
          >
            {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'adult' : 'adults'}
              </option>
            ))}
          </select>
        </div>

        <div className={showExtraBeds ? '' : primaryActionLabel ? 'lg:col-span-2' : 'lg:col-span-4'}>
          <label htmlFor="stay-room" className="block text-xs font-medium text-[#52524E] mb-2">
            Room Preference
          </label>
          <select
            id="stay-room"
            value={stay.roomId}
            onChange={(e) => onChange({ ...stay, roomId: e.target.value })}
            className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] focus:border-[#1E3A2F] truncate"
          >
            {ROOMS.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </div>

        {showExtraBeds && (
          <div>
            <label htmlFor="stay-extra-beds" className="block text-xs font-medium text-[#52524E] mb-2">
              Extra Bedding
            </label>
            <select
              id="stay-extra-beds"
              value={stay.extraBeds}
              onChange={(e) => onChange({ ...stay, extraBeds: Number(e.target.value) })}
              className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] tabular-nums focus:border-[#1E3A2F]"
            >
              {[0, 1, 2, 3, 4].map((num) => (
                <option key={num} value={num}>
                  {num === 0 ? 'None needed' : `${num} mattress${num > 1 ? 'es' : ''}`}
                </option>
              ))}
            </select>
          </div>
        )}

        {primaryActionLabel && onPrimaryAction && (
          <div className={showExtraBeds ? 'sm:col-span-2 lg:col-span-5 flex justify-end' : 'lg:col-span-2'}>
            <button
              type="button"
              onClick={onPrimaryAction}
              className="w-full h-11 px-5 text-sm font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {primaryActionLabel}
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-[#E5E4DF] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6D67] tabular-nums">
        <span>
          {nights > 0 ? `${nights} night${nights > 1 ? 's' : ''}` : 'Select valid check-out date'}
          <span aria-hidden="true"> · </span>
          {totalGuests} guest{totalGuests > 1 ? 's' : ''}
        </span>
        <span>Final room allocation & tariff confirmed directly by Vimal Bhawan desk</span>
      </div>
    </div>
  );
}
