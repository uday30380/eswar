import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Crown, Star, Shield, Gift, ArrowRight } from 'lucide-react';

const Loyalty = () => {
    const { t } = useLanguage();

    const tiers = [
        {
            name: t('loyalty.tiers.bronze.name'),
            points: t('loyalty.tiers.bronze.points'),
            color: 'from-orange-700/50 to-orange-900/50',
            border: 'border-orange-700/30',
            icon: <Shield className="w-8 h-8 text-orange-400" />,
            benefits: t('loyalty.tiers.bronze.benefits')
        },
        {
            name: t('loyalty.tiers.silver.name'),
            points: t('loyalty.tiers.silver.points'),
            color: 'from-gray-400/20 to-gray-600/20',
            border: 'border-gray-400/30',
            icon: <Star className="w-8 h-8 text-gray-300" />,
            benefits: t('loyalty.tiers.silver.benefits')
        },
        {
            name: t('loyalty.tiers.gold.name'),
            points: t('loyalty.tiers.gold.points'),
            color: 'from-yellow-500/20 to-yellow-700/20',
            border: 'border-yellow-500/30',
            icon: <Crown className="w-8 h-8 text-yellow-400" />,
            benefits: t('loyalty.tiers.gold.benefits'),
            popular: true
        },
        {
            name: t('loyalty.tiers.platinum.name'),
            points: t('loyalty.tiers.platinum.points'),
            color: 'from-slate-700/50 to-slate-900/50',
            border: 'border-slate-500/30',
            icon: <Gift className="w-8 h-8 text-white" />,
            benefits: t('loyalty.tiers.platinum.benefits')
        }
    ];

    const [showComingSoon, setShowComingSoon] = useState(false);

    // ... (tiers array remains same)

    const handleViewDetails = () => {
        setShowComingSoon(true);
        setTimeout(() => setShowComingSoon(false), 3000);
    };

    return (
        <div className="pt-24 pb-16 min-h-screen bg-black text-white relative">
            {/* Coming Soon Toast/Modal */}
            {showComingSoon && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowComingSoon(false)}></div>
                    <div className="bg-[#111111] border border-[#C89B45] text-white px-8 py-6 rounded-2xl shadow-2xl transform animate-bounce-in relative z-10 text-center">
                        <div className="w-12 h-12 bg-[#C89B45]/20 rounded-full flex items-center justify-center mx-auto mb-3 text-[#C89B45]">
                            <Gift size={24} />
                        </div>
                        <h3 className="text-xl font-bold font-heading mb-1">Coming Soon!</h3>
                        <p className="text-gray-400 text-sm">We are working on the detailed benefits page.</p>
                    </div>
                </div>
            )}

            <div className="container mx-auto px-4">
                {/* Hero Section */}
                <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 animate-fade-in-up">
                    <span className="text-[#C89B45] font-bold tracking-wider text-xs md:text-sm uppercase mb-3 md:mb-4 block">
                        {t('loyalty.program')}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4 md:mb-6">
                        {t('loyalty.title')}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 px-4">
                        {t('loyalty.subtitle')}
                    </p>
                </div>

                {/* Tiers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 md:mb-20">
                    {tiers.map((tier, index) => (
                        <div
                            key={index}
                            className={`relative rounded-2xl p-6 border ${tier.border} bg-gradient-to-br ${tier.color} backdrop-blur-sm group hover:-translate-y-2 transition-all duration-300`}
                        >
                            {tier.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C89B45] text-black text-[10px] md:text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-lg">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className="mb-6 bg-white/5 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto transition-transform group-hover:scale-110">
                                {tier.icon}
                            </div>

                            <div className="text-center mb-6">
                                <h3 className="text-xl md:text-2xl font-bold font-heading mb-2">{tier.name}</h3>
                                <div className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs md:text-sm font-medium">
                                    {tier.points}
                                </div>
                            </div>

                            <ul className="space-y-3 md:space-y-4 mb-8">
                                {tier.benefits.map((benefit, i) => (
                                    <li key={i} className="flex items-start gap-3 text-xs md:text-sm text-gray-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#C89B45] mt-1.5 shrink-0" />
                                        <span className="leading-relaxed">{benefit}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={handleViewDetails}
                                className="w-full py-3 rounded-lg border border-white/20 font-bold hover:bg-white/10 transition-colors text-xs md:text-sm uppercase tracking-wide"
                            >
                                View Details
                            </button>
                        </div>
                    ))}
                </div>

                {/* How to Earn */}
                <div className="max-w-4xl mx-auto bg-gray-900 rounded-2xl p-6 md:p-12 border border-gray-800 animate-fade-in-up delay-300">
                    <h2 className="text-2xl md:text-3xl font-heading font-bold text-center mb-8 md:mb-10 text-[#C89B45]">
                        {t('loyalty.earnTitle')}
                    </h2>
                    <h3 className="font-heading font-bold text-base md:text-lg mb-3 text-gray-900 dark:text-gray-100 uppercase tracking-widest">{t('loyalty.earn.offers.title')}</h3>
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed">{t('loyalty.earn.offers.desc')}</p>
                </div>
            </div>
        </div>
    );
};

export default Loyalty;
