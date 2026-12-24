import { useState, useEffect, useRef } from 'react';
import {
  X,
  Bot,
  Clock,
  MapPin,
  Stethoscope,
  Baby,
  Microscope,
  FlaskConical,
  RefreshCw,
  HeartPulse,  
  Scissors,
  Eye,
  Shield,
  Languages,
  CalendarCheck,
} from 'lucide-react';
import { MAPS_URL } from '../constants';

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
type Lang = 'fr' | 'ar';

interface FaqItem {
  icon: React.ElementType;
  question: string;
  answer: string;
  type?: 'whatsapp' | 'maps';
  phone?: string;
  url?: string;
}

interface Message {
  type: 'bot' | 'user';
  content: 'text' | 'whatsapp' | 'maps';
  text: string;
  time: string;
  phone?: string;
  url?: string;
}

// ─────────────────────────────────────────────
// Données FAQ bilingues
// ─────────────────────────────────────────────
const faqData: Record<Lang, FaqItem[]> = {
  fr: [
    {
      icon: Clock,
      question: 'Horaires d\'ouverture',
      answer:
        'Le cabinet est ouvert du Lundi au Vendredi de 09h00 à 18h00, et le Samedi de 09h00 à 13h30. Fermé le Dimanche.',
    },
    {
      icon: CalendarCheck,
      question: 'Prendre rendez-vous',
      type: 'whatsapp',
      phone: '0768044464',
      answer: 'whatsapp',
    },
    {
      icon: MapPin,
      question: 'Localisation',
      type: 'maps',
      url: MAPS_URL,
      answer: 'maps',
    },
    {
      icon: Stethoscope,
      question: 'Spécialités',
      answer:
        "Le Dr Omar EL OUALI est spécialisé en gynécologie-obstétrique : consultations gynécologiques, suivi de la grossesse, échographies 3D/4D, AMP, chirurgie mini-invasive (cœlioscopie, hystéroscopie), sénologie et chirurgie du sein.",
    },
    {
      icon: Baby,
      question: 'Suivi de grossesse',
      answer:
        "L'accompagnement commence dès la conception : consultations prénatales mensuelles, échographies du 1er, 2ème et 3ème trimestre, suivi des grossesses à risque et suivi post-natal.",
    },
    {
      icon: Microscope,
      question: 'Échographie 3D/4D',
      answer:
        'Le cabinet est équipé d’un échographe de dernière génération (3D/4D et Doppler couleur) : images HD en temps réel et zéro rayonnement, pour un suivi prénatal précis.',
    },
    {
      icon: FlaskConical,
      question: 'AMP / Fertilitité',
      answer:
        'Bilan complet de l’infertilité du couple : analyse du sperme, induction d’ovulation, suivi monitoré et conseil personnalisé pour la procréation.',
    },
    {
      icon: RefreshCw,
      question: 'Contraception',
      answer:
        'Conseil personnalisé sur toutes les méthodes contraceptives : pilule, DIU hormonal ou cuivre, implant. Le suivi annuel est inclus.',
    },
    {
      icon: HeartPulse,
      question: 'Ménopause',
      answer:
        'Bilan de ménopause, traitement des bouffées de chaleur et des symptômes, selon les antécédents. La prévention de l’ostéoporose est également abordée.',
    },
    {
      icon: Scissors,
      question: 'Cœlioscopie',
      answer:
        'Le Dr Omar pratique la cœlioscopie : chirurgies mini-invasives, incisions minimes et récupération rapide. Indications : kystes ovariens, endométriose, infertilité tubaire.',
    },
    {
      icon: Eye,
      question: 'Hystéroscopie',
      answer:
        'Hystéroscopie diagnostique et thérapeutique, sans incision : exploration de la cavité utérine, résection des polypes et des fibromes sous-muqueux, suivi des synéchies.',
    },
    {
      icon: Shield,
      question: 'Sénologie',
      answer:
        'Dépistage et prise en charge des maladies du sein : échographie mammaire, diagnostic des nodules, biopsies si nécessaire, puis chirurgie mammaire si besoin. Suivi post-traitement inclus.',
    },
  ],
  ar: [
    {
      icon: Clock,
      question: 'أوقات العمل',
      answer: 'العيادة مفتوحة من الاثنين إلى الجمعة من 09:00 إلى 18:00، والسبت من 09:00 إلى 13:30. مغلقة يوم الأحد.',
    },
    {
      icon: CalendarCheck,
      question: 'حجز موعد',
      type: 'whatsapp',
      phone: '0768044464',
      answer: 'whatsapp',
    },
    {
      icon: MapPin,
      question: 'الموقع',
      type: 'maps',
      url: MAPS_URL,
      answer: 'maps',
    },
    {
      icon: Stethoscope,
      question: 'التخصصات',
      answer:
        'الدكتور إل أوالي متخصص في أمراض النساء والتوليد: الاستشارات النسائية، متابعة الحمل، السونار ثلاثي الأبعاد، المساعدة على الإنجاب، والجراحات التدخلية (السيولوسكوبي والرحم)، سرنولوجيا والجراحة المامية.',
    },
    {
      icon: Baby,
      question: 'متابعة الحمل',
      answer:
        'يبدأ المتابعة منذ الحمل: استشارات تنضرية شهرية، سونارات الأشهر الثلاثة الأولى والثانية والثالثة، متابعة الحملات الخطرة ومتابعة ما بعد الولادة.',
    },
    {
      icon: Microscope,
      question: 'السونار ثلاثي الأبعاد',
      answer:
        'العيادة مجهزة بأحدث أجهزة السونار (ثلاثي/رباعي الأبعاد ودوبلر): تصوير HD في الوقت الحقيقي ودون إشعاع، لمتابعة أسهل.',
    },
    {
      icon: FlaskConical,
      question: 'الخصوبة والتحفيز',
      answer:
        'فحص شامل للعقم: تحليل السائل المنوي، تحفيز الإباضة، المتابعة المراقبة واستشارة شخصية للإنجاب.',
    },
    {
      icon: RefreshCw,
      question: 'منع الحمل',
      answer:
        'نصيحة شخصية حول وسائل منع الحمل: الحبوب، اللولب الهرموني أو النحاسي، والغرسة. المتابعة السنوية مشمولة.',
    },
    {
      icon: HeartPulse,
      question: 'سن اليأس',
      answer:
        'تقييم سن اليأس، وعلاج الهبات الساخنة والأعراض المرتبطة، حسب الحالة. كذلك الوقاية من هشاشة العظام في المتابعة السنوية.',
    },
    {
      icon: Scissors,
      question: 'الجراحات التدخلية',
      answer:
        'الجراحات التدخلية بأقل شق: كيسات المبيض، الاختلالات التناسلية والعقم غير المستقر. استعادة سريعة وألم أقل.',
    },
    {
      icon: Eye,
      question: 'تنظير الرحم',
      answer:
        'تنظير الرحم وتشخيص الاضطرابات دون شق: استكشاف الرحم، إزالة أورام تحت المخاط والوظائف غير الطبيعية.',
    },
    {
      icon: Shield,
      question: 'سرنولوجيا',
      answer:
        'دقائق الفحص بعد الإخصائي في أمراض الثدي: السونار المخصصة، تشخيص الكتل، وعمليات جراحية عند الحاجة. المتابعة بعد العلاج مشمولة.',
    },
  ],
};

// ─────────────────────────────────────────────
// UI Labels bilingues
// ─────────────────────────────────────────────
const ui = {
  fr: {
    greeting:
      "Bonjour ! Je suis l'assistant du Dr Omar EL OUALI, gynécologue obstétricien à Rabat. Comment puis-je vous aider ?",
    online: 'En ligne',
    title: 'Assistant Médical',
    faq_label: 'Questions fréquentes',
    footer: "Réponses automatiques · Dr Omar EL OUALI — Gynécologie Obstétrice · Rabat",
    whatsapp_text: (phone: string) =>
      `Contactez-nous directement au ${phone} ou sur WhatsApp :`,
    whatsapp_btn: 'Ouvrir WhatsApp',
    maps_text: "Voici l'adresse du cabinet du Dr Omar EL OUALI à Rabat :",
    maps_btn: 'Voir sur Google Maps',
    lang_prompt: 'Choisissez votre langue / اختر لغتك',
    choose_fr: 'Français',
    choose_ar: 'العربية',
  },
  ar: {
    greeting:
      'مرحباً! أنا مساعد الدكتور عمر الوالي، أخصائي أمراض النساء والتوليد بمدينة الرباط. كيف يمكنني مساعدتك؟',
    online: 'متاح',
    title: 'المساعد الطبي',
    faq_label: 'الأسئلة الشائعة',
    footer: 'ردود تلقائية · الدكتور عمر الوالي — أمراض النساء والتوليد · الرباط',
    whatsapp_text: (phone: string) => `تواصلي معنا مباشرة على الرقم ${phone} :`,
    whatsapp_btn: 'فتح واتساب',
    maps_text: 'إليك عنوان عيادة الدكتور عمر الوالي بمدينة الرباط :',
    maps_btn: 'عرض على خرائط جوجل',
    lang_prompt: 'اختر لغتك',
    choose_fr: 'Français',
    choose_ar: 'العربية',
  },
};

// ─────────────────────────────────────────────
// Composant principal
// ─────────────────────────────────────────────
const MedicalBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [lang, setLang] = useState<Lang | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Initialiser le bot après sélection de langue
  const handleLangSelect = (selectedLang: Lang) => {
    setLang(selectedLang);
    setMessages([
      {
        type: 'bot',
        content: 'text',
        text: ui[selectedLang].greeting,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const handleQuestionClick = (faq: FaqItem) => {
    if (!lang) return;
    const userMsg: Message = {
      type: 'user',
      content: 'text',
      text: faq.question,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);

      let botMsg: Message = {
        type: 'bot',
        content: 'text',
        text: '',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      if (faq.type === 'whatsapp') {
        botMsg.content = 'whatsapp';
        botMsg.phone = faq.phone;
        botMsg.text = ui[lang].whatsapp_text(faq.phone || '');
      } else if (faq.type === 'maps') {
        botMsg.content = 'maps';
        botMsg.url = faq.url;
        botMsg.text = ui[lang].maps_text;
      } else {
        botMsg.content = 'text';
        botMsg.text = faq.answer;
      }

      setMessages((prev) => [...prev, botMsg]);
    }, 1200);
  };

  const handleClose = () => {
    if (!isOpen) return;
    setIsClosing(true);
    window.setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 220);
  };

  const handleOpen = () => {
    setIsOpen(true);
  };

  const resetLang = () => {
    setLang(null);
    setMessages([]);
  };

  const currentUi = lang ? ui[lang] : ui['fr'];
  const isRtlChat = lang === 'ar';

  const renderMessage = (msg: Message) => {
    const isRtl = lang === 'ar';

    if (msg.content === 'whatsapp') {
      return (
        <div>
          <p className="text-sm mb-2">{msg.text}</p>
          <a
            href={`https://wa.me/212${(msg.phone || '').replace(/^0/, '')}?text=${encodeURIComponent(
              isRtl
                ? 'مرحباً د. إل أوالي، أودّ حجز موعد في عيادتكم.'
                : 'Bonjour Dr EL OUALI, je souhaite prendre rendez-vous.',
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-clinic-teal-500 to-clinic-pink-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:shadow-clinic-teal-500/30 transition-all"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 fill-white"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.123 1.532 5.856L.057 23.882a.5.5 0 0 0 .61.61l6.052-1.475A11.953 11.953 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.933 0-3.741-.524-5.293-1.433l-.379-.226-3.932.957.974-3.912-.247-.394A9.956 9.956 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            {currentUi.whatsapp_btn}
          </a>
        </div>
      );
    }

    if (msg.content === 'maps') {
      return (
        <div>
          <p className="text-sm mb-2">{msg.text}</p>
          <a
            href={msg.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-clinic-teal-500 to-clinic-pink-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:shadow-clinic-teal-500/30 transition-all"
          >
            <MapPin className="w-4 h-4" />
            {currentUi.maps_btn}
          </a>
        </div>
      );
    }

    return (
      <p
        className={`text-sm leading-relaxed ${isRtl ? 'text-right' : 'text-left'}`}
      >
        {msg.text}
      </p>
    );
  };

  return (
    <div className="fixed bottom-5 right-4 md:bottom-8 md:right-8 z-[100]">
      {/* ── Bouton flottant ── */}
      <button
        onClick={isOpen ? handleClose : handleOpen}
        className="group relative active:scale-95 transition-all duration-200"
        aria-label="Assistant médical"
      >
        {/* Anneau de diffusion (effet « en ligne ») */}
        {!isOpen && (
          <span
            className="absolute inset-0 rounded-full bg-clinic-teal-400/40 animate-ping"
            aria-hidden="true"
          />
        )}
        <div
          className={`relative flex items-center justify-center w-16 h-16 rounded-2xl shadow-2xl transition-all duration-300 group-hover:scale-105 ${
            isOpen
              ? 'bg-gradient-to-br from-slate-800 to-slate-900 rotate-90'
              : 'bg-gradient-to-br from-clinic-teal-500 to-clinic-pink-600'
          }`}
        >
          {isOpen ? (
            <X className="w-8 h-8 text-white" />
          ) : (
            <Bot className="w-8 h-8 text-white" />
          )}
        </div>
        {!isOpen && (
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2.5 bg-gradient-to-r from-clinic-teal-600 to-clinic-pink-600 rounded-xl shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200 hidden md:block border border-white/20">
            <p className="text-sm font-bold text-white">
              Besoin d'aide ? / هل تحتاجين مساعدة؟
            </p>
          </div>
        )}
      </button>

      {/* ── Fenêtre de chat ── */}
      {isOpen && (
        <div
          className={`absolute bottom-20 right-0 w-[calc(100vw-2rem)] max-w-[420px] bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border border-slate-100
            ${isClosing ? 'animate-chat-out' : 'animate-chat-in'}`}
          style={{ maxHeight: 'min(88vh, 680px)' }}
          dir={isRtlChat ? 'rtl' : 'ltr'}
        >
          {/* ── Header ── */}
          <div className="p-5 bg-gradient-to-r from-clinic-teal-600 to-clinic-pink-600 text-white flex-shrink-0 shadow-md">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md ring-2 ring-white/40">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-base">{currentUi.title}</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                    <span className="text-xs opacity-80 font-medium">{currentUi.online}</span>
                  </div>
                </div>
              </div>
              {/* Bouton changer de langue */}
              {lang && (
                <button
                  onClick={resetLang}
                  title="Changer de langue / تغيير اللغة"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-xl text-xs font-semibold transition-colors backdrop-blur-sm"
                >
                  <Languages className="w-3.5 h-3.5" />
                  {lang === 'fr' ? 'AR' : 'FR'}
                </button>
              )}
            </div>
            {/* Sous-titre docteur */}
            <div className="mt-2.5 px-3 py-1.5 bg-white/10 rounded-xl inline-flex items-center gap-2 backdrop-blur-sm">
              <span className="text-[11px] opacity-90 font-medium">
                Dr Omar EL OUALI · Gynécologue-Obstétricien · Rabat
              </span>
            </div>
          </div>

          {/* ── Sélecteur de langue (si pas encore choisi) ── */}
          {!lang && (
            <div className="flex flex-col items-center justify-center gap-6 py-10 px-6 bg-gradient-to-b from-clinic-teal-50 to-white flex-1">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-clinic-teal-200/50 ring-2 ring-clinic-teal-100">
                <Languages className="w-8 h-8 text-clinic-teal-600" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-slate-700 mb-1">
                  {currentUi.lang_prompt}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
                <button
                  onClick={() => handleLangSelect('fr')}
                  className="flex items-center gap-3 px-5 py-4 bg-white hover:bg-clinic-teal-50 border-2 border-slate-200 hover:border-clinic-teal-400 rounded-2xl font-bold text-slate-700 hover:text-clinic-teal-700 transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
                >
                  <span className="text-2xl">🇫🇷</span>
                  <span className="text-sm">{currentUi.choose_fr}</span>
                </button>
                <button
                  onClick={() => handleLangSelect('ar')}
                  className="flex items-center gap-3 px-5 py-4 bg-white hover:bg-clinic-pink-50 border-2 border-slate-200 hover:border-clinic-pink-400 rounded-2xl font-bold text-slate-700 hover:text-clinic-pink-700 transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
                >
                  <span className="text-2xl">🇲🇦</span>
                  <span className="text-sm">{currentUi.choose_ar}</span>
                </button>
              </div>
            </div>
          )}

          {/* ── Zone messages ── */}
          {lang && (
            <>
              <div
                className="overflow-y-auto p-4 md:p-5 space-y-3 bg-slate-50"
                style={{ maxHeight: 'clamp(120px, 28vh, 260px)', minHeight: '80px' }}
              >
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      msg.type === 'bot'
                        ? isRtlChat
                          ? 'justify-end'
                          : 'justify-start'
                        : isRtlChat
                          ? 'justify-start'
                          : 'justify-end'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-3 rounded-3xl shadow-md ${
                        msg.type === 'bot'
                          ? `bg-white text-slate-800 border border-slate-200 ${
                              isRtlChat ? 'rounded-tr-none' : 'rounded-tl-none'
                            }`
                          : `bg-gradient-to-br from-clinic-teal-500 to-clinic-pink-600 text-white border-none ${
                              isRtlChat ? 'rounded-tl-none' : 'rounded-tr-none'
                            }`
                      }`}
                    >
                      {renderMessage(msg)}
                      <div
                        className={`text-[10px] mt-1.5 opacity-40 ${
                          isRtlChat ? 'text-right' : 'text-left'
                        }`}
                        dir="ltr"
                      >
                        {msg.time}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Indicateur « en train d’écrire » */}
                {isTyping && (
                  <div
                    className={`flex ${
                      isRtlChat ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`bg-white px-4 py-3 rounded-3xl shadow-md border border-slate-200 ${
                        isRtlChat ? 'rounded-tr-none' : 'rounded-tl-none'
                      }`}
                    >
                      <div className="flex gap-1 items-center">
                        {[0, 0.18, 0.36].map((delay, i) => (
                          <span
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full animate-bounce ${
                              i === 0
                                ? 'bg-clinic-teal-500'
                                : i === 1
                                  ? 'bg-clinic-pink-500'
                                  : 'bg-slate-400'
                            }`}
                            style={{ animationDelay: `${delay}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* ── Grille FAQ ── */}
              <div
                className="flex-shrink-0 bg-white border-t border-slate-200 p-3 md:p-4 overflow-y-auto"
                style={{ height: '185px' }}
              >
                <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2 md:mb-3 px-1">
                  {currentUi.faq_label}
                </p>
                <div className="grid grid-cols-2 gap-1.5 md:gap-2">
                  {faqData[lang].map((faq, idx) => {
                    const Icon = faq.icon;
                    const isPink = idx % 2 === 1;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleQuestionClick(faq)}
                        disabled={isTyping}
                        className="group flex items-center gap-2 px-2.5 py-2 md:px-3 md:py-2.5 bg-slate-50 hover:bg-white active:bg-clinic-teal-50 border border-slate-200 hover:border-clinic-teal-300 rounded-xl text-start transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span
                          className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-xl ${
                            isPink
                              ? 'bg-clinic-pink-100 text-clinic-pink-600 group-hover:bg-clinic-pink-500 group-hover:text-white'
                              : 'bg-clinic-teal-100 text-clinic-teal-600 group-hover:bg-clinic-teal-500 group-hover:text-white'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="text-[10px] md:text-[11px] font-semibold text-slate-700 group-hover:text-clinic-teal-700 leading-tight line-clamp-2 transition-colors">
                          {faq.question}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ── Footer ── */}
              <div className="flex-shrink-0 py-2.5 px-4 bg-white border-t border-slate-200">
                <p className="text-[10px] text-center text-slate-400" dir="ltr">
                  {currentUi.footer}
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default MedicalBot;
