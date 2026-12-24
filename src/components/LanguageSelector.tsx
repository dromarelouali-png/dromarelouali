import { useState } from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { useI18n, type Language } from '../i18n';

const languages = [
  { code: 'fr', label: 'FR', name: 'Français', flag: 'https://flagcdn.com/w20/fr.png' },
  { code: 'en', label: 'EN', name: 'English', flag: 'https://flagcdn.com/w20/gb.png' },
  { code: 'ar', label: 'AR', name: 'العربية', flag: 'https://flagcdn.com/w20/ma.png' },
  { code: 'es', label: 'ES', name: 'Español', flag: 'https://flagcdn.com/w20/es.png' },
];

interface LanguageSelectorProps {
  variant?: 'dropdown' | 'grid';
  onSelect?: () => void;
}

export default function LanguageSelector({ variant = 'dropdown', onSelect }: LanguageSelectorProps) {
  const { language, setLanguage, t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);

  const changeLanguage = (langCode: string) => {
    setLanguage(langCode as Language);
    setIsOpen(false);

    // Trigger callback to close menu/drawer
    if (onSelect) onSelect();
  };

  const currentLanguage = languages.find(l => l.code === language) || languages[0];

  if (variant === 'grid') {
    return (
      <div className="flex justify-center gap-2 w-full p-2">
        {languages.map((lang) => {
          const isActive = language === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all duration-300 min-w-[65px] ${isActive
                ? 'bg-clinic-teal-400 text-white shadow-lg scale-105'
                : 'bg-white/50 text-slate-500 hover:bg-white border border-slate-100'
                }`}
            >
              <img src={lang.flag} alt={lang.name} className="w-6 h-4 object-cover rounded shadow-sm" />
              <span className="font-black text-[10px] tracking-widest uppercase">{lang.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-white/40 backdrop-blur-md border border-white/40 text-slate-700 hover:text-clinic-teal-600 transition-all duration-300 shadow-sm hover:shadow-md group"
      >
        <Globe className="h-4 w-4 text-clinic-teal-600 group-hover:rotate-12 transition-transform" />
        <span className="font-extrabold text-[13px] tracking-tight uppercase">{currentLanguage.label}</span>
        <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-md border border-gray-100 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="py-1">
              <div className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">
                {t.selector.title}
              </div>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`flex items-center justify-between w-full px-4 py-3 text-sm transition-colors duration-200 ${language === lang.code
                    ? 'bg-clinic-teal-50 text-clinic-teal-700'
                    : 'text-gray-700 hover:bg-gray-50'
                    }`}
                >
                  <div className="flex items-center space-x-3">
                    <img src={lang.flag} alt={lang.name} className="w-5 h-3.5 object-cover rounded shadow-sm" />
                    <span className="font-medium">{lang.name}</span>
                  </div>
                  {language === lang.code && (
                    <div className="w-1.5 h-1.5 rounded-full bg-clinic-teal-500 shadow-[0_0_8px_rgba(13,148,136,0.5)]"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
