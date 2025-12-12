import SEO from '../components/SEO';
import { FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Terms = () => {
    const { t } = useLanguage();

    return (
        <div className="pt-24 pb-16 min-h-screen bg-white">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-heading font-bold mb-2">{t('terms.title')}</h1>
                    <p className="text-gray-500 mb-8">{t('terms.readCarefully')}</p>

                    <div className="prose max-w-none text-gray-700 space-y-8">
                        <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
                            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4 text-orange-800">
                                <AlertCircle className="text-orange-600" />
                                {t('terms.section1.title')}
                            </h2>
                            <p>
                                {t('terms.section1.content')}
                            </p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold mb-4">{t('terms.section2.title')}</h2>
                            <p>{t('terms.section2.content')}</p>
                            <ul className="list-disc pl-6 space-y-2 mt-2">
                                {Array.isArray(t('terms.section2.points')) && t('terms.section2.points').map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                            <div className="mt-4 p-4 bg-gray-100 rounded-lg text-sm text-gray-600 italic">
                                {t('terms.section2.note')}
                            </div>
                        </div>

                        <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4 text-green-800">
                                <CheckCircle className="text-green-600" />
                                {t('terms.section3.title')}
                            </h2>
                            <p>
                                {t('terms.section3.content')}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Terms;
