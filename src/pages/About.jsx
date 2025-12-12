import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, Users, Scale, Heart, Award } from 'lucide-react';
import SEO from '../components/SEO';
import aboutHeroBg from '../assets/about_hero_shiva.jpg';

export default function About() {
    const { t } = useLanguage();

    const values = [
        {
            icon: <ShieldCheck size={32} />,
            title: t('about.values.trust.title'),
            desc: t('about.values.trust.desc')
        },
        {
            icon: <Scale size={32} />,
            title: t('about.values.price.title'),
            desc: t('about.values.price.desc')
        },
        {
            icon: <Users size={32} />,
            title: t('about.values.customer.title'),
            desc: t('about.values.customer.desc')
        },
        {
            icon: <Heart size={32} />,
            title: t('about.values.community.title'),
            desc: t('about.values.community.desc')
        }
    ];



    return (
        <div className="bg-white min-h-screen">
            <SEO title={t('about.title')} />

            {/* 1. HERO SECTION - Dark Theme as per mockup */}
            <div className="bg-[#0b1120] text-white py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 tracking-tight">
                        {t('about.title')}
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto">
                        {t('about.subtitle')}
                    </p>
                </div>
            </div>

            {/* 2. OUR VALUES - 4 Column Grid */}
            <div className="py-20 bg-gray-50/50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-heading font-bold text-[#0b1120] uppercase tracking-wide">{t('about.values.title')}</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((item, idx) => (
                            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all text-center group">
                                <div className="w-16 h-16 bg-[#C89B45]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#C89B45] group-hover:bg-[#C89B45] group-hover:text-white transition-colors">
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3 uppercase text-sm tracking-wide">{item.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 3. OUR STORY - Split Layout (Image Left, Text Right) */}
            <div className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-64 md:h-[500px]">
                            <img
                                src={aboutHeroBg}
                                alt="Gold Jewelry"
                                className="w-full h-full object-cover"
                            />
                            {/* Gold overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </div>

                        <div className="space-y-6">
                            <h2 className="text-4xl font-heading font-bold text-[#0b1120] uppercase">{t('about.story.title')}</h2>
                            <div className="w-20 h-1 bg-[#C89B45]"></div>

                            <p className="text-gray-600 leading-relaxed text-lg">
                                {t('about.story.p1')}
                            </p>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {t('about.story.p2')}
                            </p>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {t('about.story.p3')}
                            </p>

                            <div className="pt-4">
                                <div className="p-6 bg-[#C89B45] rounded-xl inline-block text-white text-center shadow-lg shadow-[#C89B45]/30">
                                    <span className="block text-4xl font-bold">15+</span>
                                    <span className="text-sm uppercase tracking-wider opacity-90">{t('about.stats.years')}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. WHY CHOOSE US - Split Layout (List Left, Image Right) */}
            <div className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="order-2 md:order-1 space-y-8">
                            <h2 className="text-4xl font-heading font-bold text-[#0b1120]">{t('about.whyUs.title')}</h2>

                            <div className="space-y-4">
                                {Array.isArray(t('about.whyUs.features')) && t('about.whyUs.features').map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4 group">
                                        <div className="w-8 h-8 rounded-full border-2 border-[#C89B45] text-[#C89B45] flex items-center justify-center flex-shrink-0 group-hover:bg-[#C89B45] group-hover:text-white transition-all">
                                            <ShieldCheck size={16} />
                                        </div>
                                        <span className="text-gray-700 text-lg font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-6">
                                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 inline-flex items-center gap-3">
                                    <div className="text-[#C89B45]"><Award size={24} /></div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase tracking-wide">{t('certified')}</p>
                                        <p className="font-bold text-[#0b1120]">{t('licensed')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="order-1 md:order-2 relative h-64 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                            {/* Mockup showed a polar bear, but sticking to relevant imagery unless strictly requested otherwise. 
                                Placeholder 'bear-like' or 'strong/trust' image or just a nice abstraction. 
                                Using a high-quality abstract or trust image for now. */}
                            <img
                                src={aboutHeroBg}
                                alt="Why Choose Us"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
