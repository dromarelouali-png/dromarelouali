import { useState, useEffect } from 'react';
import { Menu, X, Home, User, Stethoscope, MessageCircle, BookOpen, Phone } from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import { WHATSAPP_APPOINTMENT_URL } from '../constants';
import { useI18n } from '../i18n';

interface NavigationProps {
  scrollToSection: (id: string) => void;
  openModal?: () => void;
}

export default function Navigation({ scrollToSection }: NavigationProps) {
  const { t, dir } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState('accueil');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    scrollToSection(id);
    setActiveItem(id);
    setMobileMenuOpen(false);
  };

  const menuItems = [
    { id: 'accueil', label: t.nav.home, icon: Home },
    { id: 'a-propos', label: t.nav.about, icon: User },
    { id: 'services', label: t.nav.services, icon: Stethoscope },
    { id: 'temoignages', label: t.nav.reviews, icon: MessageCircle },
    { id: 'articles', label: t.nav.articles, icon: BookOpen },
    { id: 'contact', label: t.nav.contact, icon: Phone },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        :root {
          --teal:      #0d9488;
          --teal-light:#99f6e4;
          --teal-dark: #0f766e;
          --sky:       #0ea5e9;
          --emerald:   #10b981;
          --glass-bg:  rgba(255,255,255,0.18);
          --glass-border: rgba(255,255,255,0.45);
          --glass-shadow: 0 8px 32px rgba(13,148,136,0.12);
          --text-main: #0f172a;
          --text-muted:#475569;
        }

        /* Ambient background gradient (top strip) */
        .nav-ambient {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 90px;
          z-index: 49;
          background: linear-gradient(135deg,
            rgba(13,148,136,0.18) 0%,
            rgba(14,165,233,0.12) 40%,
            rgba(16,185,129,0.10) 100%);
          pointer-events: none;
          transition: opacity 0.4s ease;
        }
        .nav-ambient.scrolled { opacity: 0; }

        /* Main glass bar — floats with rounded corners */
        .glass-bar {
          font-family: 'Outfit', sans-serif;
          position: fixed;
          top: 15px; left: 50%; transform: translateX(-50%);
          z-index: 50;
          width: calc(100% - 32px);
          max-width: 1380px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 16px;
          border-radius: 26px;
          background: rgba(255, 255, 255, 0.35);
          border: 1px solid rgba(255, 255, 255, 0.55);
          backdrop-filter: blur(25px) saturate(200%);
          -webkit-backdrop-filter: blur(25px) saturate(200%);
          box-shadow: 0 10px 40px rgba(13, 148, 136, 0.12), inset 0 1px 1px rgba(255, 255, 255, 0.6);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .glass-bar.scrolled {
          top: 10px;
          height: 64px;
          background: rgba(255, 255, 255, 0.94);
          border-color: rgba(13, 148, 136, 0.18);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
        }

        .gl-col { display: flex; align-items: center; }
        .gl-col-left { flex: 1; justify-content: flex-start; padding-left: 6px; }
        .gl-col-center { flex: 2; justify-content: center; }
        .gl-col-right { flex: 1; justify-content: flex-end; padding-right: 6px; gap: 10px; }

        /* Logo */
        .gl-logo {
          display: flex; align-items: center; gap: 12px;
          border: none; background: none; cursor: pointer; padding: 0;
        }
        .gl-logo-img {
          width: 46px; height: 46px; border-radius: 14px;
          object-fit: contain; background: white;
          border: 1px solid rgba(13, 148, 136, 0.2);
          padding: 3px;
          transition: all 0.3s;
        }
        .gl-logo-name {
          display: block; font-size: 16px; font-weight: 800;
          color: #0f172a; letter-spacing: -0.02em; line-height: 1.1;
        }
        .gl-logo-sub {
          display: block; font-size: 9px; font-weight: 800;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--teal); margin-top: 2px; opacity: 0.9;
        }

        /* Desktop nav links */
        .gl-links { display: flex; align-items: center; gap: 6px; }

        .gl-item {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 15px;
          border-radius: 16px;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          border: none;
          background: transparent;
          cursor: pointer;
          white-space: nowrap;
          color: #334155;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          font-family: 'Outfit', sans-serif;
        }
        .gl-item-icon {
          color: #64748b;
          transition: all 0.25s ease;
          flex-shrink: 0;
        }
        .gl-item:hover {
          color: var(--teal);
          background: rgba(13, 148, 136, 0.08);
          transform: translateY(-1px);
        }
        .gl-item:hover .gl-item-icon {
          color: var(--teal);
          transform: scale(1.15);
        }
        .gl-item.active {
          color: var(--teal);
          font-weight: 800;
          background: white;
          box-shadow: 0 4px 16px rgba(13, 148, 136, 0.14);
        }
        .gl-item.active .gl-item-icon {
          color: var(--teal);
        }

        /* CTA button */
        .gl-cta {
          font-family: 'Outfit', sans-serif;
          padding: 11px 22px; border-radius: 18px;
          font-size: 14px; font-weight: 800; letter-spacing: 0.03em;
          text-transform: uppercase; border: none; cursor: pointer;
          background: #0f172a; color: #fff;
          transition: all 0.3s; box-shadow: 0 10px 20px rgba(15, 23, 42, 0.15);
          display: inline-flex; align-items: center; justify-content: center; text-decoration: none;
        }
        .gl-cta:hover { background: var(--teal); transform: translateY(-2px); box-shadow: 0 12px 25px rgba(13, 148, 136, 0.25); }

        /* Burger for Tablet/Mobile */
        .gl-burger {
          width: 44px; height: 44px; border-radius: 14px;
          background: white; border: 1px solid rgba(13, 148, 136, 0.1);
          display: flex; align-items: center; justify-content: center;
          color: #0f172a; cursor: pointer; transition: all 0.3s;
        }

        /* Responsive Visibility */
        @media (min-width: 1200px) {
          .nav-desktop { display: flex !important; width: 100%; align-items: center; }
          .nav-mobile-trigger { display: none !important; }
        }
        @media (max-width: 1199px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-trigger { display: flex !important; }
        }

        /* Updated Sophisticated Mobile Drawer */
        .gl-drawer {
          font-family: 'Outfit', sans-serif;
          position: fixed;
          top: 0; right: 0; bottom: 0;
          z-index: 1000;
          width: 85%;
          max-width: 400px;
          background: white;
          box-shadow: -20px 0 60px rgba(0,0,0,0.15);
          overflow-y: auto;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .gl-drawer.open { transform: translateX(0); }
        .gl-drawer.closed { transform: translateX(100%); }

        .gl-drawer-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(8px);
          z-index: 999;
          opacity: 0; pointer-events: none;
          transition: opacity 0.4s ease;
        }
        .gl-drawer-overlay.open { opacity: 1; pointer-events: auto; }

        .gl-drawer-header {
          position: relative;
          height: 200px;
          overflow: hidden;
          background: #f8fafc;
        }
        .gl-drawer-header-img {
          position: absolute;
          inset: 0;
          width: 100%; height: 100%;
          object-fit: cover;
          filter: blur(10px) saturate(1.5);
          transform: scale(1.1);
          opacity: 0.5;
        }
        .gl-drawer-header-content {
          position: relative;
          z-index: 10;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 32px;
          background: linear-gradient(to top, white 10%, transparent 100%);
        }
        .gl-drawer-close {
          position: absolute;
          top: 24px; right: 24px;
          z-index: 20;
          width: 48px; height: 48px;
          border-radius: 16px;
          background: white/60;
          backdrop-filter: blur(20px);
          border: 1px solid white;
          display: flex;
          align-items: center; justify-content: center;
          color: #0f172a;
          box-shadow: 0 10px 20px rgba(0,0,0,0.08);
          cursor: pointer;
        }

        .gl-drawer-body {
          padding: 12px 24px 40px;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .gl-drawer-links {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .gl-drawer-link {
          width: 100%;
          text-align: left;
          padding: 16px 20px;
          border-radius: 18px;
          font-size: 18px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: -0.01em;
          color: #0f172a;
          background: transparent;
          border: none;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .gl-drawer-link.active {
          background: #f1f5f9;
          color: var(--teal);
          transform: translateX(8px);
        }

        .gl-drawer-cta {
          margin-top: 12px;
          width: 100%;
          padding: 20px;
          border-radius: 24px;
          background: #0f172a;
          color: white;
          font-size: 14px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          border: none;
          cursor: pointer;
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.2);
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          text-decoration: none;
        }
        .gl-drawer-cta:hover { background: var(--teal); transform: translateY(-2px); }

        /* RTL Adaptations */
        [dir="rtl"] .glass-bar,
        [dir="rtl"] .gl-item,
        [dir="rtl"] .gl-cta,
        [dir="rtl"] .gl-drawer {
          font-family: 'Cairo', 'Outfit', sans-serif;
        }
        [dir="rtl"] .gl-col-left {
          padding-left: 0;
          padding-right: 6px;
        }
        [dir="rtl"] .gl-col-right {
          padding-right: 0;
          padding-left: 6px;
        }
        [dir="rtl"] .gl-logo {
          text-align: right;
        }
        [dir="rtl"] .gl-drawer {
          left: 0;
          right: auto;
          box-shadow: 20px 0 60px rgba(0,0,0,0.15);
          transform: translateX(-100%);
        }
        [dir="rtl"] .gl-drawer.open {
          transform: translateX(0);
        }
        [dir="rtl"] .gl-drawer.closed {
          transform: translateX(-100%);
        }
        [dir="rtl"] .gl-drawer-close {
          left: 24px;
          right: auto;
        }
        [dir="rtl"] .gl-drawer-link {
          text-align: right;
        }
        [dir="rtl"] .gl-drawer-link.active {
          transform: translateX(-8px);
        }
      `}</style>

      {/* Ambient color wash */}
      <div className={`nav-ambient ${scrolled ? 'scrolled' : ''}`} />

      {/* ── 3-Column Split Navigation ─────────────────── */}
      <nav className={`glass-bar ${scrolled ? 'scrolled' : ''}`}>

        {/* DESKTOP CONTENT */}
        <div className="nav-desktop hidden w-full items-center">
          {/* Column 1: Logo */}
          <div className="gl-col gl-col-left">
            <button className="gl-logo" onClick={() => handleNav('accueil')}>
              <img src="/logo.png" alt="Logo" className="gl-logo-img" />
              <div>
                <span className="gl-logo-name">{t.nav.doctorName}</span>
                <span className="gl-logo-sub">{t.nav.logoSubtitle}</span>
              </div>
            </button>
          </div>

          {/* Column 2: Centered Links */}
          <div className="gl-col gl-col-center">
            <div className="gl-links">
              {menuItems.map(({ id, label, icon: Icon }) => {
                const isActive = activeItem === id;
                return (
                  <button
                    key={id}
                    onClick={() => handleNav(id)}
                    className={`gl-item ${isActive ? 'active' : ''}`}
                  >
                    <Icon size={17} className="gl-item-icon" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 3: Actions */}
          <div className="gl-col gl-col-right">
            <LanguageSelector />
            <a
              href={WHATSAPP_APPOINTMENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="gl-cta"
            >
              {t.nav.appointment}
            </a>
          </div>
        </div>

        {/* MOBILE TRIGGER (Visible only on medium/small screens) */}
        <div className="nav-mobile-trigger w-full flex items-center justify-between lg:px-2">
          <button className="gl-logo" onClick={() => handleNav('accueil')}>
            <img src="/logo.png" alt="Logo" className="gl-logo-img" />
            <div>
              <span className="gl-logo-name">{t.nav.doctorName}</span>
              <span className="gl-logo-sub text-[8px]">{t.nav.drawerSubtitle}</span>
            </div>
          </button>

          <button className="gl-burger" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* ── Mobile Drawer ───────────────────────── */}
      <div className={`gl-drawer-overlay ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>
      <div className={`gl-drawer ${mobileMenuOpen ? 'open' : 'closed'}`}>
        <div className="gl-drawer-header">
          <img src="profile.jpeg" className="gl-drawer-header-img" alt="" />
          <button className="gl-drawer-close" onClick={() => setMobileMenuOpen(false)}>
            <X size={24} strokeWidth={2.5} />
          </button>
          <div className="gl-drawer-header-content">
            <h3 className="text-xl font-black text-slate-900 leading-tight uppercase italic">
              {dir === 'rtl' ? (
                <>الدكتور <br /><span className="text-clinic-teal-500">عمر الوالي</span></>
              ) : (
                <>DR OMAR <br /> <span className="text-clinic-teal-500">EL OUALI</span></>
              )}
            </h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t.nav.drawerSubtitle}</p>
          </div>
        </div>

        <div className="gl-drawer-body">
          <div className="bg-slate-50/50 p-2 rounded-[24px] border border-slate-100">
            <LanguageSelector variant="grid" onSelect={() => setMobileMenuOpen(false)} />
          </div>

          <div className="gl-drawer-links">
            {menuItems.map(({ id, label, icon: Icon }) => {
              const active = activeItem === id;
              return (
                <button
                  key={id}
                  onClick={() => handleNav(id)}
                  className={`gl-drawer-link ${active ? 'active' : ''}`}
                >
                  <Icon size={20} className={active ? 'text-clinic-teal-500' : 'text-slate-400'} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <a
            href={WHATSAPP_APPOINTMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="gl-drawer-cta"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t.nav.bookAppointment}
          </a>
        </div>
      </div>
    </>
  );
}