import { Phone, Clock, MessageCircle, Zap, Facebook, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { WHATSAPP_APPOINTMENT_URL } from '../constants';
import { useI18n } from '../i18n';


export default function Contact() {
  const { t, dir } = useI18n();
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-clinic-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-clinic-teal-200">
            <Zap className="h-4 w-4 text-clinic-teal-500 mr-2" />
            {t.contact.badge}
          </div>
          <h2 className="text-2xl md:text-5xl font-bold text-gray-900 mb-4">
            {t.contact.titleLead} <span className="text-clinic-teal-700">{t.contact.titleHighlight}</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-clinic-teal-500 to-clinic-pink-500 mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            {t.contact.intro}
          </p>
        </div>

        {/* Cartes de contact principales */}
        {/* <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-8 px-4">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group border border-clinic-teal-100 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-clinic-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Phone className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Téléphone Fixe</h3>
            <div className="space-y-1">
              <a href="tel:0537707274" className="text-2xl sm:text-3xl font-bold text-clinic-teal-700 hover:text-clinic-teal-800 transition block">
                05 37 70 72 74
              </a>
              <p className="text-sm text-gray-500 font-medium italic">Lun-Ven: 09:00 - 18:00</p>
              <p className="text-sm text-gray-500 font-medium italic">Samedi: 09:00 - 13:30</p>
            </div>

          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group border border-clinic-pink-100 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-clinic-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Mobile & WhatsApp</h3>
            <div className="space-y-1">
              <a
                href="https://wa.me/212622550494"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl sm:text-3xl font-bold text-clinic-pink-500 hover:text-clinic-pink-600 transition block"
              >
                06 22 55 04 94
              </a>
              <p className="text-sm text-gray-500 font-medium italic font-bold">Appels et messages WhatsApp</p>
            </div>
          </div>
        </div> */}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Section Gauche - Horaires et Infos */}
          <div className="lg:col-span-1 space-y-6">
            {/* Carte Horaires détaillés */}
            <div className={`bg-white rounded-2xl p-6 shadow-lg ${dir === 'rtl' ? 'border-r-4 border-l-0' : 'border-l-4'} border-clinic-teal-500`}>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Clock className="h-5 w-5 text-clinic-teal-500 mr-2" />
                {t.contact.hoursTitle}
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">{t.contact.weekdays}</span>
                  <span className="bg-clinic-teal-100 text-clinic-teal-700 px-3 py-1 rounded-full text-sm font-semibold">
                    09:00 - 18:00
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">{t.contact.saturday}</span>
                  <span className="bg-clinic-teal-100 text-clinic-teal-700 px-3 py-1 rounded-full text-sm font-semibold">
                    09:00 - 13:30
                  </span>
                </div>
                {/* <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700">Dimanche</span>
                  <span className="bg-clinic-pink-100 text-clinic-pink-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Fermé
                  </span>
                </div> */}
              </div>
            </div>

            {/* Carte Réseaux Sociaux - Redesign Editorial */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-100 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-clinic-pink-500/5 rounded-full blur-3xl transition-all group-hover:scale-150"></div>

              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-clinic-teal-400" />
                </div>
                {t.contact.followUs}
              </h3>

              <div className="space-y-4">
                {/* Facebook */}
                <a
                  href="https://web.facebook.com/p/Cabinet-Dr-El-Ouali-Omar-de-Gyn%C3%A9cologie-Obst%C3%A9trique-61555153168398/?_rdc=1&_rdr#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 p-4 bg-blue-50/50 hover:bg-blue-600 hover:text-white rounded-[1.5rem] transition-all duration-300 group/link border border-blue-100/50"
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-blue-600 group-hover/link:scale-110 transition-transform">
                    <Facebook className="h-6 w-6" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Facebook</p>
                    <p className="text-sm font-bold">Cabinet Dr. El Ouali Omar</p>
                  </div>
                  <ArrowRight className="h-5 w-5 opacity-0 -translate-x-4 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-white" />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/dr_elouali_omar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 p-4 bg-pink-50/50 hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-red-500 hover:to-purple-600 hover:text-white rounded-[1.5rem] transition-all duration-300 group/link border border-pink-100/50"
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-pink-600 group-hover/link:scale-110 transition-transform">
                    <Instagram className="h-6 w-6" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Instagram</p>
                    <p className="text-sm font-bold">@dr_elouali_omar</p>
                  </div>
                  <ArrowRight className="h-5 w-5 opacity-0 -translate-x-4 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-white" />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/omar-el-ouali-a6aaa0109?originalSubdomain=ma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 p-4 bg-slate-50/50 hover:bg-blue-700 hover:text-white rounded-[1.5rem] transition-all duration-300 group/link border border-slate-200/50"
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-blue-700 group-hover/link:scale-110 transition-transform">
                    <Linkedin className="h-6 w-6" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">LinkedIn</p>
                    <p className="text-sm font-bold">Dr. Omar EL OUALI</p>
                  </div>
                  <ArrowRight className="h-5 w-5 opacity-0 -translate-x-4 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Section Droite - Carte et Actions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Carte Google Maps */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="p-6 bg-gradient-to-r from-clinic-teal-50 to-clinic-pink-50 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{t.contact.cabinetTitle}</h3>
                    <p className="text-gray-600 text-sm">{t.contact.address}</p>
                  </div>
                  <a
                    href="https://www.google.com/maps/place/Cabinet+de+Gyn%C3%A9cologie-Obst%C3%A9trique+Dr+EL+OUALI+Omar+%7C+%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9+%D8%B7%D8%A8+%D8%A7%D9%84%D9%86%D8%B3%D8%A7%D8%A1+%D9%88%D8%A7%D9%84%D8%AA%D9%88%D9%84%D9%8A%D8%AF+%D8%AF.+%D8%A7%D9%84%D9%88%D8%A7%D9%84%D9%8A+%D8%B9%D9%85%D8%B1%E2%80%AD/data=!4m2!3m1!1s0x0:0x689d3d6983c9b4cd?sa=X&ved=1t:2428&ictx=111"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-clinic-teal-500 text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-clinic-teal-600 transition"
                  >
                    {t.contact.openMaps}
                  </a>
                </div>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3306.960244794833!2d-6.852391024340798!3d34.0192078731707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda76c66c30f4001%3A0xc063c6c06a88cf8e!2sRue%20Afghanistan%2C%20Rabat!5e0!3m2!1sfr!2sma!4v1700000000000!5m2!1sfr!2sma"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t.contact.mapTitle}
              ></iframe>
            </div>

            {/* Actions Rapides */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-clinic-teal-500 to-clinic-teal-700 rounded-2xl p-6 text-white">
                <h4 className="font-bold text-lg mb-3">{t.contact.callTitle}</h4>
                <p className="text-sm opacity-90 mb-4">{t.contact.callText}</p>
                <a
                  href="tel:0537707274"
                  className="inline-flex items-center justify-center w-full bg-white text-clinic-teal-700 py-3 rounded-xl font-bold hover:bg-gray-100 transition gap-2"
                >
                  <Phone className="h-5 w-5" />
                  <span dir="ltr" className="tabular-nums">05 37 70 72 74</span>
                </a>
              </div>

              <div className="bg-gradient-to-br from-clinic-pink-500 to-clinic-pink-500 rounded-2xl p-6 text-white">
                <h4 className="font-bold text-lg mb-3">{t.contact.messageTitle}</h4>
                <p className="text-sm opacity-90 mb-4">{t.contact.messageText}</p>
                <a
                  href={WHATSAPP_APPOINTMENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full bg-white text-clinic-pink-500 py-3 rounded-xl font-bold hover:bg-gray-100 transition gap-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span dir="ltr" className="tabular-nums">07 68 04 44 64</span>                  
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
