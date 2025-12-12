import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Mail, Phone, MapPin, Clock, Send, Map as MapIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import SEO from '../components/SEO';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Contact() {
    const { t } = useLanguage();

    return (
        <div className="min-h-screen bg-white">
            <SEO title="Contact Us - Eswar Gold & Silver" />

            {/* 1. HERO SECTION */}
            <div className="bg-[#0b1120] text-white py-32 relative text-center">
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 tracking-tight uppercase">
                        {t('contact.title')}
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
                        {t('contact.subtitle')}
                    </p>
                </div>
            </div>

            {/* 2. MAIN CONTENT (Info + Form) */}
            <div className="container mx-auto px-4 py-20">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

                    {/* LEFT COLUMN: GET IN TOUCH */}
                    <div className="space-y-10">
                        <h2 className="text-3xl font-heading font-bold text-[#0b1120] uppercase tracking-wide">
                            {t('contact.getInTouch')}
                        </h2>

                        <div className="space-y-8">
                            {/* Address */}
                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-[#FFF9E5] rounded-xl flex items-center justify-center flex-shrink-0 text-[#C89B45]">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-wider">{t('contact.visitUs')}</h3>
                                    <p className="text-gray-500 leading-relaxed uppercase text-sm" dangerouslySetInnerHTML={{ __html: t('footer.address') }}></p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-[#FFF9E5] rounded-xl flex items-center justify-center flex-shrink-0 text-[#C89B45]">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-wider">{t('contact.callUs')}</h3>
                                    <p className="text-gray-500 text-sm">
                                        +91 98663 75275
                                    </p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-[#FFF9E5] rounded-xl flex items-center justify-center flex-shrink-0 text-[#C89B45]">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-wider">{t('contact.emailUs')}</h3>
                                    <p className="text-gray-500 text-sm">
                                        vsrrao23@gmail.com
                                    </p>
                                </div>
                            </div>

                            {/* Working Hours */}
                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-[#FFF9E5] rounded-xl flex items-center justify-center flex-shrink-0 text-[#C89B45]">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-wider">{t('contact.workingHours')}</h3>
                                    <p className="text-gray-500 text-sm uppercase">
                                        {t('contact.hoursMonSat')}<br />
                                        {t('contact.hoursSun')}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Button Group */}
                        <div className="flex flex-wrap gap-4 pt-4">
                            <a href="tel:+919866375275" className="px-8 py-3 bg-[#C89B45] text-white font-bold rounded-lg uppercase tracking-wider text-sm hover:bg-[#b0883c] transition-colors flex items-center gap-2">
                                <Phone size={18} /> {t('contact.callNow')}
                            </a>
                            <a href="https://wa.me/919866375275" className="px-8 py-3 bg-[#25D366] text-white font-bold rounded-lg uppercase tracking-wider text-sm hover:bg-[#20bd5a] transition-colors flex items-center gap-2">
                                <Mail size={18} /> {t('contact.whatsapp')}
                            </a>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: SEND MESSAGE FORM */}
                    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100">
                        <ContactForm t={t} />
                    </div>
                </div>
            </div>

            {/* 3. MAP SECTION */}
            <div className="w-full h-72 md:h-[450px] bg-gray-100 relative">
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-200/50">
                    <iframe
                        src="https://maps.google.com/maps?q=UDAY%20KIRAN%20VEMPATI'S%20HOUSE%2C%20AMC%20Check%20Post%2C%20Durgi%2C%20Andhra%20Pradesh%20-%20522612&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        className="grayscale hover:grayscale-0 transition-all duration-700"
                    ></iframe>
                </div>
            </div>
        </div>
    );
}



function ContactForm({ t }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'phone') {
            // Only allow numbers
            const numOnly = value.replace(/\D/g, '').slice(0, 10);
            setFormData(prev => ({ ...prev, [name]: numOnly }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await addDoc(collection(db, "leads"), {
                ...formData,
                type: 'contact',
                status: 'new',
                createdAt: serverTimestamp(),
                date: new Date().toLocaleDateString('en-IN')
            });
            setSubmitted(true);
            setFormData({ name: '', email: '', phone: '', message: '' });
            setTimeout(() => setSubmitted(false), 5000);
        } catch (error) {
            console.error("Error submitting contact form:", error);
            alert("Failed to send message. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="text-center py-12 animate-fade-in">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500">Thank you for contacting us. We will get back to you shortly.</p>
            </div>
        );
    }

    return (
        <>
            <h2 className="text-2xl font-heading font-bold text-[#0b1120] uppercase tracking-wide mb-8">
                {t('contact.sendMessage')}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-900 uppercase tracking-wide">{t('home.name')} *</label>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        type="text"
                        className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C89B45] focus:border-[#C89B45] transition-all"
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-900 uppercase tracking-wide">{t('contact.email')} ({t('contact.optional')})</label>
                        <input
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            type="email"
                            className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C89B45] focus:border-[#C89B45] transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-900 uppercase tracking-wide">{t('home.phone')} *</label>
                        <input
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            type="tel"
                            maxLength="10"
                            className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C89B45] focus:border-[#C89B45] transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-900 uppercase tracking-wide">{t('contact.message')} *</label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="5"
                        className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C89B45] focus:border-[#C89B45] transition-all"
                    ></textarea>
                </div>

                <Button disabled={loading} type="submit" className="w-full bg-[#C89B45] hover:bg-[#b0883c] text-white font-bold py-4 rounded-lg uppercase tracking-wider flex items-center justify-center gap-2 mt-4 transition-all disabled:opacity-70 disabled:cursor-not-allowed">
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                        <>
                            <Send size={18} /> {t('contact.sendButton')}
                        </>
                    )}
                </Button>
            </form>
        </>
    );
}
