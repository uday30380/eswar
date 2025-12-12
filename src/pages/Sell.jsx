import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Truck, Upload, Calendar, Calculator, Clock, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import SEO from '../components/SEO';

export default function Sell() {
    const { t } = useLanguage();
    const [serviceType, setServiceType] = useState('visit'); // 'visit' or 'pickup'
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Valuation Tool State
    const [calcData, setCalcData] = useState({ metal: 'gold', purity: '24k', weight: '' });
    const [valuation, setValuation] = useState(null);

    const calculateValue = () => {
        // Mock calculation logic
        if (!calcData.weight) return;
        const rate = calcData.metal === 'gold' ? 6000 : 75; // Mock rates
        const purityFactor = calcData.purity === '24k' ? 1 : 0.916;
        const val = parseFloat(calcData.weight) * rate * purityFactor;
        setValuation(Math.round(val).toLocaleString('en-IN'));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            alert("Request submitted successfully! We will contact you shortly.");
        }, 1500);
    };

    return (
        <div className="bg-white min-h-screen pt-24 pb-20">
            <SEO title="Sell Your Gold & Silver - Eswar Gold" />

            {/* 1. Header Section */}
            <div className="container mx-auto px-4 text-center mb-16 relative">
                {/* Decorative Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#C89B45]/5 rounded-full blur-3xl pointer-events-none"></div>

                <h1 className="text-4xl md:text-6xl font-heading font-bold text-[#0b1120] mb-4 uppercase tracking-tight relative z-10">
                    {t('sell.title')}
                </h1>
                <p className="text-gray-500 text-lg md:text-xl font-light italic max-w-2xl mx-auto relative z-10">{t('sell.subtitle')}</p>
            </div>

            <div className="container max-w-5xl mx-auto px-4 space-y-20">

                {/* 2. Instant Valuation Tool */}
                <div className="rounded-3xl p-1 bg-gradient-to-br from-[#C89B45]/30 to-transparent shadow-2xl">
                    <div className="bg-white rounded-[22px] p-8 md:p-10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C89B45]/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>

                        <div className="flex flex-col md:flex-row items-center gap-6 mb-10 border-b border-gray-100 pb-8">
                            <div className="p-4 bg-gradient-to-br from-[#C89B45] to-[#B2873E] text-white rounded-2xl shadow-lg shadow-[#C89B45]/30 transform -rotate-3">
                                <Calculator size={32} />
                            </div>
                            <div className="text-center md:text-left">
                                <h2 className="text-2xl font-bold font-heading text-[#0b1120] mb-1">{t('sell.valuationTool.title')}</h2>
                                <p className="text-gray-500 text-sm">{t('sell.valuationTool.desc')}</p>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 mb-8">
                            <div className="relative group">
                                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">{t('sell.valuationTool.metalType')}</label>
                                <select
                                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C89B45] focus:ring-2 focus:ring-[#C89B45]/20 outline-none transition-all appearance-none cursor-pointer font-bold text-[#0b1120]"
                                    value={calcData.metal}
                                    onChange={(e) => setCalcData({ ...calcData, metal: e.target.value })}
                                >
                                    <option value="gold">{t('services.gold')}</option>
                                    <option value="silver">{t('services.silver')}</option>
                                </select>
                                <div className="absolute right-4 top-[42px] pointer-events-none text-gray-400">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                                </div>
                            </div>
                            <div className="relative group">
                                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">{t('sell.valuationTool.purity')}</label>
                                <select
                                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C89B45] focus:ring-2 focus:ring-[#C89B45]/20 outline-none transition-all appearance-none cursor-pointer font-bold text-[#0b1120]"
                                    value={calcData.purity}
                                    onChange={(e) => setCalcData({ ...calcData, purity: e.target.value })}
                                >
                                    <option value="24k">24K (99.9%)</option>
                                    <option value="22k">22K (91.6%)</option>
                                    <option value="18k">18K (75.0%)</option>
                                </select>
                                <div className="absolute right-4 top-[42px] pointer-events-none text-gray-400">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                                </div>
                            </div>
                            <div className="relative group">
                                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">{t('home.weight')} ({t('sell.grams')})</label>
                                <input
                                    type="number"
                                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C89B45] focus:ring-2 focus:ring-[#C89B45]/20 outline-none transition-all font-bold text-[#0b1120]"
                                    placeholder="0.0"
                                    value={calcData.weight}
                                    onChange={(e) => setCalcData({ ...calcData, weight: e.target.value })}
                                />
                            </div>
                        </div>

                        {valuation && (
                            <div className="mb-8 p-6 bg-[#FCF8F1] border border-[#C89B45]/20 rounded-2xl text-center animate-fade-in relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-20 h-20 bg-[#C89B45]/10 rounded-full -mr-10 -mt-10"></div>
                                <span className="text-[#C89B45] text-xs font-bold uppercase tracking-widest mb-2 block">{t('sell.valuationTool.estimatedValue')}</span>
                                <div className="text-4xl md:text-5xl font-heading font-bold text-[#0b1120]">₹ {valuation}</div>
                                <p className="text-gray-400 text-xs mt-2 italic">*This is an approximate estimation. Final value depends on actual testing.</p>
                            </div>
                        )}

                        <button
                            onClick={calculateValue}
                            className="w-full py-4 bg-gradient-to-r from-[#C89B45] to-[#B2873E] hover:from-[#B2873E] hover:to-[#9E7636] text-white font-bold rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-[#C89B45]/30 transform active:scale-[0.99] uppercase tracking-wider"
                        >
                            <Calculator size={20} /> {t('sell.valuationTool.calculate')}
                        </button>
                    </div>
                </div>

                {/* 3. Choose Service Type */}
                <div className="space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="h-px bg-gray-200 flex-1"></div>
                        <h3 className="text-2xl font-heading font-bold text-[#0b1120] uppercase tracking-widest">{t('sell.serviceType.title')}</h3>
                        <div className="h-px bg-gray-200 flex-1"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                        <button
                            onClick={() => setServiceType('visit')}
                            className={`p-8 rounded-3xl border-2 transition-all duration-300 flex items-center justify-between group text-left relative overflow-hidden ${serviceType === 'visit'
                                ? 'border-[#C89B45] bg-white shadow-2xl scale-[1.02]'
                                : 'border-gray-100 bg-white hover:border-[#C89B45]/30 hover:shadow-xl'
                                }`}
                        >
                            <div className="flex items-center gap-6 relative z-10">
                                <div className={`p-5 rounded-2xl transition-colors ${serviceType === 'visit' ? 'bg-[#FCF8F1] text-[#C89B45]' : 'bg-gray-50 text-gray-400 group-hover:text-[#C89B45] group-hover:bg-[#FCF8F1]'}`}>
                                    <MapPin size={32} />
                                </div>
                                <div>
                                    <span className={`block font-bold text-xl mb-1 ${serviceType === 'visit' ? 'text-[#0b1120]' : 'text-gray-500 group-hover:text-[#0b1120]'}`}>{t('sell.serviceType.visit')}</span>
                                    <span className="text-xs text-gray-400 uppercase tracking-wide">Walk-in to our store</span>
                                </div>
                            </div>
                            {serviceType === 'visit' && (
                                <div className="absolute right-0 top-0 w-24 h-24 bg-[#C89B45]/5 rounded-bl-full pointer-events-none"></div>
                            )}
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${serviceType === 'visit' ? 'border-[#C89B45] bg-[#C89B45] text-white' : 'border-gray-200'}`}>
                                {serviceType === 'visit' && <CheckCircle size={16} />}
                            </div>
                        </button>

                        <button
                            onClick={() => setServiceType('pickup')}
                            className={`p-8 rounded-3xl border-2 transition-all duration-300 flex items-center justify-between group text-left relative overflow-hidden ${serviceType === 'pickup'
                                ? 'border-[#C89B45] bg-white shadow-2xl scale-[1.02]'
                                : 'border-gray-100 bg-white hover:border-[#C89B45]/30 hover:shadow-xl'
                                }`}
                        >
                            <div className="flex items-center gap-6 relative z-10">
                                <div className={`p-5 rounded-2xl transition-colors ${serviceType === 'pickup' ? 'bg-[#FCF8F1] text-[#C89B45]' : 'bg-gray-50 text-gray-400 group-hover:text-[#C89B45] group-hover:bg-[#FCF8F1]'}`}>
                                    <Truck size={32} />
                                </div>
                                <div>
                                    <span className={`block font-bold text-xl mb-1 ${serviceType === 'pickup' ? 'text-[#0b1120]' : 'text-gray-500 group-hover:text-[#0b1120]'}`}>{t('sell.serviceType.pickup')}</span>
                                    <span className="text-xs text-gray-400 uppercase tracking-wide">We come to you</span>
                                </div>
                            </div>
                            {serviceType === 'pickup' && (
                                <div className="absolute right-0 top-0 w-24 h-24 bg-[#C89B45]/5 rounded-bl-full pointer-events-none"></div>
                            )}
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${serviceType === 'pickup' ? 'border-[#C89B45] bg-[#C89B45] text-white' : 'border-gray-200'}`}>
                                {serviceType === 'pickup' && <CheckCircle size={16} />}
                            </div>
                        </button>
                    </div>
                </div>

                {/* 4. Request Form */}
                <form onSubmit={handleSubmit} className="bg-white rounded-[24px] md:rounded-[32px] shadow-2xl p-6 md:p-12 space-y-6 md:space-y-8 animate-slide-up relative">
                    <div className="text-center mb-6 md:mb-8">
                        <h3 className="text-xl md:text-2xl font-heading font-bold text-[#0b1120] mb-2">
                            {serviceType === 'visit' ? 'Book Store Visit' : 'Schedule Home Pickup'}
                        </h3>
                        <p className="text-gray-400 text-sm md:text-base">Fill in your details below</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5 md:gap-8">
                        <div className="group">
                            <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide group-focus-within:text-[#C89B45] transition-colors">{t('home.name')} <span className="text-red-500">*</span></label>
                            <input type="text" required className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C89B45] focus:ring-1 focus:ring-[#C89B45] outline-none transition-all placeholder-gray-300" placeholder="John Doe" />
                        </div>
                        <div className="group">
                            <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide group-focus-within:text-[#C89B45] transition-colors">{t('home.phone')} <span className="text-red-500">*</span></label>
                            <input type="tel" required className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C89B45] focus:ring-1 focus:ring-[#C89B45] outline-none transition-all placeholder-gray-300" placeholder="+91 98765 43210" />
                        </div>
                    </div>

                    <div className="group">
                        <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide group-focus-within:text-[#C89B45] transition-colors">{t('contact.email')} ({t('contact.optional')})</label>
                        <input type="email" className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C89B45] focus:ring-1 focus:ring-[#C89B45] outline-none transition-all placeholder-gray-300" placeholder="john@example.com" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-5 md:gap-8">
                        <div className="group">
                            <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide group-focus-within:text-[#C89B45] transition-colors">{t('sell.form.selling')} <span className="text-red-500">*</span></label>
                            <select className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C89B45] focus:ring-1 focus:ring-[#C89B45] outline-none transition-all cursor-pointer">
                                <option>{t('sell.form.selectItem')}</option>
                                <option>GOLD</option>
                                <option>SILVER</option>
                                <option>{t('services.goldJewellery')}</option>
                                <option>{t('services.silverUtensils')}</option>
                                <option>{t('services.coins')}</option>
                                <option>{t('services.scrap')}</option>
                            </select>
                        </div>
                        <div className="group">
                            <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide group-focus-within:text-[#C89B45] transition-colors">{t('home.weight')} ({t('sell.grams')})</label>
                            <input type="number" className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C89B45] focus:ring-1 focus:ring-[#C89B45] outline-none transition-all placeholder-gray-300" placeholder="0.0" />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5 md:gap-8">
                        <div className="group">
                            <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide group-focus-within:text-[#C89B45] transition-colors">{t('sell.form.preferredDate')}</label>
                            <input type="date" className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C89B45] focus:ring-1 focus:ring-[#C89B45] outline-none transition-all cursor-pointer text-gray-600" />
                        </div>
                        <div className="group">
                            <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide group-focus-within:text-[#C89B45] transition-colors">{t('sell.form.preferredTime')}</label>
                            <select className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C89B45] focus:ring-1 focus:ring-[#C89B45] outline-none transition-all cursor-pointer">
                                <option>{t('sell.form.morning')}</option>
                                <option>{t('sell.form.afternoon')}</option>
                                <option>{t('sell.form.evening')}</option>
                            </select>
                        </div>
                    </div>

                    <div className="group">
                        <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide group-focus-within:text-[#C89B45] transition-colors">{t('sell.form.uploadPhotos')}</label>
                        <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 md:p-10 text-center hover:bg-[#FCF8F1] hover:border-[#C89B45]/50 transition-all cursor-pointer group/upload">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-50 text-[#C89B45] rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 group-hover/upload:scale-110 group-hover/upload:bg-white transition-all shadow-sm">
                                <Upload size={24} />
                            </div>
                            <p className="font-bold text-gray-600 group-hover/upload:text-[#C89B45] transition-colors text-sm md:text-base">{t('sell.form.clickUpload')}</p>
                            <p className="text-xs text-gray-400 mt-2">JPG, PNG (Max 5MB)</p>
                            <input type="file" className="hidden" />
                        </div>
                    </div>

                    <div className="group">
                        <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide group-focus-within:text-[#C89B45] transition-colors">{t('sell.form.notes')}</label>
                        <textarea className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C89B45] focus:ring-1 focus:ring-[#C89B45] outline-none transition-all placeholder-gray-300 bg-white" rows="4"></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-5 bg-[#0b1120] hover:bg-[#1a2333] text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-3 transform active:scale-[0.99] border border-gray-800"
                    >
                        {isSubmitting ? t('sell.form.processing') : (
                            <>
                                {t('sell.form.submit')} <SendIcon />
                            </>
                        )}
                    </button>

                    <p className="text-center text-xs text-gray-400 mt-4">
                        By submitting this form, you agree to our <a href="/terms" className="underline hover:text-[#C89B45]">Terms & Conditions</a>
                    </p>
                </form>
            </div>
        </div>
    );
}

function SendIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
    )
}
