import { ExternalLink, MapPin, Phone, Train, Car, Plane } from 'lucide-react';
import { IMAGES, NEARBY_LANDMARKS, PROPERTY } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';

export function LocationPage() {
  return (
    <div className="animate-page-reveal">
      {/* Header */}
      <section className="border-b border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <p className="text-xs font-medium text-[#8A6D3B] mb-2">Location &amp; Nearby</p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141413] mb-4 max-w-2xl">
            Near Samundar &amp; the Parasnath foothills in Madhuban
          </h1>
          <p className="text-base text-[#52524E] leading-relaxed max-w-2xl">
            {PROPERTY.fullAddress}. Convenient for early starts toward Shri Sammed Shikharji and
            direct road connections from Parasnath Railway Station (Isri) and Giridih.
          </p>
        </div>
      </section>

      {/* Embedded Live Google Map */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-3xl font-medium text-[#141413]">
              Interactive map &amp; route directions
            </h2>
            <p className="text-sm text-[#52524E] mt-1">
              Switch between Vimal Bhawan, the Shikharji foothills, or driving directions from
              Parasnath Station.
            </p>
          </div>
          <a
            href={PROPERTY.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A2F] hover:text-[#162B23] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Open Full Map</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <GoogleMapEmbed defaultMode="place" title="Google Map showing Vimal Bhawan in Madhuban" />
      </section>

      {/* Landscape Split & Landmarks */}
      <section className="border-t border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden bg-[#F3F2EE] mb-5">
                <ResilientImage
                  src={IMAGES.foothills}
                  alt="Stone pathway leading toward the misty Parasnath foothills at dawn"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>
              <p className="text-xs font-medium text-[#8A6D3B] mb-2">Verified Address</p>
              <p className="text-sm text-[#141413] leading-relaxed mb-4">{PROPERTY.fullAddress}</p>
              <a
                href={PROPERTY.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A2F] hover:text-[#162B23] underline underline-offset-4 tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call for last-mile directions: {PROPERTY.phoneDisplay}</span>
              </a>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-medium text-[#141413] mb-2">
                Key landmarks &amp; approach points
              </h2>
              <p className="text-xs text-[#6E6D67] mb-6">
                Distances are approximate planning estimates; verify live route timings on Google
                Maps before departure.
              </p>

              <div className="divide-y divide-[#E5E4DF] border-t border-b border-[#E5E4DF]">
                {NEARBY_LANDMARKS.map((item) => (
                  <div
                    key={item.place}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline"
                  >
                    <p className="sm:col-span-5 text-sm font-medium text-[#141413]">{item.place}</p>
                    <p className="sm:col-span-3 text-xs font-medium text-[#8A6D3B]">
                      {item.distanceNote}
                    </p>
                    <p className="sm:col-span-4 text-xs text-[#52524E] leading-relaxed">
                      {item.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Here Guide */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <h2 className="font-display text-3xl font-medium text-[#141413] mb-8">Getting here</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border-t border-[#141413] pt-5 space-y-2.5">
            <div className="flex items-center gap-2 text-[#1E3A2F]">
              <Train className="w-4 h-4" aria-hidden="true" />
              <h3 className="font-display text-2xl font-medium text-[#141413]">By Train</h3>
            </div>
            <p className="text-sm text-[#52524E] leading-relaxed">
              Parasnath Railway Station (Isri) on the Grand Chord route connects directly with
              Kolkata, Delhi, Patna, Gaya, and Mumbai trains. Pre-arranged autos and taxis run
              regularly up to Madhuban.
            </p>
          </div>

          <div className="border-t border-[#141413] pt-5 space-y-2.5">
            <div className="flex items-center gap-2 text-[#1E3A2F]">
              <Car className="w-4 h-4" aria-hidden="true" />
              <h3 className="font-display text-2xl font-medium text-[#141413]">By Road</h3>
            </div>
            <p className="text-sm text-[#52524E] leading-relaxed">
              Accessible via NH-19 (Grand Trunk Road) through Dumri/Isri turnoff or via Giridih
              town. Call ahead if bringing a tempo traveller or large bus so parking guidance can be
              prepared.
            </p>
          </div>

          <div className="border-t border-[#141413] pt-5 space-y-2.5">
            <div className="flex items-center gap-2 text-[#1E3A2F]">
              <Plane className="w-4 h-4" aria-hidden="true" />
              <h3 className="font-display text-2xl font-medium text-[#141413]">By Air</h3>
            </div>
            <p className="text-sm text-[#52524E] leading-relaxed">
              Nearest major commercial airports are Deoghar, Ranchi (Birsa Munda), and Gaya, each
              connected to Madhuban by private cab transfer. Share arrival timing for early
              check-in coordination.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
