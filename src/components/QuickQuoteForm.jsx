import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function QuickQuoteForm({ variant = 'dark' }) {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        sellType: '',
        weight: '',
        serviceType: 'visit', // Added service type as per mockup
        notes: '' // Added notes as per mockup
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    // Dynamic styles based on variant
    const isLight = variant === 'light';
    const inputClass = isLight
        ? "w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#C89B45] focus:ring-1 focus:ring-[#C89B45] transition-all"
        : "form-input focus:ring-1 focus:ring-[#C89B45] border-white/10";

    const labelClass = isLight ? "block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide" : "hidden";

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = t('home.name') + ' is required';
        }

        if (!formData.phone || !/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Enter valid 10-digit phone number';
        }

        if (!formData.sellType) {
            newErrors.sellType = 'Please select what you\'re selling';
        }

        if (!formData.weight || parseFloat(formData.weight) <= 0) {
            newErrors.weight = 'Weight must be greater than 0';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };



    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);

        try {
            await addDoc(collection(db, "leads"), {
                ...formData,
                type: 'quote',
                status: 'new',
                createdAt: serverTimestamp(),
                date: new Date().toLocaleDateString('en-IN')
            });

            setSubmitted(true);
            setFormData({ fullName: '', phone: '', sellType: '', weight: '', serviceType: 'visit', notes: '' });
            setTimeout(() => setSubmitted(false), 5000);
        } catch (error) {
            console.error("Error adding document: ", error);
            alert("Error submitting form. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'phone') {
            const numOnly = value.replace(/\D/g, '').slice(0, 10);
            setFormData(prev => ({ ...prev, [name]: numOnly }));
        }
        else if (name === 'weight') {
            const numOnly = value.replace(/[^\d.]/g, '');
            setFormData(prev => ({ ...prev, [name]: numOnly }));
        }
        else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    if (submitted) {
        return (
            <div className={`${isLight ? 'bg-green-50 border-green-200' : 'bg-white/10 border-[#C89B45]'} p-8 rounded-2xl border text-center animate-in zoom-in-95`}>
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-900/20">
                    <CheckCircle size={32} className="text-white" />
                </div>
                <h3 className={`text-2xl font-bold mb-2 ${isLight ? 'text-gray-900' : 'text-white'}`}>Quote Requested!</h3>
                <p className={`${isLight ? 'text-gray-600' : 'text-gray-300'}`}>We will call you shortly with the best market price.</p>
            </div>
        );
    }

    return (
        <div className="relative z-10 w-full">
            {!isLight && <div className="absolute top-0 right-0 p-20 bg-[#C89B45] opacity-5 blur-[80px] rounded-full pointer-events-none"></div>}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                        <label className={labelClass}>{t('home.name')} *</label>
                        <input
                            name="fullName"
                            type="text"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder={isLight ? "" : t('home.name')}
                            className={`${inputClass} ${errors.fullName ? 'border-red-500' : ''}`}
                            disabled={loading}
                        />
                        {errors.fullName && <span className="text-red-400 text-xs flex items-center gap-1 mt-1"><AlertCircle size={10} /> {errors.fullName}</span>}
                    </div>

                    {/* Phone Number */}
                    <div>
                        <label className={labelClass}>{t('home.phone')} *</label>
                        <input
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder={isLight ? "" : t('home.phone')}
                            maxLength="10"
                            className={`${inputClass} ${errors.phone ? 'border-red-500' : ''}`}
                            disabled={loading}
                        />
                        {errors.phone && <span className="text-red-400 text-xs flex items-center gap-1 mt-1"><AlertCircle size={10} /> {errors.phone}</span>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Dropdown */}
                    <div>
                        <label className={labelClass}>{t('sell.form.selling')} *</label>
                        <select
                            name="sellType"
                            value={formData.sellType}
                            onChange={handleChange}
                            className={`${inputClass} ${errors.sellType ? 'border-red-500' : ''}`}
                            disabled={loading}
                        >
                            <option value="" className="text-gray-500">{t('sell.form.selectItem')}</option>
                            <option value="gold-jewellery" className="text-gray-900">{t('services.goldJewellery')}</option>
                            <option value="silver-utensils" className="text-gray-900">{t('services.silverUtensils')}</option>
                            <option value="gold-silver-coins" className="text-gray-900">{t('services.coins')}</option>
                            <option value="scrap-gold" className="text-gray-900">{t('services.scrap')}</option>
                        </select>
                        {errors.sellType && <span className="text-red-400 text-xs flex items-center gap-1 mt-1"><AlertCircle size={10} /> {errors.sellType}</span>}
                    </div>

                    {/* Weight */}
                    <div>
                        <label className={labelClass}>{t('home.weight')} ({t('sell.grams')})</label>
                        <div className="relative">
                            <input
                                name="weight"
                                type="number"
                                value={formData.weight}
                                onChange={handleChange}
                                placeholder={isLight ? "" : t('home.weight')}
                                min="0"
                                step="0.01"
                                className={`${inputClass} ${errors.weight ? 'border-red-500' : ''}`}
                                disabled={loading}
                            />
                            {/* <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-sm">gms</span> */}
                        </div>
                        {errors.weight && <span className="text-red-400 text-xs flex items-center gap-1 mt-1"><AlertCircle size={10} /> {errors.weight}</span>}
                    </div>
                </div>

                {isLight && (
                    <>
                        {/* Service Type Buttons (Mockup specific) */}
                        <div>
                            <label className={labelClass}>{t('sell.serviceType.title')} *</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, serviceType: 'visit' })}
                                    className={`py-3 rounded-lg border font-bold text-sm transition-all ${formData.serviceType === 'visit' ? 'border-[#C89B45] text-[#C89B45] bg-[#C89B45]/5' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                                >
                                    {t('sell.serviceType.visit')}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, serviceType: 'pickup' })}
                                    className={`py-3 rounded-lg border font-bold text-sm transition-all ${formData.serviceType === 'pickup' ? 'border-[#C89B45] text-[#C89B45] bg-[#C89B45]/5' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                                >
                                    {t('sell.serviceType.pickup')}
                                </button>
                            </div>
                        </div>

                        {/* Additional Notes */}
                        <div>
                            <label className={labelClass}>{t('sell.form.notes')}</label>
                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                rows="2"
                                className={inputClass}
                            ></textarea>
                        </div>
                    </>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#C89B45] hover:bg-[#B2873E] text-white font-bold text-lg py-4 rounded-md shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-wide"
                >
                    {loading ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto"></div>
                    ) : (
                        t('sell.form.submit')
                    )}
                </button>
            </form>
        </div>
    );
}
