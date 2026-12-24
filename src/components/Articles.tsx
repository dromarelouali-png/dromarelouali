import { BookOpen, Calendar, ArrowRight, User, Tag, Search, CheckCircle, X, ShieldCheck, Phone } from 'lucide-react';
import { useState } from 'react';
import { useI18n } from '../i18n';

type CategoryKey = 'pregnancy' | 'womensHealth' | 'surgery' | 'menopause' | 'contraception' | 'fertility' | 'prevention';
type FilterKey = 'all' | CategoryKey;

interface Article {
  title: string;
  categoryKey: CategoryKey;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  detailedContent: string[];
  image: string;
  author: string;
  tags: string[];
  featured: boolean;
  isPortrait?: boolean;
}

export default function Articles() {
  const { t, dir } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<FilterKey>('all');
  const [selectedArticleIndex, setSelectedArticleIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openArticle = (index: number) => {
    setSelectedArticleIndex(index);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeArticle = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'unset';
    setTimeout(() => setSelectedArticleIndex(null), 300);
  };

  const categoryOrder: FilterKey[] = ['all', 'pregnancy', 'womensHealth', 'surgery', 'menopause', 'contraception', 'fertility', 'prevention'];

  const articleMeta: {
    image: string;
    featured: boolean;
    isPortrait?: boolean;
    categoryKey: CategoryKey;
  }[] = [
    {
      image: "https://images.pexels.com/photos/3845492/pexels-photo-3845492.jpeg?auto=compress&cs=tinysrgb&w=800",
      featured: true,
      categoryKey: "pregnancy"
    },
    {
      image: "Cryoconservation.png",
      featured: true,
      categoryKey: "fertility"
    },
    {
      image: "https://images.pexels.com/photos/1556691/pexels-photo-1556691.jpeg?auto=compress&cs=tinysrgb&w=800",
      featured: true,
      categoryKey: "pregnancy"
    },
    {
      image: "Infertilité.png",
      featured: false,
      categoryKey: "fertility"
    },
    {
      image: "nutrition.png",
      featured: false,
      categoryKey: "womensHealth"
    },
    {
      image: "SOPK.png",
      featured: true,
      categoryKey: "womensHealth"
    },
    {
      image: "Prééclampsie.jpeg",
      featured: false,
      categoryKey: "pregnancy",
      isPortrait: true
    },
    {
      image: "Hystéroscopie.jpeg",
      featured: false,
      categoryKey: "surgery",
      isPortrait: true
    },
    {
      image: "Laparoscopie.jpeg",
      featured: false,
      categoryKey: "surgery",
      isPortrait: true
    }
  ];

  const articles: Article[] = t.articles.list.map((article, index) => {
    const meta = articleMeta[index];
    return {
      ...article,
      categoryKey: meta.categoryKey,
      category: t.articles.categories[meta.categoryKey],
      image: meta.image,
      featured: meta.featured,
      isPortrait: meta.isPortrait,
      author: "Dr Omar EL OUALI",
    };
  });

  const selectedArticle = selectedArticleIndex !== null ? articles[selectedArticleIndex] : null;

  const [searchQuery, setSearchQuery] = useState('');
  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.categoryKey === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticle = articles.find(a => a.featured) || articles[0];
  const otherArticles = filteredArticles.filter(a => a !== featuredArticle);

  return (
    <section id="articles" className="py-24 bg-white font-sans selection:bg-clinic-teal-100 italic-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center px-4 py-2 bg-slate-50 border border-slate-100 rounded-full mb-6">
              <BookOpen className="h-4 w-4 text-clinic-teal-600 mr-2" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">{t.articles.badge}</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none mb-6">
              {t.articles.titleLead} <span className="text-transparent bg-clip-text bg-gradient-to-r from-clinic-teal-600 to-clinic-pink-600">{t.articles.titleHighlight}</span>
            </h2>
            <p className="text-xl text-slate-500 font-medium italic border-l-4 border-clinic-teal-100 pl-6">
              {t.articles.intro}
            </p>
          </div>

          <div className="flex flex-col gap-4 min-w-[300px]">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-clinic-teal-500 transition-colors" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.articles.searchPlaceholder}
                className="w-full pl-12 pr-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-clinic-teal-500/20 text-slate-900 font-bold placeholder:text-slate-400 transition-all shadow-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categoryOrder.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${selectedCategory === cat ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                >
                  {t.articles.categories[cat]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Hero Article */}
        {selectedCategory === 'all' && !searchQuery && (
          <div className="mb-20">
            <div
              onClick={() => openArticle(articles.indexOf(featuredArticle))}
              className="group relative bg-slate-900 rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl transition-all duration-700 hover:-translate-y-2"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative h-[400px] lg:h-[600px] overflow-hidden">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/40 to-transparent"></div>
                </div>
                <div className="p-10 lg:p-20 flex flex-col justify-center bg-slate-900 text-white relative">
                  <div className="absolute top-10 right-10">
                    <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10">
                      {t.articles.featuredBadge}
                    </span>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 text-clinic-teal-400 font-black text-xs uppercase tracking-[0.2em]">
                      <Tag className="h-4 w-4" />
                      {featuredArticle.category}
                    </div>
                    <h3 className="text-3xl md:text-5xl font-black tracking-tight leading-tight group-hover:text-clinic-teal-400 transition-colors">
                      {featuredArticle.title}
                    </h3>
                    <p className="text-lg md:text-xl text-slate-400 font-medium italic leading-relaxed line-clamp-3">
                      {featuredArticle.excerpt}
                    </p>
                    <div className="flex items-center gap-8 pt-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-clinic-teal-500 flex items-center justify-center font-black text-xs">O</div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{t.articles.authorLabel}</p>
                          <p className="text-xs font-bold">{featuredArticle.author}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-slate-500 group-hover:text-white transition-colors">
                        <span className="text-xs font-bold underline underline-offset-8 decoration-clinic-teal-500/50">{t.articles.discover}</span>
                        <ArrowRight className="h-4 w-4 transform group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Article Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {otherArticles.map((article) => (
            <div
              key={article.title}
              onClick={() => openArticle(articles.indexOf(article))}
              className="group cursor-pointer flex flex-col h-full bg-white rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 border border-slate-50"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden bg-gradient-to-br from-[#072d44] via-[#0b4d6e] to-[#043347]">
                {article.isPortrait ? (
                  <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                    {/* Surgical Operating Room Cyan & Blue Ambient Glows */}
                    <div className="absolute top-0 right-0 w-60 h-60 bg-cyan-400/30 rounded-full blur-3xl z-10 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-60 h-60 bg-teal-400/25 rounded-full blur-3xl z-10 pointer-events-none"></div>

                    {/* Saturated Blurred Background Photo - True Surgical Room Blues */}
                    <img
                      src={article.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-2xl scale-125 opacity-70 saturate-150 brightness-105 group-hover:scale-135 transition-all duration-700"
                    />

                    {/* Vibrant Surgical Cyan Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#072d44]/80 via-transparent to-cyan-900/30 z-10 pointer-events-none"></div>

                    {/* Sharp Portrait Photo of Dr Omar - Full Details Visible */}
                    <img
                      src={article.image}
                      alt={article.title}
                      className="relative z-20 h-full w-auto max-w-full object-contain p-2 rounded-2xl drop-shadow-[0_12px_28px_rgba(4,45,68,0.7)] group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Editorial Badge in Surgical Blue */}
                    <div className={`absolute bottom-3 ${dir === 'rtl' ? 'right-3' : 'left-3'} z-30 px-3 py-1 bg-[#072d44]/90 backdrop-blur-md rounded-xl border border-cyan-400/30 text-[9px] font-black text-cyan-200 uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-cyan-950/50`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                      {dir === 'rtl' ? 'الدكتور عمر الوالي' : 'Dr Omar EL OUALI'}
                    </div>
                  </div>
                ) : (
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                  />
                )}
              </div>
              <div className="p-8 flex flex-col flex-grow bg-white">
                <div className="flex items-center gap-4 text-slate-400 text-[10px] font-black uppercase tracking-widest mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3 w-3" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Tag className="h-3 w-3" />
                    {article.category}
                  </div>
                </div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight leading-snug group-hover:text-clinic-teal-600 transition-colors mb-4 italic-none">
                  {article.title}
                </h3>
                <p className="text-slate-500 font-medium italic leading-relaxed text-sm line-clamp-3 mb-8 flex-grow">
                  {article.excerpt}
                </p>
                <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="h-3 w-3 text-slate-300" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{article.author}</span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-clinic-teal-500 transform group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredArticles.length === 0 && (
          <div className="py-20 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
            <Search className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-2xl font-black text-slate-900 mb-2">{t.articles.emptyTitle}</h3>
            <p className="text-slate-500 font-medium">{t.articles.emptyText}</p>
          </div>
        )}

      </div>

      {/* Modal Article Detailed - Modern Editorial Style */}
      {isModalOpen && selectedArticle && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8">
          <div className="absolute inset-0 bg-slate-900/92 backdrop-blur-md" onClick={closeArticle}></div>

          <div className="relative w-full max-w-6xl max-h-[90vh] bg-white rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.3)] flex flex-col">
            <button
              onClick={closeArticle}
              className="absolute top-6 right-6 z-50 bg-slate-900/80 backdrop-blur-md text-white p-3 rounded-full hover:scale-110 transition-all shadow-xl group border border-white/20"
            >
              <X className="h-5 w-5 group-hover:rotate-90 transition-transform" />
            </button>

            <div className="overflow-y-auto font-sans">
              <div className="relative font-sans">
                {/* Image Section - Full Visibility */}
                <div className="relative bg-gradient-to-br from-[#072d44] via-[#0b4d6e] to-[#043347] overflow-hidden flex items-center justify-center border-b border-slate-100 min-h-[300px]">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-400/25 rounded-full blur-3xl pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-400/20 rounded-full blur-3xl pointer-events-none"></div>
                  {selectedArticle.isPortrait && (
                    <img
                      src={selectedArticle.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-3xl scale-125 opacity-70 saturate-150 brightness-105"
                    />
                  )}
                  <img
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    className="relative z-10 w-full max-h-[60vh] object-contain mx-auto p-4 drop-shadow-[0_15px_35px_rgba(4,45,68,0.7)]"
                  />
                </div>

                {/* Header Section - Moved Below Image */}
                <div className="px-6 md:px-12 pt-12 pb-4">
                  <div className="inline-flex items-center px-4 py-2 bg-clinic-teal-500 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full mb-6 shadow-lg">
                    {selectedArticle.category}
                  </div>
                  <h2 className="text-2xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight max-w-4xl">
                    {selectedArticle.title}
                  </h2>
                </div>
              </div>

              <div className="px-6 md:px-12 pb-12 md:pb-20 lg:pb-24">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
                  {/* Meta Column */}
                  <div className="lg:w-1/3 space-y-12">
                    <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">{t.articles.modal.informations}</p>
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100">
                            <User className="h-5 w-5 text-clinic-teal-600" />
                          </div>
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t.articles.modal.expert}</p>
                            <p className="text-sm font-black">{selectedArticle.author}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100">
                            <Calendar className="h-5 w-5 text-clinic-teal-600" />
                          </div>
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t.articles.modal.date}</p>
                            <p className="text-sm font-black">{selectedArticle.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100">
                            <Tag className="h-5 w-5 text-clinic-teal-600" />
                          </div>
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t.articles.modal.category}</p>
                            <p className="text-sm font-black">{selectedArticle.category}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t.articles.modal.keywords}</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedArticle.tags.map(tag => (
                          <span key={tag} className="px-4 py-2 bg-slate-50 text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest">#{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="lg:w-2/3 pb-24">
                    <p className={`text-xl md:text-2xl font-medium italic text-slate-500 leading-relaxed mb-16 ${dir === 'rtl' ? 'border-r-4 md:border-r-8 pr-8 md:pr-10 border-l-0 pl-0' : 'border-l-4 md:border-l-8 pl-8 md:pl-10'} border-clinic-teal-100 py-2`}>
                      {selectedArticle.excerpt}
                    </p>

                    <div className="space-y-12">
                      {selectedArticle.detailedContent.map((point, idx) => {
                        const colonIndex = point.indexOf(':');
                        const heading = colonIndex === -1 ? point : point.slice(0, colonIndex);
                        const body = colonIndex === -1 ? '' : point.slice(colonIndex + 1);
                        return (
                          <div key={idx} className="group relative">
                            <div className="absolute -left-10 top-0 text-6xl font-black text-slate-50 opacity-0 group-hover:opacity-100 transition-opacity duration-700">0{idx + 1}</div>
                            <h4 className="text-lg md:text-xl font-black text-slate-900 mb-4 flex items-center gap-4">
                              <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-clinic-teal-500 shrink-0" />
                              {heading}
                            </h4>
                            <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium pl-9 md:pl-10">
                              {body}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-20 p-8 md:p-12 bg-slate-900 text-white rounded-[2.5rem] relative overflow-hidden shadow-2xl">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-clinic-teal-500/10 rounded-full blur-[80px]"></div>
                      <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                        <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-[1.5rem] flex items-center justify-center border border-white/20 shrink-0">
                          <ShieldCheck className="h-10 w-10 text-clinic-teal-400" />
                        </div>
                        <div>
                          <h4 className="text-xl md:text-2xl font-black mb-4 tracking-tight">{t.articles.modal.personalizedTitle}</h4>
                          <p className="text-sm md:text-base text-slate-400 font-medium italic leading-relaxed">
                            {t.articles.modal.personalizedText}
                          </p>
                          <div className="mt-8">
                            <a
                              href="tel:0537707274"
                              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-clinic-teal-500 text-white font-black rounded-xl hover:bg-clinic-teal-400 transition-all shadow-lg group"
                            >
                              <Phone className="mr-3 h-5 w-5 animate-pulse" />
                              <span dir="ltr" className="text-sm sm:text-base tabular-nums">05 37 70 72 74</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
