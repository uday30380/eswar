import { ArrowRight, Calendar, Calculator, Sparkles, Building2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const HowItWorks = () => {
    const { t } = useLanguage();

    const steps = [
        {
            icon: <Building2 className="w-8 h-8 text-white" />,
            title: t('howItWorks.steps.1.title'),
            desc: t('howItWorks.steps.1.desc'),
            points: t('howItWorks.steps.1.points')
        },
        {
            icon: <Sparkles className="w-8 h-8 text-white" />,
            title: t('howItWorks.steps.2.title'),
            desc: t('howItWorks.steps.2.desc'),
            points: t('howItWorks.steps.2.points')
        },
        {
            icon: <Calculator className="w-8 h-8 text-white" />,
            title: t('howItWorks.steps.3.title'),
            desc: t('howItWorks.steps.3.desc'),
            points: t('howItWorks.steps.3.points')
        },
        {
            icon: <Calendar className="w-8 h-8 text-white" />,
            title: t('howItWorks.steps.4.title'),
            desc: t('howItWorks.steps.4.desc'),
            points: t('howItWorks.steps.4.points')
        }
    ];

    return (
        <div className="pt-24 pb-16 min-h-screen bg-black text-white relative font-body">
            {/* Background Grain/Noise Effect (Optional) */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

            {/* Hero Section */}
            <div className="container mx-auto px-4 mb-24 text-center relative z-10">
                <div className="max-w-3xl mx-auto animate-fade-in-up">
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C89B45] via-[#FFE5B4] to-[#C89B45] mb-6 tracking-tight">
                        {t('howItWorks.title')}
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        {t('howItWorks.subtitle')}
                    </p>
                </div>
            </div>

            {/* Steps Section - Vertical Timeline */}
            <div className="py-10 mb-20 relative">
                <div className="container mx-auto px-4 max-w-5xl relative">
                    {/* Vertical Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-[#C89B45]/50 to-transparent -translate-x-1/2 md:translate-x-0"></div>

                    <div className="space-y-24">
                        {steps.map((step, index) => (
                            <div key={index} className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 group ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                                {/* Content Card */}
                                <div className="flex-1 w-full md:w-[calc(50%-2rem)] pl-10 md:pl-0">
                                    <div className={`bg-[#111111] p-6 md:p-8 rounded-2xl md:rounded-3xl border border-gray-800 relative hover:border-[#C89B45]/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(200,155,69,0.1)] group-hover:-translate-y-2 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'} animate-fade-in-up delay-${index * 200}`}>

                                        {/* Mobile Number Badge */}
                                        <div className="absolute -left-10 top-0 w-8 h-8 md:hidden bg-[#C89B45] text-black font-bold flex items-center justify-center rounded-full z-20 font-heading shadow-lg shadow-[#C89B45]/20 border-2 border-black">
                                            {index + 1}
                                        </div>

                                        <h3 className="text-xl md:text-2xl font-bold font-heading text-white mb-3 md:mb-4 uppercase tracking-wider group-hover:text-[#C89B45] transition-colors">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                                            {step.desc}
                                        </p>

                                        <ul className={`space-y-2 inline-block ${index % 2 === 0 ? 'md:text-left' : 'md:text-right text-left'}`}>
                                            {step.points.map((point, idx) => (
                                                <li key={idx} className={`flex items-center gap-2 md:gap-3 text-xs md:text-sm text-gray-500 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C89B45] flex-shrink-0"></span>
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Icon Circle (Center) */}
                                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-12 h-12 md:w-20 md:h-20 z-10 hidden md:flex items-center justify-center">
                                    <div className="w-full h-full bg-[#0b1120] border-2 border-[#C89B45] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(200,155,69,0.4)] group-hover:scale-110 transition-transform duration-500">
                                        <div className="text-[#C89B45] group-hover:text-white transition-colors">
                                            {/* We can clone element to change color or just use currentColor */}
                                            <div className="text-[#C89B45] group-hover:text-white transition-colors [&>svg]:w-6 [&>svg]:h-6 md:[&>svg]:w-8 md:[&>svg]:h-8">
                                                {step.icon}
                                            </div>
                                        </div>
                                    </div>
                                    {/* Number Badge */}
                                    <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#C89B45] text-black font-bold flex items-center justify-center rounded-full text-sm font-heading shadow-lg">
                                        {index + 1}
                                    </div>
                                </div>

                                {/* Empty Space for ZigZag */}
                                <div className="hidden md:block flex-1"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Important Note */}
            <div className="container mx-auto px-4 mb-20 relative z-10">
                <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#C89B45]/10 to-transparent border-l-4 border-[#C89B45] p-8 rounded-r-xl animate-fade-in-up delay-700">
                    <h3 className="text-xl font-bold text-[#C89B45] mb-2 uppercase tracking-widest">{t('howItWorks.importantNote')}</h3>
                    <p className="text-gray-300 text-lg">
                        {t('howItWorks.idProof')}
                    </p>
                </div>
            </div>

            {/* CTA Section */}
            <div className="container mx-auto px-4 text-center pb-20 relative z-10">
                <div className="max-w-3xl mx-auto py-16 px-8 rounded-[3rem] bg-gradient-to-b from-[#111111] to-black border border-gray-800 shadow-2xl animate-fade-in-up delay-1000">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-white">{t('howItWorks.getStarted')}</h2>
                    <p className="text-gray-400 mb-10 text-lg">
                        {t('howItWorks.contactNow')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-md mx-auto">
                        <button className="flex-1 py-4 bg-[#C89B45] hover:bg-[#B2873E] text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-[#C89B45]/40 flex items-center justify-center gap-2 group">
                            {t('howItWorks.sellNow')}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="flex-1 py-4 bg-transparent border border-gray-700 hover:border-[#C89B45] text-white hover:text-[#C89B45] font-bold rounded-xl transition-all">
                            {t('howItWorks.whatsappUs')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
