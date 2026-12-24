import { Phone, Baby, Zap, ScanLine, Award, Activity, ArrowRight, Sparkles, Microscope as Coloscopie } from 'lucide-react';
import { WHATSAPP_APPOINTMENT_URL } from '../constants';
import { useI18n } from '../i18n';

interface HeroProps {
  scrollToSection: (id: string) => void;
  openModal?: () => void;
}

export default function Hero(_props: HeroProps) {
  const { t, dir } = useI18n();

  const expertiseIcons = [Baby, Zap, ScanLine, Coloscopie, Activity];
  const expertises = t.hero.expertises.map((exp, i) => ({
    ...exp,
    icon: expertiseIcons[i],
  }));


  return (
    <section id="accueil" className="relative min-h-[70vh] lg:min-h-[75vh] flex items-center pt-32 lg:pt-24 overflow-hidden bg-slate-50 selection:bg-clinic-teal-100">

      {/* Cinematic Background Integration - Optimized for Desktop */}
      <div className="absolute inset-0 z-0 hidden lg:block">
        <div className={`absolute top-0 ${dir === 'rtl' ? 'left-0' : 'right-0'} w-full lg:w-[50%] h-full`}>
          {/* Gradient Overlays for smooth text transition */}
          <div className={`absolute inset-0 ${dir === 'rtl' ? 'bg-gradient-to-l from-slate-50 via-slate-50/15 to-transparent' : 'bg-gradient-to-r from-slate-50 via-slate-50/10 to-transparent'} z-40 hidden lg:block`}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent z-10 lg:hidden block"></div>

          <img
            src="profile.jpeg"
            alt={t.hero.doctorName}
            className="w-full h-full object-cover object-[center_15%] lg:object-[center_top] opacity-100 animate-in fade-in duration-1000"
          />
        </div>

        {/* Subtle Architectural patterns */}
        <div className={`absolute top-1/4 ${dir === 'rtl' ? 'right-[5%]' : 'left-[5%]'} w-96 h-96 bg-clinic-teal-100/30 rounded-full blur-[120px] pointer-events-none`}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">

          {/* Left/Right Content Side - RTL Compatible */}
          <div className="lg:col-span-8 xl:col-span-7 space-y-8 animate-in fade-in duration-1000">

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-white/60 backdrop-blur-md border border-clinic-teal-100/30 rounded-xl shadow-sm">
                <Sparkles className="h-4 w-4 text-clinic-teal-500" />
                <span className="text-[10px] font-black text-clinic-teal-800 uppercase tracking-[0.25em]">
                  {t.hero.badge}
                </span>
              </div>

              <h1 className="text-4xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tighter">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-clinic-teal-600 via-clinic-teal-500 to-clinic-pink-500">
                  {t.hero.doctorName}
                </span>
              </h1>

              <p className={`text-xl md:text-xl font-bold text-slate-500 max-w-2xl leading-relaxed italic ${dir === 'rtl' ? 'border-r-4 pr-6 border-l-0 pl-0' : 'border-l-4 pl-6'} border-clinic-pink-500`}>
                {t.hero.subtitle}
              </p>
            </div>

            {/* Quick Info Grid */}


            {/* Mobile-Only Modern Portrait Placement */}
            <div className="lg:hidden block py-6 animate-in fade-in zoom-in duration-700">
              <div className="relative group max-w-sm mx-auto">
                {/* Decorative Background Shadow/Blur */}
                <div className="absolute -inset-1 bg-gradient-to-tr from-clinic-teal-400 to-clinic-pink-400 rounded-[2.5rem] blur opacity-20 transition duration-1000"></div>

                <div className="relative bg-white p-2.5 rounded-[2.5rem] shadow-2xl overflow-hidden border border-white">
                  <img
                    src="profile.jpeg"
                    alt={t.hero.doctorName}
                    className="w-full h-80 sm:h-96 object-cover object-[center_15%] rounded-[2rem]"
                  />

                  {/* Floating badge over image */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-white/50 shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-clinic-teal-500 rounded-xl flex items-center justify-center">
                        <Award className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{t.hero.awardTitle}</p>
                        <p className="text-[9px] font-bold text-slate-500 uppercase">{t.hero.cabinetBadge}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-2xl">
              <p className="text-lg text-gray-600 leading-relaxed font-medium">
                {t.hero.bioPre}
                <span className="text-gray-900 font-bold"> {t.hero.bioCity}</span>
                {t.hero.bioMid}
                <span className="text-gray-900 font-bold"> {t.hero.bioHospital}</span>
                {' '}{t.hero.bioPost}
              </p>
            </div>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={WHATSAPP_APPOINTMENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-3 bg-gray-900 text-white font-black rounded-2xl shadow-xl hover:bg-black transition-all flex items-center justify-center text-base gap-3"
              >
                {t.hero.ctaAppointment}
                <ArrowRight className={`h-5 w-5 transition-transform ${dir === 'rtl' ? 'rotate-180 group-hover:-translate-x-2' : 'group-hover:translate-x-2'}`} />
              </a>

              <a
                href="tel:0537707274"
                className="flex items-center justify-center px-8 py-3 bg-white text-clinic-teal-700 border-2 border-clinic-teal-100 font-black rounded-2xl hover:bg-clinic-teal-50 transition-all shadow-md text-base gap-3 group"
              >
                <div className="p-1.5 bg-clinic-teal-100 rounded-lg group-hover:rotate-12 transition-transform">
                  <Phone className="h-5 w-5" />
                </div>
                <span dir="ltr" className="tabular-nums font-black">05 37 70 72 74</span>
              </a>
            </div>

            {/* Expertise Ribbon */}
            <div className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5 lg:gap-2 xl:gap-2.5 pt-6">
              {expertises.map((exp, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 sm:gap-2.5 px-2.5 py-1.5 sm:px-3 sm:py-2 bg-white/80 backdrop-blur-xs rounded-xl border border-slate-200/70 shadow-xs hover:border-clinic-teal-300 transition-all whitespace-nowrap shrink-0"
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-clinic-teal-50 text-clinic-teal-600 flex items-center justify-center shrink-0">
                    <exp.icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-black text-slate-800 uppercase tracking-wider">
                    {exp.title}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
