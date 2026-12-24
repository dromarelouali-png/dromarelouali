import { Stethoscope, Baby, ScanLine, Dna, Check, Scissors, Eye, Shield, Activity, Microscope, Phone, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_APPOINTMENT_URL } from '../constants';
import { useI18n } from '../i18n';

interface ServicesProps {
  openModal?: () => void;
}

export default function Services(_props: ServicesProps) {
  const { t } = useI18n();
  const serviceIcons = [Stethoscope, Baby, ScanLine, Dna, Microscope, Eye, Scissors, Shield, Activity];

  const services = t.services.list.map((service, index) => ({
    ...service,
    icon: serviceIcons[index],
  }));

  return (
    <section id="services" className="relative pt-16 pb-8 bg-slate-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-clinic-teal-50/50 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-clinic-pink-50/50 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Modern Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-white rounded-full shadow-sm border border-slate-100 mb-8 transform hover:scale-105 transition-transform cursor-default">
            <div className="w-2 h-2 bg-clinic-teal-500 rounded-full animate-pulse"></div>
            <span className="text-[11px] font-black text-slate-500 tracking-[0.3em]">{t.services.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-8">
            {t.services.titleLead} <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-clinic-teal-600 to-clinic-pink-600 italic pr-2">{t.services.titleHighlight}</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium italic">
            {t.services.intro}
          </p>
        </div>

        {/* Services Grid with Premium Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isTeal = index % 2 === 0;
            return (
              <div
                key={index}
                className={`group relative h-full ${index === 8 ? 'md:col-span-2 lg:col-span-1 md:max-w-md md:mx-auto md:w-full' : ''}`}
              >
                <div className={`
                  relative h-full bg-white rounded-[2.5rem] p-6 border border-white 
                  shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] 
                  transition-all duration-700 overflow-hidden flex flex-col items-start
                  hover:-translate-y-2
                `}>
                  {/* Card Background Gradient on Hover */}
                  <div className={`
                    absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700
                    bg-gradient-to-br ${isTeal ? 'from-clinic-teal-50/80' : 'from-clinic-pink-50/80'} to-transparent
                  `}></div>

                  {/* Icon Container */}
                  <div className={`
                    relative w-16 h-16 rounded-2xl mb-4 flex items-center justify-center
                    transition-all duration-700 group-hover:scale-110 group-hover:rotate-3
                    ${isTeal ? 'bg-clinic-teal-50 text-clinic-teal-600' : 'bg-clinic-pink-50 text-clinic-pink-600'}
                  `}>
                    <Icon className="h-8 w-8 relative z-10" />
                    <div className={`
                      absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl
                      ${isTeal ? 'bg-clinic-teal-600' : 'bg-clinic-pink-600'}
                    `}></div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex-grow flex flex-col justify-between w-full">
                    <div className="space-y-3 mb-4">
                      <h3 className="text-xl font-black text-slate-900 tracking-tight leading-tight group-hover:text-slate-800 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm font-bold text-slate-400 italic leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Feature Dots */}
                    <div className="flex flex-col gap-2 pt-2 mt-auto">
                      {service.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-2">

                          <div className={`p-1 rounded-full 
                            ${isTeal
                              ? 'bg-clinic-teal-100 text-clinic-teal-600'
                              : 'bg-clinic-pink-100 text-clinic-pink-600'}`}>
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>

                          <span className="text-sm font-semibold text-slate-600">
                            {detail}
                          </span>

                        </div>
                      ))}
                    </div>


                  </div>

                  {/* Decorative Arrow */}
                  <div className="mt-4 self-end opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 text-slate-400">
                    <ArrowUpRight className="h-6 w-6" />
                  </div>

                  {/* Corner Accent */}
                  <div className={`
                    absolute bottom-0 right-0 w-24 h-24 rounded-tl-[4rem] opacity-5
                    ${isTeal ? 'bg-clinic-teal-600' : 'bg-clinic-pink-600'}
                  `}></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enhanced Contact CTA Card - Compact Spacing */}
        <div className="mt-12 relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-clinic-teal-600 to-clinic-pink-600 rounded-[3rem] blur-2xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
          <div className="relative bg-white border border-slate-100 rounded-3xl sm:rounded-[3rem] p-6 sm:p-10 md:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="space-y-4 text-center lg:text-left">
              <h4 className="text-2xl font-black text-slate-900 tracking-tight leading-none">
                {t.services.ctaTitleLead} <span className="text-clinic-teal-500 italic">{t.services.ctaTitleHighlight}</span>
              </h4>
              <p className="text-slate-500 font-bold italic text-sm">
                {t.services.ctaText}
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
                {t.services.tags.map((tag, i) => (
                  <div key={i} className="px-3 py-1 bg-slate-50 rounded-lg text-[9px] font-black text-slate-500 tracking-widest border border-slate-100">
                    {tag}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center gap-4">
              <a
                href={WHATSAPP_APPOINTMENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 sm:gap-6 bg-slate-900 text-white px-6 py-4 sm:px-10 sm:py-6 rounded-[2rem] hover:bg-clinic-teal-600 transition-all shadow-2xl hover:shadow-clinic-teal-500/30 w-full lg:w-auto"
              >
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Phone className="h-6 w-6 animate-pulse" />
                </div>
                <div className="text-left">
                  {/* <p className="text-[10px] font-black tracking-widest text-slate-400 group-hover:text-white/70">Prendre RDV Express</p> */}
                  <p className="text-lg sm:text-l font-black tracking-tighter whitespace-nowrap uppercase">{t.services.ctaButton}</p>
                </div>
              </a>
              <a href="tel:0537707274" className="text-sm font-bold text-slate-400 hover:text-clinic-teal-600 transition-colors flex items-center gap-2">
                <Phone size={14} /> {t.services.callPrefix}: <span dir="ltr" className="tabular-nums">05 37 70 72 74</span>
              </a>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
