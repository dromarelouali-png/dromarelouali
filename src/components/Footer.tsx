import { Phone, MapPin, ArrowRight, Facebook, Instagram, Linkedin, Calendar } from 'lucide-react';
import { WHATSAPP_APPOINTMENT_URL } from '../constants';
import { useI18n } from '../i18n';

interface FooterProps {
  openModal?: () => void;
  scrollToSection?: (id: string) => void;
}

export default function Footer({ scrollToSection }: FooterProps) {
  const { t, dir } = useI18n();
  return (
    <footer className="bg-slate-950 text-white pt-10 pb-6 relative overflow-hidden font-sans selection:bg-clinic-teal-500/30">
      {/* Editorial Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-clinic-teal-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-clinic-pink-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-8">

          {/* Brand Column - Editorial Focus */}
          <div className="lg:col-span-1 space-y-6">
            <div className="space-y-4">
              <h3 className="text-3xl font-black tracking-tighter leading-none">
                {dir === 'rtl' ? (
                  <>الدكتور <span className="text-transparent bg-clip-text bg-gradient-to-r from-clinic-teal-400 to-clinic-pink-400">عمر الوالي</span></>
                ) : (
                  <>Dr Omar <span className="text-transparent bg-clip-text bg-gradient-to-r from-clinic-teal-400 to-clinic-pink-400">EL OUALI</span></>
                )}
              </h3>
              <div className="inline-flex items-center px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-clinic-teal-400">{t.footer.specialty}</span>
              </div>
            </div>

            <p className={`text-slate-400 text-lg font-medium italic leading-relaxed ${dir === 'rtl' ? 'border-r-2 pr-6 border-l-0 pl-0' : 'border-l-2 pl-6'} border-slate-800`}>
              {t.footer.tagline}
            </p>

            {/* Premium Social Links - Editorial Mini Hub */}
            <div className="flex gap-4 pt-4">
              {[
                { icon: Facebook, href: "https://web.facebook.com/p/Cabinet-Dr-El-Ouali-Omar-de-Gyn%C3%A9cologie-Obst%C3%A9trique-61555153168398/?_rdc=1&_rdr#", color: "hover:bg-blue-600" },
                { icon: Instagram, href: "https://www.instagram.com/dr_elouali_omar/", color: "hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-red-500 hover:to-purple-600" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/omar-el-ouali-a6aaa0109?originalSubdomain=ma", color: "hover:bg-blue-700" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${social.color} group`}
                >
                  <social.icon className="h-5 w-5 text-slate-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-1 space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">{t.footer.navigation}</h4>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-4">
              {[
                { id: 'accueil', name: t.footer.links.home },
                { id: 'a-propos', name: t.footer.links.about },
                { id: 'services', name: t.footer.links.services },
                { id: 'temoignages', name: t.footer.links.testimonials },
                { id: 'articles', name: t.footer.links.articles },
                { id: 'contact', name: t.footer.links.contact }
              ].map((link) => (
                <li key={link.id}>
                  {scrollToSection ? (
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className={`group flex items-center text-slate-400 hover:text-white transition-all font-bold text-sm ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                    >
                      <ArrowRight className={`h-4 w-4 opacity-0 transition-all text-clinic-teal-400 ${dir === 'rtl' ? 'ml-0 -translate-x-2 rotate-180 group-hover:ml-2 group-hover:opacity-100 group-hover:translate-x-0' : 'mr-0 -translate-x-2 group-hover:mr-2 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                      {link.name}
                    </button>
                  ) : (
                    <a
                      href={`#${link.id}`}
                      className={`group flex items-center text-slate-400 hover:text-white transition-all font-bold text-sm ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                    >
                      <ArrowRight className={`h-4 w-4 opacity-0 transition-all text-clinic-teal-400 ${dir === 'rtl' ? 'ml-0 -translate-x-2 rotate-180 group-hover:ml-2 group-hover:opacity-100 group-hover:translate-x-0' : 'mr-0 -translate-x-2 group-hover:mr-2 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-1 space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">{t.footer.contact}</h4>
            <div className="space-y-6">
              <div className="group">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-600 mb-2">{t.footer.appointmentLabel}</p>
                <div className="flex gap-4">
                  <a
                    href={WHATSAPP_APPOINTMENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/5 border border-white/10 rounded-xl group-hover:border-clinic-teal-500/50 transition-colors"
                  >
                    <Calendar className="h-5 w-5 text-clinic-teal-400" />
                  </a>
                  <div>
                    <a
                      href={WHATSAPP_APPOINTMENT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-lg font-black hover:text-clinic-teal-400 transition-colors tracking-tight text-left"
                    >
                      {t.footer.appointmentCta}
                    </a>
                    <a href="tel:0537707274" className="text-xs font-bold text-slate-500 flex items-center gap-2 mt-1 hover:text-clinic-pink-400 transition-colors">
                      <Phone className="h-3 w-3" /> {t.footer.callPrefix}: <span dir="ltr" className="tabular-nums">05 37 70 72 74</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="group border-t border-white/5 pt-6">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-600 mb-2">{t.footer.locationLabel}</p>
                <div className="flex gap-4">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                    <MapPin className="h-5 w-5 text-clinic-pink-400" />
                  </div>
                  <div className="text-sm font-bold text-slate-400 leading-relaxed italic group-hover:text-slate-300 transition-colors">
                    <p>{t.footer.addressLine1}</p>
                    <p>{t.footer.addressLine2}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Section - Editorial Footer */}
        <div className="pt-8 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] text-center lg:text-left">
              &copy; {new Date().getFullYear()} {t.footer.copyright}
            </p>
            <div className="hidden md:block w-px h-4 bg-slate-800"></div>
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em]">
              {t.footer.excellence}
            </p>
          </div>


        </div>
      </div>
    </footer>
  );
}