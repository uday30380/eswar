import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import { Eye, Lock } from 'lucide-react';

const Privacy = () => {
    const { t } = useLanguage();
    return (
        <div className="pt-24 pb-16 min-h-screen bg-white">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-heading font-bold mb-2">{t('privacy.title')}</h1>
                    <p className="text-gray-500 mb-8">{t('privacy.lastUpdated')}: {new Date().toLocaleDateString()}</p>

                    <div className="prose max-w-none text-gray-700 space-y-8">
                        <p className="lead text-xl">
                            {t('privacy.intro')}
                        </p>

                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
                                <Eye className="text-gold" />
                                {t('privacy.section1.title')}
                            </h2>
                            <p>
                                {t('privacy.section1.content')}
                            </p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold mb-4">{t('privacy.section2.title')}</h2>
                            <p>{t('privacy.section2.content')}</p>
                            <ul className="list-disc pl-6 space-y-2 mt-2">
                                {Array.isArray(t('privacy.section2.points')) && t('privacy.section2.points').map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
                                <Lock className="text-gold" />
                                {t('privacy.section3.title')}
                            </h2>
                            <p>
                                {t('privacy.section3.content')}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
