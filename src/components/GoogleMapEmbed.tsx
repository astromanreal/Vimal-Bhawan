import { useState } from 'react';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { PROPERTY } from '../data/siteData';

type MapMode = 'place' | 'foothills' | 'directions';

interface GoogleMapEmbedProps {
  compact?: boolean;
  defaultMode?: MapMode;
  title?: string;
}

const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';

export function GoogleMapEmbed({
  compact = false,
  defaultMode = 'place',
  title = 'Vimal Bhawan, Madhuban',
}: GoogleMapEmbedProps) {
  const [mode, setMode] = useState<MapMode>(defaultMode);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const getEmbedUrl = (): string | null => {
    if (!apiKey) return null;
    const base = 'https://www.google.com/maps/embed/v1';
    if (mode === 'directions') {
      return `${base}/directions?key=${encodeURIComponent(apiKey)}&origin=${encodeURIComponent(
        'Parasnath Railway Station, Isri, Jharkhand'
      )}&destination=${encodeURIComponent(
        'Vimal Bhawan, Madhuban, Giridih, Jharkhand 825329'
      )}&mode=driving&language=en&region=IN&solution_id=${ATTRIBUTION_ID}`;
    }
    if (mode === 'foothills') {
      return `${base}/place?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(
        'Shri Sammed Shikharji, Madhuban, Giridih, Jharkhand 825329'
      )}&zoom=14&language=en&region=IN&solution_id=${ATTRIBUTION_ID}`;
    }
    return `${base}/place?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(
      'Vimal Bhawan, Madhuban, Giridih, Jharkhand 825329'
    )}&zoom=15&language=en&region=IN&solution_id=${ATTRIBUTION_ID}`;
  };

  const embedUrl = getEmbedUrl();

  const tabs: { id: MapMode; label: string }[] = [
    { id: 'place', label: 'Vimal Bhawan' },
    { id: 'foothills', label: 'Shikharji Foothills' },
    { id: 'directions', label: 'From Parasnath Station' },
  ];

  return (
    <div className="border border-[#E5E4DF] bg-[#FFFFFF]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 py-3 border-b border-[#E5E4DF] bg-[#FAFAF8]">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3F2EE]" role="tablist" aria-label="Map views">
          {tabs.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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

        <a
          href={PROPERTY.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A2F] hover:text-[#162B23] underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className={`relative w-full bg-[#F3F2EE] ${compact ? 'h-[340px]' : 'h-[440px]'}`}>
        {embedUrl ? (
          <iframe
            key={mode}
            title={title}
            src={embedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
            <MapPin className="w-8 h-8 text-[#1E3A2F] stroke-[1.5] mb-3" aria-hidden="true" />
            <p className="font-display text-2xl text-[#141413] mb-2">Vimal Bhawan, Madhuban</p>
            <p className="text-sm text-[#52524E] max-w-md mb-6">{PROPERTY.fullAddress}</p>
            <a
              href={PROPERTY.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FFFFFF] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>View on Google Maps</span>
            </a>
          </div>
        )}
      </div>

      <div className="px-4 py-2.5 border-t border-[#E5E4DF] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6D67]">
        <span>{PROPERTY.fullAddress}</span>
        <a
          href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#141413] underline underline-offset-2 whitespace-nowrap shrink-0"
        >
          Google Maps Terms
        </a>
      </div>
    </div>
  );
}
