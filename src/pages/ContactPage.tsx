import { FormEvent, useState } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { StayQuery } from '../types';
import { PROPERTY, ROOMS, buildWhatsAppUrl, getNights } from '../data/siteData';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';

interface ContactPageProps {
  stay: StayQuery;
  onStayChange: (next: StayQuery) => void;
}

interface SubmittedInquiry {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  roomName: string;
  extraBeds: number;
  notes: string;
  summaryText: string;
}

export function ContactPage({ stay, onStayChange }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedRoom = ROOMS.find((r) => r.id === stay.roomId) || ROOMS[0];
  const nights = getNights(stay.checkIn, stay.checkOut);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    const cleanDigits = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError('Please enter your full name so the desk can address your inquiry.');
      return;
    }
    if (cleanDigits.length < 10) {
      setError('Please enter a valid 10-digit mobile number for confirmation.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }
    if (!stay.checkIn || !stay.checkOut || nights <= 0) {
      setError('Please select a check-out date after your check-in date.');
      return;
    }

    const summaryText = [
      `Namaste Vimal Bhawan Desk,`,
      `I would like to inquire about a stay:`,
      `Name: ${cleanName}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Dates: ${stay.checkIn} to ${stay.checkOut} (${nights} night${nights > 1 ? 's' : ''})`,
      `Guests: ${stay.adults} adult${stay.adults > 1 ? 's' : ''}`,
      `Room Preference: ${selectedRoom.name}`,
      stay.extraBeds > 0 ? `Extra Bedding: ${stay.extraBeds} mattress(es)` : null,
      notes.trim() ? `Yatra / Arrival Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted({
      name: cleanName,
      phone: phone.trim(),
      email: email.trim(),
      checkIn: stay.checkIn,
      checkOut: stay.checkOut,
      nights,
      adults: stay.adults,
      roomName: selectedRoom.name,
      extraBeds: stay.extraBeds,
      notes: notes.trim(),
      summaryText,
    });
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard blocked
    }
  };

  return (
    <div className="animate-page-reveal">
      {/* Header */}
      <section className="border-b border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <p className="text-xs font-medium text-[#8A6D3B] mb-2">Contact &amp; Inquiry</p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141413] mb-4 max-w-2xl">
            Reach Vimal Bhawan directly
          </h1>
          <p className="text-base text-[#52524E] leading-relaxed max-w-2xl">
            Call or message on WhatsApp for quick availability confirmation, indicative tariff
            clarification, or group yatra coordination in Madhuban.
          </p>
        </div>
      </section>

      {/* Main Two-Column Split */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Desk & Verification Placeholders */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border border-[#E5E4DF] bg-[#FFFFFF] p-6 sm:p-7 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#8A6D3B] mb-1">Direct Phone &amp; WhatsApp</p>
                <p className="font-display text-3xl sm:text-4xl font-medium text-[#141413] tabular-nums">
                  {PROPERTY.phoneDisplay}
                </p>
                <p className="text-xs text-[#6E6D67] mt-1 tabular-nums">
                  {PROPERTY.phoneInternational} · {PROPERTY.deskHours}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={PROPERTY.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors flex-1 tabular-nums whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Namaste Vimal Bhawan, I would like to ask about room availability from ${stay.checkIn} to ${stay.checkOut} for ${stay.adults} guest(s) (${selectedRoom.name}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#141413] border border-[#CECCC4] hover:border-[#141413] transition-colors flex-1 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#1E3A2F]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="pt-5 border-t border-[#E5E4DF] flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#1E3A2F] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#8A6D3B] mb-1">Property Address</p>
                  <p className="text-sm text-[#141413] leading-relaxed">{PROPERTY.fullAddress}</p>
                </div>
              </div>
            </div>

            {/* Clearly Labeled Placeholders */}
            <div className="border border-[#E5E4DF] bg-[#F3F2EE] p-6 space-y-4">
              <div>
                <p className="text-xs font-medium text-[#8A6D3B] mb-1">
                  Official Email (Placeholder)
                </p>
                <div className="flex items-start gap-2.5 text-sm text-[#52524E]">
                  <Mail className="w-4 h-4 text-[#6E6D67] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {PROPERTY.emailPlaceholder}. Replace with verified domain inbox before live
                    marketing launch.
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E4DF]">
                <p className="text-xs font-medium text-[#8A6D3B] mb-3">
                  Social Media Profiles (Placeholders — Pending Verification)
                </p>
                <dl className="divide-y divide-[#E5E4DF] text-sm">
                  {PROPERTY.socialPlaceholders.map((item) => (
                    <div
                      key={item.platform}
                      className="py-2.5 flex items-center justify-between gap-4"
                    >
                      <dt className="font-medium text-[#141413]">{item.platform}</dt>
                      <dd className="text-xs text-[#6E6D67] text-right">{item.handle}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Right: Room & Yatra Inquiry Form */}
          <div className="lg:col-span-7 border border-[#E5E4DF] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="font-display text-3xl font-medium text-[#141413] mb-2">
              Room &amp; yatra inquiry form
            </h2>
            <p className="text-sm text-[#52524E] mb-6">
              Prepare your stay details below to generate a ready-to-send inquiry for WhatsApp or
              direct confirmation on call.
            </p>

            {submitted ? (
              <div className="space-y-6">
                <div className="bg-[#E9EEEB] border border-[#1E3A2F]/25 p-5 flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#1E3A2F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm text-[#141413] leading-relaxed">
                    <p className="font-semibold mb-1">Inquiry summary prepared</p>
                    <p>
                      Thank you, {submitted.name}. Tap below to send this directly to Vimal Bhawan
                      on WhatsApp ({PROPERTY.phoneDisplay}) for live confirmation, or call the desk.
                    </p>
                  </div>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-sm text-[#141413] bg-[#FAFAF8] border border-[#E5E4DF] p-5 leading-relaxed tabular-nums">
                  {submitted.summaryText}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submitted.summaryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#141413] border border-[#CECCC4] hover:border-[#141413] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#1E3A2F]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="text-sm text-[#52524E] hover:text-[#141413] underline underline-offset-4 px-2 py-2 cursor-pointer"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {error && (
                  <p
                    role="alert"
                    className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] px-4 py-3"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inq-name" className="block text-xs font-medium text-[#52524E] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Rajesh Jain"
                      className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] focus:border-[#1E3A2F]"
                    />
                  </div>

                  <div>
                    <label htmlFor="inq-phone" className="block text-xs font-medium text-[#52524E] mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] tabular-nums focus:border-[#1E3A2F]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-email" className="block text-xs font-medium text-[#52524E] mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] focus:border-[#1E3A2F]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inq-checkin" className="block text-xs font-medium text-[#52524E] mb-1.5">
                      Check-in Date *
                    </label>
                    <input
                      id="inq-checkin"
                      type="date"
                      required
                      value={stay.checkIn}
                      onChange={(e) => onStayChange({ ...stay, checkIn: e.target.value })}
                      className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] tabular-nums focus:border-[#1E3A2F]"
                    />
                  </div>

                  <div>
                    <label htmlFor="inq-checkout" className="block text-xs font-medium text-[#52524E] mb-1.5">
                      Check-out Date *
                    </label>
                    <input
                      id="inq-checkout"
                      type="date"
                      required
                      value={stay.checkOut}
                      min={stay.checkIn || undefined}
                      onChange={(e) => onStayChange({ ...stay, checkOut: e.target.value })}
                      className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] tabular-nums focus:border-[#1E3A2F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="inq-room" className="block text-xs font-medium text-[#52524E] mb-1.5">
                      Room / Stay Preference
                    </label>
                    <select
                      id="inq-room"
                      value={stay.roomId}
                      onChange={(e) => onStayChange({ ...stay, roomId: e.target.value })}
                      className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] focus:border-[#1E3A2F]"
                    >
                      {ROOMS.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inq-guests" className="block text-xs font-medium text-[#52524E] mb-1.5">
                      Total Guests
                    </label>
                    <select
                      id="inq-guests"
                      value={stay.adults}
                      onChange={(e) => onStayChange({ ...stay, adults: Number(e.target.value) })}
                      className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] tabular-nums focus:border-[#1E3A2F]"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30, 40].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-notes" className="block text-xs font-medium text-[#52524E] mb-1.5">
                    Arrival Time, Senior Needs, or Yatra Notes (Optional)
                  </label>
                  <textarea
                    id="inq-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Arriving Parasnath station at 5:30 AM, need ground-floor room for parents, parking for 1 SUV."
                    className="w-full p-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] focus:border-[#1E3A2F]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#6E6D67] tabular-nums">
                    {nights > 0 ? `${nights} night${nights > 1 ? 's' : ''} selected` : 'Check dates'}
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors cursor-pointer"
                  >
                    Prepare Inquiry Summary
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Embedded Map Section */}
      <section className="border-t border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <h2 className="font-display text-3xl font-medium text-[#141413] mb-6">
            Find Vimal Bhawan on the map
          </h2>
          <GoogleMapEmbed compact defaultMode="place" title="Vimal Bhawan location map" />
        </div>
      </section>
    </div>
  );
}
