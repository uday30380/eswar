import { useState } from 'react';
import { Plus, Minus, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const FAQ = () => {
    const { t } = useLanguage();
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            q: t('faq.q1'),
            a: t('faq.a1')
        },
        {
            q: t('faq.q2'),
            a: t('faq.a2')
        },
        {
            q: t('faq.q3'),
            a: t('faq.a3')
        },
        {
            q: t('faq.q4'),
            a: t('faq.a4')
        },
        {
            q: t('faq.q5'),
            a: t('faq.a5')
        },
        {
            q: t('faq.q6'),
            a: t('faq.a6')
        }
    ];

    return (
        <div className="pt-24 pb-16 min-h-screen bg-black text-white">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-gold mb-6">
                        {t('faq.title')}
                    </h1>
                    <p className="text-xl text-gray-300">
                        {t('faq.subtitle')}
                    </p>
                </div>

                {/* FAQ Accordion */}
                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`border border-gray-800 rounded-xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'bg-gray-900/50 border-gold/30' : 'bg-gray-900/20 hover:bg-gray-900/30'
                                }`}
                        >
                            <button
                                onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                                className="w-full flex items-center justify-between p-6 text-left"
                            >
                                <span className={`font-bold text-lg ${openIndex === index ? 'text-gold' : 'text-white'}`}>
                                    {faq.q}
                                </span>
                                {openIndex === index ?
                                    <Minus className="w-5 h-5 text-gold" /> :
                                    <Plus className="w-5 h-5 text-gray-500" />
                                }
                            </button>

                            <div
                                className={`transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-gray-800/50">
                                    {faq.a}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Still have questions */}
                <div className="max-w-3xl mx-auto mt-20 text-center animate-fade-in-up delay-300">
                    <h3 className="text-2xl font-heading font-bold text-white mb-6">
                        {t('faq.stillHaveQuestions')}
                    </h3>
                    <p className="text-gray-400 mb-8">
                        {t('faq.contactTeam')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="btn-gold">
                            <Phone className="w-5 h-5 mr-2" />
                            {t('faq.callNow')}
                        </button>
                        <button className="px-8 py-3 rounded-full border border-gray-700 font-bold hover:border-gold hover:text-gold transition-colors flex items-center justify-center gap-2">
                            <MessageCircle className="w-5 h-5" />
                            {t('faq.chatWhatsapp')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQ;
