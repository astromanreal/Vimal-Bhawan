import { useEffect, useState } from 'react';
import { PageRoute, PolicyConfig, StayQuery } from './types';
import {
  DEFAULT_POLICY_CONFIG,
  NAV_ITEMS,
  ROOMS,
  getDefaultStayDates,
} from './data/siteData';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { MobileStickyBar } from './components/MobileStickyBar';
import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import { PricingPage } from './pages/PricingPage';
import { AmenitiesPage } from './pages/AmenitiesPage';
import { LocationPage } from './pages/LocationPage';
import { PoliciesPage } from './pages/PoliciesPage';
import { ContactPage } from './pages/ContactPage';

const POLICY_STORAGE_KEY = 'vimal_bhawan_demo_policies_v1';
const VALID_ROUTES = new Set<PageRoute>(NAV_ITEMS.map((i) => i.route));

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as PageRoute;
  return VALID_ROUTES.has(hash) ? hash : 'home';
}

function loadInitialPolicies(): PolicyConfig {
  try {
    const raw = window.localStorage.getItem(POLICY_STORAGE_KEY);
    if (!raw) return DEFAULT_POLICY_CONFIG;
    const parsed = JSON.parse(raw) as Partial<PolicyConfig>;
    if (!parsed || !Array.isArray(parsed.rules)) return DEFAULT_POLICY_CONFIG;
    return { ...DEFAULT_POLICY_CONFIG, ...parsed };
  } catch {
    return DEFAULT_POLICY_CONFIG;
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const [stay, setStay] = useState<StayQuery>(() => {
    const { checkIn, checkOut } = getDefaultStayDates();
    return {
      checkIn,
      checkOut,
      adults: 2,
      children: 0,
      roomId: ROOMS[0].id,
      extraBeds: 0,
    };
  });

  const [policies, setPolicies] = useState<PolicyConfig>(() => loadInitialPolicies());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(POLICY_STORAGE_KEY, JSON.stringify(policies));
    } catch {
      // Ignore storage quota errors
    }
  }, [policies]);

  const handleNavigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    const nextHash = `#${nextRoute}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const selectedRoomName = ROOMS.find((r) => r.id === stay.roomId)?.name || 'Room Stay';
  const mobileWhatsappMessage = `Namaste Vimal Bhawan, I would like to check availability for ${selectedRoomName} (${stay.checkIn} to ${stay.checkOut}, ${stay.adults} guest(s)).`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#141413]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <SiteHeader currentRoute={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage stay={stay} onStayChange={setStay} onNavigate={handleNavigate} />
        )}
        {route === 'rooms' && (
          <RoomsPage stay={stay} onStayChange={setStay} onNavigate={handleNavigate} />
        )}
        {route === 'pricing' && (
          <PricingPage stay={stay} onStayChange={setStay} onNavigate={handleNavigate} />
        )}
        {route === 'amenities' && <AmenitiesPage onNavigate={handleNavigate} />}
        {route === 'location' && <LocationPage />}
        {route === 'policies' && (
          <PoliciesPage
            stay={stay}
            onStayChange={setStay}
            policies={policies}
            onPoliciesChange={setPolicies}
          />
        )}
        {route === 'contact' && <ContactPage stay={stay} onStayChange={setStay} />}
      </main>

      <SiteFooter onNavigate={handleNavigate} />
      <MobileStickyBar whatsappMessage={mobileWhatsappMessage} />
    </div>
  );
}
