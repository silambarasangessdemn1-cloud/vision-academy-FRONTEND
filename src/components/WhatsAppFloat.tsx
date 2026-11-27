import {MessageCircle} from 'lucide-react';
import {getWhatsAppUrl} from '../data/academyData';

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vision Academy on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group inline-flex items-center gap-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg shadow-emerald-900/20 px-3.5 py-3 sm:px-4 sm:py-3 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A] print:hidden"
    >
      <MessageCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp Enquiry
      </span>
    </a>
  );
}
