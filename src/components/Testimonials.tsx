import { useState, useEffect, useCallback } from 'react';
import { Star, Quote, ExternalLink, RefreshCw, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '../i18n';

interface Testimonial {
  name: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
  link?: string;
}


export default function Testimonials() {
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Avis vérifiés (Cabinet Dr Omar EL OUALI - Rabat)
  const reviewMeta = [
    {
      name: "Khadija Bratti",
      rating: 5,
      link: "https://maps.app.goo.gl/g1WYtHWeqjCUP2HA7"
    },
    {
      name: "HAFSA HOUMAD",
      rating: 5,
      link: "https://www.google.com/maps/contrib/117228541524489124513/place/ChIJEdRKjixtpw0RzbTJg2k9nWg/@34.0234962,-7.010249,48410m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s117228541524489124513!3m1!1e1?hl=fr&entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Rabab Majid",
      rating: 5,
      link: "https://www.google.com/maps/contrib/101925838740500991123/place/ChIJEdRKjixtpw0RzbTJg2k9nWg/@34.0234962,-17.3923291,3098230m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s101925838740500991123!3m1!1e1?hl=fr&entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Fatime Ndiaye",
      rating: 5,
      link: "https://www.google.com/maps/contrib/101994363865442439513/place/ChIJEdRKjixtpw0RzbTJg2k9nWg/@34.0234962,-6.848029,756m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s101994363865442439513!3m1!1e1?hl=fr&entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Sara Jilachi",
      rating: 5,
      link: "https://www.google.com/maps/contrib/115211047684860362001/place/ChIJEdRKjixtpw0RzbTJg2k9nWg/@34.4584987,-6.4158747,186094m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s115211047684860362001!3m1!1e1?hl=fr&entry=ttu&g_ep=EgoyMDI2MDMxMS4wIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Najlae Taimia",
      rating: 5,
      link: "https://www.google.com/maps/contrib/104514633778992494770/place/ChIJEdRKjixtpw0RzbTJg2k9nWg/@33.9774112,-6.8705896,12109m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s104514633778992494770!3m1!1e1?hl=fr&entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
    },
  ];

  const testimonials: Testimonial[] = reviewMeta.map((review, index) => ({
    ...review,
    text: t.testimonials.reviews[index].text,
    date: t.testimonials.reviews[index].date,
    verified: true,
  }));

  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevTestimonial = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    const syncTimer = setTimeout(() => {
      setSyncing(true);
      setTimeout(() => setSyncing(false), 2000);
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearTimeout(syncTimer);
    };
  }, []);

  useEffect(() => {
    if (isPaused || loading) return;

    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, loading, nextTestimonial]);

  return (
    <section id="temoignages" className="py-12 bg-slate-50 overflow-hidden relative font-sans">
      {/* Organic Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] -left-[10%] w-[50%] h-[50%] bg-gradient-to-br from-clinic-teal-50/40 to-transparent rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-gradient-to-tl from-clinic-pink-50/40 to-transparent rounded-full blur-[140px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-white rounded-full shadow-sm border border-slate-100 mb-8 transform hover:scale-105 transition-transform cursor-default">
            {syncing ? (
              <RefreshCw className="h-4 w-4 animate-spin text-clinic-teal-500" />
            ) : (
              <div className="w-2 h-2 bg-clinic-teal-500 rounded-full animate-pulse"></div>
            )}
            <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em]">{t.testimonials.badge}</span>
          </div>

          <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight leading-none mb-8">
            {t.testimonials.titleLead}{" "}
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-clinic-teal-600 to-clinic-pink-600 italic pr-3 pb-1">
              {t.testimonials.titleHighlight}
            </span>
          </h2>

          <div className="text-center space-y-3">
            <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium italic">
              {t.testimonials.intro}
            </p>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium italic">
              {t.testimonials.hint}
            </p>

          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 min-h-[400px]">
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-clinic-teal-400 rounded-full border-t-transparent animate-spin"></div>
            </div>
          </div>
        ) : (
          <div
            className="relative max-w-4xl mx-auto"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Simple Navigation Buttons */}
            <div className="absolute -left-4 md:-left-16 top-1/2 -translate-y-1/2 z-20">
              <button
                onClick={prevTestimonial}
                className="p-3 rounded-full bg-white shadow-lg border border-slate-100 text-slate-600 hover:text-clinic-teal-600 hover:scale-110 transition-all"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            </div>

            <div className="absolute -right-4 md:-right-16 top-1/2 -translate-y-1/2 z-20">
              <button
                onClick={nextTestimonial}
                className="p-3 rounded-full bg-white shadow-lg border border-slate-100 text-slate-600 hover:text-clinic-teal-600 hover:scale-110 transition-all"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            <div className="overflow-hidden min-h-[400px] flex items-center">
              {testimonials.map((testimonial, index) => {
                if (index !== currentIndex) return null;

                const isEven = index % 2 === 0;
                const className = `
                  group relative bg-white/70 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 border border-white 
                  shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.1)] 
                  transition-all duration-700 flex flex-col w-full animate-in fade-in slide-in-from-right-8 duration-500
                `;

                return (
                  <div key={index} className="w-full">
                    {testimonial.link ? (
                      <a
                        href={testimonial.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={className}
                      >
                        <CardContent testimonial={testimonial} isEven={isEven} />
                      </a>
                    ) : (
                      <div className={className}>
                        <CardContent testimonial={testimonial} isEven={isEven} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2.5 transition-all duration-300 rounded-full ${index === currentIndex ? 'w-8 bg-clinic-teal-500' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                    }`}
                />
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <a
            href="https://www.google.com/maps/place/Cabinet+de+Gyn%C3%A9cologie-Obst%C3%A9trique+Dr+EL+OUALI+Omar+%7C+%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9+%D8%B7%D8%A8+%D8%A7%D9%84%D9%86%D8%B3%D8%A7%D8%A1+%D9%88%D8%A7%D9%84%D8%AA%D9%88%D9%84%D9%8A%D8%AF+%D8%AF.+%D8%A7%D9%84%D9%88%D8%A7%D9%84%D9%8A+%D8%B9%D9%85%D8%B1%E2%80%AD/@34.0235006,-6.8480344,1132m/data=!3m1!1e3!4m14!1m5!8m4!1e1!2s101994363865442439513!3m1!1e1!3m7!1s0xda76d2c8e4ad411:0x689d3d6983c9b4cd!8m2!3d34.0234962!4d-6.8454541!9m1!1b1!16s%2Fg%2F11vdqmv01t?hl=fr&entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl hover:bg-clinic-teal-600 transition-all shadow-xl overflow-hidden"
          >
            <div className="relative z-10 flex items-center gap-3 text-center">
              <ExternalLink className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-white/70">
                  {t.testimonials.patients}
                </p>
                <p className="text-sm font-semibold">
                  {t.testimonials.cta}
                </p>
              </div>
            </div>

            <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-[100%] transition-all duration-1000"></div>
          </a>
        </div>
      </div>
    </section>
  );
}

function CardContent({ testimonial, isEven }: { testimonial: Testimonial; isEven: boolean }) {
  const { t } = useI18n();
  return (
    <div className="relative flex flex-col h-full">
      <Quote className={`absolute -top-6 -right-4 h-20 w-20 opacity-[0.03] transform ${isEven ? 'rotate-12' : '-rotate-12'}`} />

      <div className="flex items-center gap-1.5 mb-8">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="h-4 w-4 text-amber-400 fill-current drop-shadow-sm" />
        ))}
        <div className="ml-auto flex items-center gap-1.5 px-3 py-1 bg-white/50 rounded-full border border-slate-100/50">
          <CheckCircle2 className="h-3 w-3 text-clinic-teal-500" />
          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{t.testimonials.googleVerified}</span>
        </div>
      </div>

      <p className="text-slate-600 font-medium italic leading-relaxed text-[1.05rem] mb-10 relative z-10 flex-grow">
        "{testimonial.text}"
      </p>


    </div>
  );
}