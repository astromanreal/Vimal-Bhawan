import { MessageCircle, Phone } from 'lucide-react';
import { PROPERTY, buildWhatsAppUrl } from '../data/siteData';

interface MobileStickyBarProps {
  whatsappMessage: string;
}

export function MobileStickyBar({ whatsappMessage }: MobileStickyBarProps) {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFFFFF] border-t border-[#E5E4DF] h-[54px] grid grid-cols-2"
      role="region"
      aria-label="Quick call and WhatsApp contact"
    >
      <a
        href={PROPERTY.phoneHref}
        className="flex items-center justify-center gap-2 text-sm font-medium text-[#141413] border-r border-[#E5E4DF] active:bg-[#F3F2EE] tabular-nums"
      >
        <Phone className="w-4 h-4 text-[#1E3A2F]" aria-hidden="true" />
        <span>Call {PROPERTY.phoneDisplay}</span>
      </a>
      <a
        href={buildWhatsAppUrl(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 text-sm font-medium text-[#FAFAF8] bg-[#1E3A2F] active:bg-[#162B23]"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
