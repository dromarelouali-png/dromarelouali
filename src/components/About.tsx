import { useState } from 'react';
import {
  GraduationCap, Building2, MapPin, Star, CheckCircle2
} from 'lucide-react';
import { useI18n } from '../i18n';
    
export default function About() {
  const { t, dir } = useI18n();
  const [activePanel, setActivePanel] = useState<number | null>(0);

  const education = t.about.education.map((edu) => ({
    ...edu,
    icon: GraduationCap,
  }));

  const experience = t.about.experience.map((exp) => ({
    ...exp,
    icon: Building2,
  }));

  return (
    <section id="a-propos" className="relative py-28 bg-slate-50/50 overflow-hidden selection:bg-clinic-teal-100">

      {/* Background Decorative Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-clinic-teal-50/50 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-clinic-pink-50/50 rounded-full blur-[120px] -z-10 -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-10 bg-clinic-teal-500 rounded-full"></span>
            <span className="text-[10px] font-black text-clinic-teal-600 uppercase tracking-[0.4em]">{t.about.eyebrow}</span>
            <span className="h-px w-10 bg-clinic-teal-500 rounded-full"></span>
          </div>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 uppercase tracking-tighter italic">
            {t.about.titleLead} <span className="text-clinic-teal-600 underline decoration-clinic-teal-100 decoration-8 underline-offset-4">{t.about.titleHighlight}</span>
          </h3>
        </div>

        {/* 2-Column Layout: Formation (50%) | Expérience (50%) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-20">

          {/* Column 1: FORMATION (Teal BG) - 50% */}
          <div className="bg-clinic-teal-500/40 backdrop-blur-xl p-8 sm:p-10 rounded-[3rem] border border-white shadow-xl shadow-clinic-teal-300/20 flex flex-col transition-all duration-700 hover:shadow-clinic-teal-200/30">
            <div className="flex items-center justify-center gap-4 mb-10">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-clinic-teal-200/50 group">
                <GraduationCap className="h-6 w-6 text-clinic-teal-600 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{t.about.formationTitle}</h3>
                <p className="text-[9px] font-bold text-clinic-teal-700/60 uppercase tracking-widest mt-0.5">{t.about.formationSubtitle}</p>
              </div>
            </div>

            <div className="relative flex-1">
              <div className={`absolute ${dir === 'rtl' ? 'right-[23px] left-auto' : 'left-[23px]'} top-2 bottom-8 w-px bg-clinic-teal-300/30`}></div>

              <div className="space-y-8">
                {education.map((edu, i) => (
                  <div key={i} className={`relative ${dir === 'rtl' ? 'pr-14 pl-0 text-right' : 'pl-14 text-left'} group`}>
                    <div className={`absolute ${dir === 'rtl' ? 'right-0 left-auto' : 'left-0'} top-0 w-12 h-12 rounded-full bg-white border border-clinic-teal-100 shadow-md flex items-center justify-center z-10 group-hover:border-clinic-teal-400 transition-colors`}>
                      <edu.icon className="h-5 w-5 text-clinic-teal-400 group-hover:text-clinic-teal-600 transition-colors" />
                    </div>

                    <div className="pt-0.5">
                      <p className="text-[14px] font-black text-clinic-teal-600 uppercase tracking-widest mb-1">{edu.year}</p>
                      <h4 className="text-[13px] font-black text-slate-900 leading-tight mb-1 group-hover:text-clinic-teal-600 transition-colors">{edu.title}</h4>
                      <p className="text-[12px] font-bold text-clinic-teal-700/50 italic">{edu.institution}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-5 bg-white/30 rounded-[2rem] border border-dashed border-clinic-teal-300 text-center">
                <p className="text-[12px] font-bold text-slate-900 italic leading-relaxed">
                  {t.about.formationQuote}
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: EXPÉRIENCE (Pink BG) - 50% */}
          <div className="bg-clinic-pink-500/40 backdrop-blur-xl p-8 sm:p-10 rounded-[3rem] border border-white shadow-xl shadow-clinic-pink-100/20 flex flex-col transition-all duration-700 hover:shadow-clinic-pink-200/30">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-clinic-pink-200/50 group">
                <Building2 className="h-6 w-6 text-clinic-pink-500 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{t.about.experienceTitle}</h3>
                <p className="text-[9px] font-bold text-clinic-pink-700/60 uppercase tracking-widest mt-0.5">{t.about.experienceSubtitle}</p>
              </div>
            </div>

            <div className="flex-1 flex flex-col gap-4">
              {experience.map((exp, i) => (
                <div key={i} className="p-5 bg-white/60 rounded-[2rem] border border-white shadow-sm hover:shadow-xl hover:shadow-clinic-pink-200/20 transition-all duration-500 group flex items-start gap-4">
                  <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-clinic-pink-500 group-hover:text-white transition-all duration-300 shadow-sm">
                    <exp.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[14px] font-black text-slate-900 leading-tight mb-1 group-hover:text-clinic-pink-600">{exp.role}</h4>
                    <div className="flex items-center gap-1 text-slate-400">
                      <MapPin className="h-4 w-4" />
                      <span className="text-[12px] font-bold italic truncate">{exp.location}</span>
                    </div>
                  </div>
                  <div className="self-center">
                    <CheckCircle2 className="h-4 w-4 text-clinic-pink-200 group-hover:text-clinic-pink-500 transition-colors" />
                  </div>
                </div>
              ))}

              <div className="mt-2 p-5 bg-white/30 rounded-[2rem] border border-dashed border-clinic-pink-200 text-center">
                <p className="text-[12px] font-bold text-slate-900 italic leading-relaxed">{t.about.experienceQuote}</p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="relative p-4 rounded-[2rem] bg-clinic-teal-600 text-white text-center shadow-lg hover:scale-105 transition-all duration-300">
                  <p className="text-2xl font-black leading-none mb-1">{t.about.yearsValue}</p>
                  <p className="text-[9px] font-black uppercase tracking-widest text-white/70">{t.about.yearsLabel}</p>
                </div>

                <div className="relative p-4 rounded-[2rem] bg-clinic-pink-600 text-white text-center shadow-lg hover:scale-105 transition-all duration-300">
                  <p className="text-2xl font-black leading-none mb-1">{t.about.establishmentsValue}</p>
                  <p className="text-[9px] font-black uppercase tracking-widest text-white/70">{t.about.establishmentsLabel}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- BOTTOM GALLERY (Visite Guidée) --- */}
        <div className="mt-24 pt-24 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
                {t.about.galleryTitleLead} <span className="text-clinic-teal-600">{t.about.galleryTitleHighlight}</span>
              </h3>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-2">{t.about.gallerySubtitle}</p>
            </div>
            <div className="flex gap-4">
              <div className="px-6 py-3 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
                <Star className="h-4 w-4 text-amber-400 fill-current" />
                <span className="text-xs font-black text-slate-700 uppercase tracking-tight">{t.about.practiceBadge}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 lg:h-[450px]">
            {[
              { id: 1, src: '/img1.jpg', position: 'object-center' },
              { id: 2, src: '/img2.jpg', position: 'object-center' },
              { id: 3, src: '/img3.jpg', position: 'object-center' },
              { id: 4, src: '/salledechographie.jpeg', position: 'object-center' },
              { id: 5, src: '/img4.jpeg', position: 'object-[center_40%]' },
            ].map((img, idx) => {
              const isActive = activePanel === idx;
              const content = t.about.gallery[idx];
              return (
                <div
                  key={img.id}
                  onClick={() => setActivePanel(activePanel === idx ? null : idx)}
                  onMouseEnter={() => setActivePanel(idx)}
                  onMouseLeave={() => setActivePanel(null)}
                  className={`relative overflow-hidden rounded-[2.5rem] transition-all duration-700 ease-in-out cursor-pointer shadow-xl
                    ${isActive ? 'lg:flex-[4] h-[320px] sm:h-[360px] lg:h-full' : 'lg:flex-[1] h-[220px] sm:h-[240px] lg:h-full'}`}
                >
                  <img
                    src={img.src}
                    alt={content.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${img.position || 'object-center'} ${isActive ? 'scale-105' : 'hover:scale-105'}`}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent transition-opacity duration-500 
                    ${isActive ? 'opacity-90' : 'opacity-40 lg:opacity-40'}`}></div>

                  {/* Content - Always visible on mobile, conditional on desktop */}
                  <div className={`absolute bottom-6 left-6 right-6 lg:bottom-10 lg:left-10 lg:right-10 transition-all duration-500 ${dir === 'rtl' ? 'text-right' : ''} 
                    ${isActive ? 'translate-y-0 opacity-100' : 'lg:translate-y-4 lg:opacity-0 translate-y-0 opacity-100'}`}>
                    <span className="text-[9px] lg:text-[10px] font-black text-clinic-teal-400 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full uppercase mb-2 lg:mb-4 inline-block">{t.about.viewPrefix} 0{idx + 1}</span>
                    <h4 className="text-xl lg:text-2xl font-black text-white uppercase tracking-tighter mb-1 lg:mb-2">{content.title}</h4>
                    <p className="text-[10px] lg:text-xs font-bold text-slate-300 italic">{content.desc}</p>
                  </div>

                  {/* Vertical title for collapsed state on desktop only */}
                  {!isActive && (
                    <div className="absolute inset-0 hidden lg:flex items-center justify-center pointer-events-none">
                      <p className="rotate-90 origin-center whitespace-nowrap text-[10px] font-black text-white/40 uppercase tracking-[0.5em]">
                        {content.title}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
