import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Articles from './components/Articles';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MedicalBot from './components/MedicalBot';
import AppointmentModal from './components/AppointmentModal';
import { WHATSAPP_APPOINTMENT_URL } from './constants';
import { useI18n } from './i18n';

function App() {
  const { t, dir } = useI18n();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'home' | 'services' | 'articles'>('home');

  const scrollToSection = (id: string) => {
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;

    if (isDesktop) {
      // ── Sur Web / Desktop : Toutes les sections sont affichées, scroll direct fluide ──
      setMobileTab('home');
      if (id === 'accueil') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.getElementById(id);
      if (element) {
        const navOffset = 85;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
          top: elementPosition - navOffset,
          behavior: 'smooth',
        });
      }
      return;
    }

    // ── Sur Mobile / Responsive : Services et Articles sont activés à la demande via navbar ──
    if (id === 'services') {
      setMobileTab('services');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (id === 'articles') {
      setMobileTab('articles');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Pour accueil, a-propos, temoignages, contact sur mobile :
    setMobileTab('home');
    if (id === 'accueil') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const navOffset = 85;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
          top: elementPosition - navOffset,
          behavior: 'smooth',
        });
      }
    }, 80);
  };

  const openModal = () => {
    window.open(WHATSAPP_APPOINTMENT_URL, '_blank', 'noopener,noreferrer');
  };
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navigation
        scrollToSection={scrollToSection}
        openModal={openModal}
      />

      {/* ── MODE MOBILE : Vue Dédiée Services (Accessible uniquement via Navbar) ── */}
      {mobileTab === 'services' && (
        <div className="lg:hidden pt-28">
          <div className="max-w-7xl mx-auto px-4 mb-4 flex items-center justify-between">
            <button
              onClick={() => {
                setMobileTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800 bg-white px-4 py-2.5 rounded-2xl shadow-sm border border-slate-200 active:scale-95 transition-all hover:bg-slate-50"
            >
              <ArrowLeft size={16} className={`text-clinic-teal-600 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
              {t.app.backHome}
            </button>
            <span className="text-[10px] font-black uppercase tracking-widest text-clinic-teal-600 bg-clinic-teal-50 px-3 py-1.5 rounded-full border border-clinic-teal-200">
              {t.app.specialties}
            </span>
          </div>
          <Services openModal={openModal} />
          <div className="text-center py-8 bg-slate-50">
            <button
              onClick={() => {
                setMobileTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-all hover:bg-black"
            >
              <ArrowLeft size={16} className={dir === 'rtl' ? 'rotate-180' : ''} />
              {t.app.backHome}
            </button>
          </div>
        </div>
      )}

      {/* ── MODE MOBILE : Vue Dédiée Articles (Accessible uniquement via Navbar) ── */}
      {mobileTab === 'articles' && (
        <div className="lg:hidden pt-28">
          <div className="max-w-7xl mx-auto px-4 mb-4 flex items-center justify-between">
            <button
              onClick={() => {
                setMobileTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800 bg-white px-4 py-2.5 rounded-2xl shadow-sm border border-slate-200 active:scale-95 transition-all hover:bg-slate-50"
            >
              <ArrowLeft size={16} className={`text-clinic-teal-600 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
              {t.app.backHome}
            </button>
            <span className="text-[10px] font-black uppercase tracking-widest text-clinic-teal-600 bg-clinic-teal-50 px-3 py-1.5 rounded-full border border-clinic-teal-200">
              {t.app.adviceArticles}
            </span>
          </div>
          <Articles />
          <div className="text-center py-8 bg-slate-50">
            <button
              onClick={() => {
                setMobileTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-all hover:bg-black"
            >
              <ArrowLeft size={16} className={dir === 'rtl' ? 'rotate-180' : ''} />
              {t.app.backHome}
            </button>
          </div>
        </div>
      )}

      {/* ── FLUX DE PAGE :
          - En mode Web (Desktop lg:) : TOUT s'affiche en continu (Hero, About, Services, Avis, Articles, Contact).
          - En mode Responsive (Mobile) : Quand mobileTab === 'home', affiche Hero, About, Avis, Contact. Services et Articles sont activés uniquement à la demande depuis la navbar.
      ── */}
      <div className={mobileTab === 'home' ? 'block' : 'hidden lg:block'}>
        <Hero
          scrollToSection={scrollToSection}
          openModal={openModal}
        />
        <About />

        {/* Section Services : visible sur desktop dans le flux principal */}
        <div className="hidden lg:block">
          <Services openModal={openModal} />
        </div>

        <Testimonials />

        {/* Section Articles : visible sur desktop dans le flux principal */}
        <div className="hidden lg:block">
          <Articles />
        </div>

        <Contact />
      </div>

      <Footer openModal={openModal} scrollToSection={scrollToSection} />

      <MedicalBot />

      <AppointmentModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}

export default App;
