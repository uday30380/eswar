import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import QuickQuoteForm from '../components/QuickQuoteForm';
import { Button } from '../components/ui/Button';
import { ShieldCheck, Zap, Scale, Award, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import heroBg from '../assets/home_hero_bg.jpg';
import heroGoldBars from '../assets/hero_gold_bars.png';
import goldCoinsImg from '../assets/premium_gold_collection.png';
import silverCoinsImg from '../assets/premium_silver_collection.png';

export default function Home() {
    const { t } = useLanguage();



    const steps = [
        { id: 'step1', icon: <div className="bg-blue-100 p-4 rounded-full text-blue-600 shadow-sm"><Award size={28} /></div> },
        { id: 'step2', icon: <div className="bg-green-100 p-4 rounded-full text-green-600 shadow-sm"><Scale size={28} /></div> },
        { id: 'step3', icon: <div className="bg-yellow-100 p-4 rounded-full text-yellow-600 shadow-sm"><Zap size={28} /></div> },
    ];

    return (
        <div className="overflow-x-hidden">
            <SEO title={t('home.hero.title').split('—')[0]} description={t('hero.subtitle')} />

            {/* Hero Section */}
            <section className="relative text-white pt-24 pb-12 md:pb-20 overflow-hidden min-h-[85vh] flex items-center">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={heroBg}
                        alt="Background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/80"></div>
                </div>

                {/* Background "ESWAR" Watermark */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
                    <h1 className="text-[15vw] font-black text-white/[0.02] tracking-widest leading-none font-heading whitespace-nowrap">
                        ESWAR
                    </h1>
                </div>

                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-[#C89B45] opacity-10 blur-[100px] md:blur-[150px] rounded-full pointer-events-none"></div>

                <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left: Text Content */}
                    <div className="space-y-6 md:space-y-8 animate-fade-in text-center lg:text-left pt-6 lg:pt-10">
                        <div className="space-y-3 md:space-y-4">
                            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-7xl leading-tight tracking-tight">
                                {t('hero.titleLine1')} <br />
                                <span className="text-white">{t('hero.titleLine2')}</span>
                            </h1>
                            <h2 className="text-[#C89B45] text-xl sm:text-2xl lg:text-3xl font-bold tracking-wide">
                                {t('hero.subtitle')}
                            </h2>
                            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 px-4 lg:px-0">
                                {t('hero.description')}
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 px-4 lg:px-0">
                            <Link to="/sell" className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto bg-[#C89B45] hover:bg-[#B2873E] text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg shadow-[#C89B45]/20 transition-all transform hover:-translate-y-1">
                                    {t('hero.ctaSell')} <ArrowRight className="inline ml-2" size={20} />
                                </button>
                            </Link>
                            <Link to="/buy" className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto bg-[#111827] hover:bg-black text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-1 border border-gray-800">
                                    {t('hero.ctaBuy')}
                                </button>
                            </Link>

                            <Link to="/contact" className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto border border-white/20 hover:border-[#C89B45] text-white hover:text-[#C89B45] font-bold text-lg px-8 py-4 rounded-xl transition-all bg-white/5 hover:bg-white/10">
                                    {t('hero.ctaBook')}
                                </button>
                            </Link>
                        </div>

                        {/* Feature Icons Row */}
                        <div className="grid grid-cols-2 gap-4 pt-8 md:pt-10 border-t border-white/10 mt-6 md:mt-8 px-2 lg:px-0">
                            <div className="flex items-center gap-3 text-left">
                                <div className="p-2 bg-[#C89B45]/10 rounded-xl text-[#C89B45] border border-[#C89B45]/20 flex-shrink-0"><ShieldCheck size={18} /></div>
                                <div className="text-xs sm:text-sm font-bold leading-tight text-gray-300">{t('trust.licensed')}</div>
                            </div>
                            <div className="flex items-center gap-3 text-left">
                                <div className="p-2 bg-[#C89B45]/10 rounded-xl text-[#C89B45] border border-[#C89B45]/20 flex-shrink-0"><Zap size={18} /></div>
                                <div className="text-xs sm:text-sm font-bold leading-tight text-gray-300">{t('trust.instant')}</div>
                            </div>
                            <div className="flex items-center gap-3 text-left">
                                <div className="p-2 bg-[#C89B45]/10 rounded-xl text-[#C89B45] border border-[#C89B45]/20 flex-shrink-0"><Award size={18} /></div>
                                <div className="text-xs sm:text-sm font-bold leading-tight text-gray-300">{t('trust.certified')}</div>
                            </div>
                            <div className="flex items-center gap-3 text-left">
                                <div className="p-2 bg-[#C89B45]/10 rounded-xl text-[#C89B45] border border-[#C89B45]/20 flex-shrink-0"><Scale size={18} /></div>
                                <div className="text-xs sm:text-sm font-bold leading-tight text-gray-300">{t('trust.secure')}</div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Mockup Image/Composition */}
                    <div className="relative animate-fade-in delay-200 lg:pl-10 pb-8 lg:pb-0 px-4 lg:px-0">
                        {/* Frame Border Effect */}
                        <div className="relative z-10">
                            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-[#C89B45]/50 to-transparent blur-sm"></div>
                            <div className="relative rounded-[2rem] border-[6px] md:border-[8px] border-[#5a5a5a] overflow-hidden shadow-2xl bg-gray-900/50 backdrop-blur-sm">
                                <div className="aspect-[4/3] relative">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                                    {/* Using a high quality gold bars image */}
                                    <img
                                        src={heroGoldBars}
                                        alt="Gold Bars"
                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                    />

                                    {/* Floating Badge 1 - Left */}
                                    <div className="absolute top-1/2 -translate-y-1/2 -left-2 md:-left-6 bg-[#C89B45] text-white p-3 md:p-5 rounded-xl md:rounded-2xl shadow-xl z-20 animate-float backdrop-blur-md bg-opacity-90 border border-white/20 scale-75 md:scale-100 origin-left">
                                        <div className="text-xl md:text-4xl font-extrabold font-heading">100%</div>
                                        <div className="text-[10px] md:text-xs uppercase tracking-widest font-bold opacity-90 mt-1 whitespace-nowrap">{t('home.hero.badge.authentic')}</div>
                                    </div>

                                    {/* Floating Badge 2 - Right */}
                                    <div className="absolute -bottom-3 -right-2 md:-bottom-6 md:-right-6 bg-white text-[#0F1218] p-3 md:p-6 rounded-xl md:rounded-2xl shadow-xl z-20 animate-float-delayed border-2 md:border-4 border-[#0F1218] scale-75 md:scale-100 origin-bottom-right">
                                        <div className="text-lg md:text-3xl font-extrabold font-heading leading-none">{t('home.hero.badge.instant')}</div>
                                        <div className="text-[10px] md:text-sm font-bold opacity-90 mt-1 uppercase tracking-wide whitespace-nowrap">{t('home.hero.badge.payment')}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHAT WE BUY (Services) */}
            <section className="py-24 bg-white">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#0F1218] mb-4">{t('services.title')}</h2>
                        <p className="text-gray-500 text-lg">{t('services.subtitle') || "We purchase all types of gold and silver items at competitive rates"}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Gold Card */}
                        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden group">
                            <div className="h-64 overflow-hidden relative">
                                <img src={goldCoinsImg} alt="Gold" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm p-2 rounded-lg text-white">
                                    <div className="flex gap-2">
                                        <Award size={20} className="text-[#C89B45]" />
                                    </div>
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-heading font-bold text-[#0F1218] mb-3">{t('services.coinsDetails.gold.name')}</h3>
                                <p className="text-gray-600 mb-6 leading-relaxed">
                                    {t('services.coinsDetails.gold.desc')}
                                </p>
                                <div className="grid grid-cols-2 gap-y-2 text-sm font-bold text-gray-700">
                                    {Array.isArray(t('services.coinsDetails.gold.features')) && t('services.coinsDetails.gold.features').map((feature, idx) => (
                                        <span key={idx} className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#C89B45]"></div> {feature}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Silver Card */}
                        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden group">
                            <div className="h-64 overflow-hidden relative">
                                <img src={silverCoinsImg} alt="Silver" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm p-2 rounded-lg text-white">
                                    <div className="flex gap-2">
                                        <Scale size={20} className="text-[#C89B45]" />
                                    </div>
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-heading font-bold text-[#0F1218] mb-3">{t('services.coinsDetails.silver.name')}</h3>
                                <p className="text-gray-600 mb-6 leading-relaxed">
                                    {t('services.coinsDetails.silver.desc')}
                                </p>
                                <div className="grid grid-cols-2 gap-y-2 text-sm font-bold text-gray-700">
                                    {Array.isArray(t('services.coinsDetails.silver.features')) && t('services.coinsDetails.silver.features').map((feature, idx) => (
                                        <span key={idx} className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#C89B45]"></div> {feature}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="py-24 bg-[#0F1218] text-white relative">
                <div className="container relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">{t('howItWorks.title')}</h2>
                        <p className="text-gray-400 text-lg">{t('howItWorks.subtitle') || "Simple, transparent, and fast process"}</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {steps.map((step, idx) => (
                            <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-2xl relative group hover:bg-white/10 transition-colors">
                                <div className="absolute top-8 right-8 text-6xl font-black text-white/5 select-none transition-all group-hover:text-white/10">0{idx + 1}</div>
                                <div className="w-12 h-12 bg-[#C89B45] rounded-lg flex items-center justify-center text-white mb-6">
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold font-heading mb-4 uppercase tracking-wide">{t(`howItWorks.step${idx + 1}`)}</h3>
                                <p className="text-gray-400 leading-relaxed text-sm">{t(`howItWorks.desc${idx + 1}`)}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/how-it-works">
                            <button className="bg-gradient-to-r from-[#C29D59] to-[#D4AF37] text-white font-bold px-8 py-3 rounded-full hover:shadow-lg hover:shadow-orange-500/20 transition-all">
                                {t('howItWorks.learnMore') || "Learn More"} <ArrowRight className="inline ml-1" size={16} />
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* QUOTE FORM SECTION */}
            <section className="py-24 bg-white">
                <div className="container">
                    <div className="grid lg:grid-cols-5 gap-16 items-start">
                        {/* Left: Content */}
                        <div className="lg:col-span-2 space-y-10">
                            <div>
                                <h2 className="text-4xl font-heading font-bold text-[#0F1218] mb-4">{t('home.quoteTitle') || "GET YOUR FREE QUOTE"}</h2>
                                <p className="text-gray-600">{t('home.quoteSubtitle') || "Fill in the details below and we'll get back to you with the best offer for your gold or silver items."}</p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#fdf8ef] text-[#C89B45] font-bold flex items-center justify-center flex-shrink-0">1</div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 uppercase text-sm mb-1">{t('home.step1Title') || "Submit Your Details"}</h4>
                                        <p className="text-xs text-gray-500">{t('home.step1Desc') || "Tell us what you want to sell"}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#fdf8ef] text-[#C89B45] font-bold flex items-center justify-center flex-shrink-0">2</div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 uppercase text-sm mb-1">{t('home.step2Title') || "We Contact You"}</h4>
                                        <p className="text-xs text-gray-500">{t('home.step2Desc') || "Within 30 minutes during business hours"}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#fdf8ef] text-[#C89B45] font-bold flex items-center justify-center flex-shrink-0">3</div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 uppercase text-sm mb-1">{t('home.step3Title') || "Get Paid Instantly"}</h4>
                                        <p className="text-xs text-gray-500">{t('home.step3Desc') || "Cash or bank transfer - your choice"}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-[#f9fafb] p-6 rounded-xl border border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-2 text-sm">{t('contact.hours')}:</h4>
                                <p className="text-xs text-gray-600">{t('contact.open')}</p>
                                <p className="text-xs text-gray-600">{t('contact.hoursSun')}</p>
                            </div>
                        </div>

                        {/* Right: Clean Form */}
                        <div className="lg:col-span-3">
                            <div className="bg-white p-1 rounded-2xl shadow-xl border border-gray-100">
                                <div className="p-8">
                                    <QuickQuoteForm variant="light" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
