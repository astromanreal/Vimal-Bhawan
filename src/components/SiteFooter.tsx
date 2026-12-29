import { PageRoute } from '../types';
import { NAV_ITEMS, PROPERTY, buildWhatsAppUrl } from '../data/siteData';

interface SiteFooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#141413] text-[#E5E4DF] pb-20 md:pb-0">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2A2A28]">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-3xl font-medium tracking-tight text-[#FAFAF8] inline-block"
            >
              {PROPERTY.name}
            </a>
            <p className="text-sm leading-relaxed text-[#B5B4AE] max-w-sm">
              {PROPERTY.tagline} near Samundar and the Parasnath (Shri Sammed Shikharji) foothills
              in Madhuban, Giridih, Jharkhand 825329.
            </p>
            <p className="text-xs text-[#9C9B94] tabular-nums">
              Guest Rating: {PROPERTY.rating} / 5 ({PROPERTY.reviewCount} reviews)
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#9C9B94]">
              Explore Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.route}>
                  <a
                    href={`#${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-[#E5E4DF] hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors"
                  >
                    {item.fullLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#9C9B94]">
              Direct Contact
            </h3>
            <div className="space-y-2 text-sm">
              <p className="text-[#FAFAF8] tabular-nums">
                <a href={PROPERTY.phoneHref} className="hover:underline underline-offset-4">
                  {PROPERTY.phoneDisplay} ({PROPERTY.phoneInternational})
                </a>
              </p>
              <p>
                <a
                  href={buildWhatsAppUrl(
                    'Namaste, I would like to inquire about a room stay at Vimal Bhawan, Madhuban.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B5B4AE] hover:text-[#FAFAF8] underline underline-offset-4"
                >
                  Message on WhatsApp
                </a>
              </p>
              <p className="text-[#B5B4AE] leading-relaxed pt-1">{PROPERTY.fullAddress}</p>
              <p className="text-xs text-[#9C9B94] pt-2">
                Official email: {PROPERTY.emailPlaceholder}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9C9B94]">
          <p>
            © {year} {PROPERTY.name}, Madhuban. All tariffs are indicative and subject to
            confirmation.
          </p>
          <p>Client-ready demonstration · Email & social links marked as placeholders</p>
        </div>
      </div>
    </footer>
  );
}
