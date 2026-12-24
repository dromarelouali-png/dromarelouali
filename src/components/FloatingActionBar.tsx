import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { CLINIC_PHONE, CLINIC_PHONE_DISPLAY, WHATSAPP_APPOINTMENT_URL, MAPS_URL } from '../constants';
import { useI18n } from '../i18n';

export default function FloatingActionBar() {
  const { dir } = useI18n();
  return (
    <aside
      aria-label="Actions rapides"
      className={`fixed z-50 pointer-events-none transition-all duration-300 
                 bottom-2.5 left-1/2 -translate-x-1/2 
                 lg:bottom-auto ${dir === 'rtl' ? 'lg:right-0 lg:left-auto' : 'lg:left-0'} lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0`}
    >
      <div
        className={`pointer-events-auto flex items-center bg-white/90 backdrop-blur-md border border-slate-200/70 shadow-[0_6px_20px_rgba(15,23,42,0.12)] transition-all duration-300
                   flex-row rounded-full p-1 gap-1.5
                   ${dir === 'rtl' ? 'lg:flex-col lg:rounded-l-2xl lg:rounded-r-none lg:border-y lg:border-l lg:border-r-0' : 'lg:flex-col lg:rounded-r-2xl lg:rounded-l-none lg:border-y lg:border-r lg:border-l-0'} lg:p-0 lg:gap-0 lg:divide-y lg:divide-slate-100/80 lg:w-12`}
      >
        {/* 1. Appeler */}
        <a
          href={`tel:${CLINIC_PHONE}`}
          className="group flex items-center justify-center transition-all duration-200 active:scale-95
                     w-9 h-9 rounded-full bg-slate-50/90 hover:bg-clinic-teal-50 text-clinic-teal-600 border border-slate-100/80 shadow-xs
                     lg:w-full lg:h-14 lg:rounded-none lg:border-0 lg:bg-slate-50/70 lg:shadow-none"
          title={`Appeler : ${CLINIC_PHONE_DISPLAY}`}
        >
          <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-xl lg:bg-clinic-teal-500/15 group-hover:bg-clinic-teal-500 group-hover:text-white flex items-center justify-center transition-all duration-200 group-hover:scale-110">
            <Phone size={15} className="transition-transform group-hover:rotate-12" />
          </div>
        </a>

        {/* 2. WhatsApp */}
        <a
          href={WHATSAPP_APPOINTMENT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-center transition-all duration-200 active:scale-95
                     w-9 h-9 rounded-full bg-gradient-to-b from-emerald-500 to-[#25D366] hover:from-emerald-600 hover:to-[#20bd5a] text-white shadow-xs shadow-emerald-500/30
                     lg:w-full lg:h-14 lg:rounded-none lg:shadow-inner"
          title="WhatsApp"
        >
          <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-xl bg-white/20 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
            <MessageCircle size={16} className="fill-white text-white" />
          </div>
        </a>

        {/* 3. Itinéraire */}
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-center transition-all duration-200 active:scale-95
                     w-9 h-9 rounded-full bg-slate-50/90 hover:bg-clinic-pink-50 text-clinic-pink-600 border border-slate-100/80 shadow-xs
                     lg:w-full lg:h-14 lg:rounded-none lg:border-0 lg:bg-slate-50/70 lg:shadow-none"
          title="Itinéraire Google Maps"
        >
          <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-xl lg:bg-clinic-pink-500/15 group-hover:bg-clinic-pink-500 group-hover:text-white flex items-center justify-center transition-all duration-200 group-hover:scale-110">
            <MapPin size={15} className="transition-transform group-hover:-translate-y-0.5" />
          </div>
        </a>
      </div>
    </aside>
  );
}
