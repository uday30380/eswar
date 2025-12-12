import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/Button';
import { Phone, MessageCircle, CheckCircle, Shield, Award, Scale } from 'lucide-react';
import SEO from '../components/SEO';
import goldCoinsImg from '../assets/gold_coins.jpg';
import silverCoinsImg from '../assets/silver_coins.jpg';

export default function Buy() {
    const { t } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const features = [
        { icon: <Shield className="w-6 h-6 text-[#C89B45]" />, title: t('buy.features.certified.title'), desc: t('buy.features.certified.desc') },
        { icon: <Award className="w-6 h-6 text-[#C89B45]" />, title: t('buy.features.purity.title'), desc: t('buy.features.purity.desc') },
        { icon: <CheckCircle className="w-6 h-6 text-[#C89B45]" />, title: t('buy.features.assurance.title'), desc: t('buy.features.assurance.desc') },
    ];

    return (
        <div className="pt-24 pb-12 min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-50 via-gray-50 to-white">
            <SEO title={t('buy.seo.title')} description={t('buy.seo.desc')} />

            {/* Hero Section */}
            <div className="container mx-auto px-4 md:px-10 mb-16 relative">
                {/* Decorative background element */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-amber-200/20 blur-[100px] -z-10 rounded-full pointer-events-none"></div>

                <div className="text-center max-w-4xl mx-auto space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100/50 border border-amber-200 text-amber-800 text-sm font-medium mb-4 animate-fade-in-up">
                        <Award size={16} /> Premium Certified Metals
                    </div>
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-gray-900 tracking-tight leading-tight">
                        {t('buy.hero.title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-yellow-500">{t('buy.hero.titleHighlight')}</span>
                    </h1>
                    <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                        {t('buy.hero.subtitle')}
                    </p>
                </div>
            </div>

            {/* Products Grid */}
            <div className="container mx-auto px-4 md:px-10 mb-24">
                <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

                    {/* Gold Product */}
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden group hover:shadow-2xl hover:shadow-amber-500/10 hover:border-amber-200/50 transition-all duration-300 transform hover:-translate-y-1">
                        <div className="relative h-80 overflow-hidden bg-gray-100">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-90"></div>
                            <img src={goldCoinsImg} alt="Gold Coins" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute bottom-6 left-6 z-20 text-white">
                                <div className="inline-block px-3 py-1 bg-amber-500 rounded-lg text-xs font-bold mb-3 shadow-lg uppercase tracking-wider">Most Popular</div>
                                <h3 className="text-3xl font-heading font-bold mb-1">{t('buy.gold.title')}</h3>
                                <p className="text-amber-200 font-medium flex items-center gap-2">
                                    <CheckCircle size={16} /> {t('buy.gold.purity')}
                                </p>
                            </div>
                        </div>
                        <div className="p-8">
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-gray-700 p-3 rounded-xl bg-gray-50 group-hover:bg-amber-50/30 transition-colors">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                                        <Award size={16} />
                                    </div>
                                    <span className="font-medium">{t('buy.gold.feature1')}</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-700 p-3 rounded-xl bg-gray-50 group-hover:bg-amber-50/30 transition-colors">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                                        <Scale size={16} />
                                    </div>
                                    <span className="font-medium">{t('buy.gold.feature2')}</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-700 p-3 rounded-xl bg-gray-50 group-hover:bg-amber-50/30 transition-colors">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                                        <Shield size={16} />
                                    </div>
                                    <span className="font-medium">{t('buy.gold.feature3')}</span>
                                </li>
                            </ul>
                            <div className="flex gap-4">
                                <a href="tel:+919866375275" className="flex-1">
                                    <Button className="w-full h-12 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-white shadow-lg shadow-amber-500/20 border-0">
                                        <Phone size={20} /> <span className="font-bold">{t('buy.callToOrder')}</span>
                                    </Button>
                                </a>
                                <a href="https://wa.me/919866375275" className="flex-1">
                                    <Button variant="outline" className="w-full h-12 flex items-center justify-center gap-2 border-2 border-amber-600 text-amber-700 hover:bg-amber-50 font-bold">
                                        <MessageCircle size={20} /> WhatsApp
                                    </Button>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Silver Product */}
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden group hover:shadow-2xl hover:shadow-gray-400/10 hover:border-gray-200 transition-all duration-300 transform hover:-translate-y-1">
                        <div className="relative h-80 overflow-hidden bg-gray-100">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-90"></div>
                            <img src={silverCoinsImg} alt="Silver Coins" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[0.2] group-hover:grayscale-0" />
                            <div className="absolute bottom-6 left-6 z-20 text-white">
                                <div className="inline-block px-3 py-1 bg-gray-200/20 backdrop-blur-md border border-white/20 rounded-lg text-xs font-bold mb-3 text-white uppercase tracking-wider">Best Value</div>
                                <h3 className="text-3xl font-heading font-bold mb-1">{t('buy.silver.title')}</h3>
                                <p className="text-gray-300 font-medium flex items-center gap-2">
                                    <CheckCircle size={16} /> {t('buy.silver.purity')}
                                </p>
                            </div>
                        </div>
                        <div className="p-8">
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-gray-700 p-3 rounded-xl bg-gray-50 group-hover:bg-gray-100/50 transition-colors">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
                                        <Award size={16} />
                                    </div>
                                    <span className="font-medium">{t('buy.silver.feature1')}</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-700 p-3 rounded-xl bg-gray-50 group-hover:bg-gray-100/50 transition-colors">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
                                        <Award size={16} />
                                    </div>
                                    <span className="font-medium">{t('buy.silver.feature2')}</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-700 p-3 rounded-xl bg-gray-50 group-hover:bg-gray-100/50 transition-colors">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
                                        <Award size={16} />
                                    </div>
                                    <span className="font-medium">{t('buy.silver.feature3')}</span>
                                </li>
                            </ul>
                            <div className="flex gap-4">
                                <a href="tel:+919866375275" className="flex-1">
                                    <Button className="w-full h-12 flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-900 text-white shadow-lg border-0">
                                        <Phone size={20} /> <span className="font-bold">{t('buy.callToOrder')}</span>
                                    </Button>
                                </a>
                                <a href="https://wa.me/919866375275" className="flex-1">
                                    <Button variant="outline" className="w-full h-12 flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-bold">
                                        <MessageCircle size={20} /> WhatsApp
                                    </Button>
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Features Section */}
            <div className="container mx-auto px-4 md:px-10">
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {features.map((feature, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center hover:shadow-xl hover:shadow-amber-500/5 hover:-translate-y-1 transition-all duration-300 group">
                            <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h4 className="text-xl font-heading font-bold text-gray-900 mb-3">{feature.title}</h4>
                            <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}
