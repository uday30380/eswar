import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-[#050914] text-gray-400 border-t border-[#C89B45]/20 font-body relative overflow-hidden">
            {/* Background Gradient/Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#C89B45]/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-4 pt-20 pb-10 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
                    {/* Column 1: Brand & Social */}
                    <div className="space-y-8">
                        <Link to="/" className="inline-block group">
                            <div className="bg-white p-2 rounded-lg inline-block">
                                <img src="/logo.jpg" alt="Eswar Gold & Silver" className="h-16 w-auto object-contain" />
                            </div>
                        </Link>
                        <p className="text-sm leading-relaxed text-gray-400/80 max-w-xs">
                            {t('footer.description')}
                        </p>
                        <div className="flex gap-4">
                            <a href="https://wa.me/" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#25D366] text-white/60 hover:text-white flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-transparent hover:scale-110"><MessageCircle size={18} /></a>
                            <a href="tel:+919866375275" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#C89B45] text-white/60 hover:text-white flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-transparent hover:scale-110"><Phone size={18} /></a>
                        </div>

                        <div className="pt-6 border-t border-white/5">
                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#C89B45] mb-2 font-medium">Proprietor</p>
                            <h4 className="text-white font-bold font-heading tracking-wide text-sm md:text-base whitespace-nowrap">VEMPATI VENKATA SARVESWARA RAO</h4>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="lg:pl-8">
                        <h3 className="text-white font-bold font-heading uppercase tracking-widest mb-8 text-sm relative inline-block">
                            {t('footer.quickLinks')}
                            <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#C89B45]"></span>
                        </h3>
                        <ul className="space-y-4 text-sm">
                            {[
                                { path: '/', label: 'header.home' },
                                { path: '/about', label: 'header.about' },
                                { path: '/sell', label: 'header.sell' },
                                { path: '/how-it-works', label: 'header.howItWorks' },
                                { path: '/faq', label: 'header.faq' },
                                { path: '/contact', label: 'header.contact' }
                            ].map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="hover:text-[#C89B45] transition-colors flex items-center gap-2 group">
                                        <span className="w-1 h-1 bg-[#C89B45] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                        {t(link.label)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Legal */}
                    <div>
                        <h3 className="text-white font-bold font-heading uppercase tracking-widest mb-8 text-sm relative inline-block">
                            {t('footer.legal')}
                            <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#C89B45]"></span>
                        </h3>
                        <ul className="space-y-4 text-sm">
                            {[
                                { path: '/privacy', label: 'footer.privacy' },
                                { path: '/terms', label: 'footer.terms' }
                            ].map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="hover:text-[#C89B45] transition-colors flex items-center gap-2 group">
                                        <span className="w-1 h-1 bg-[#C89B45] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                        {t(link.label)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div>
                        <h3 className="text-white font-bold font-heading uppercase tracking-widest mb-8 text-sm relative inline-block">
                            {t('footer.contactInfo')}
                            <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#C89B45]"></span>
                        </h3>
                        <ul className="space-y-6 text-sm">
                            <li className="flex items-start gap-4 group">
                                <div className="p-2 rounded-lg bg-white/5 text-[#C89B45] group-hover:bg-[#C89B45] group-hover:text-white transition-colors">
                                    <MapPin size={18} />
                                </div>
                                <span className="leading-relaxed" dangerouslySetInnerHTML={{ __html: t('footer.address') }}></span>
                            </li>
                            <li className="flex items-center gap-4 group">
                                <div className="p-2 rounded-lg bg-white/5 text-[#C89B45] group-hover:bg-[#C89B45] group-hover:text-white transition-colors">
                                    <Phone size={18} />
                                </div>
                                <span className="text-white group-hover:text-[#C89B45] transition-colors">+91 98663 75275</span>
                            </li>
                            <li className="flex items-center gap-4 group">
                                <div className="p-2 rounded-lg bg-white/5 text-[#C89B45] group-hover:bg-[#C89B45] group-hover:text-white transition-colors">
                                    <Mail size={18} />
                                </div>
                                <span className="group-hover:text-[#C89B45] transition-colors">vsrrao23@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
                    <p className="text-gray-500">{t('footer.rights')}</p>
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <div className="flex items-center gap-2 text-[#C89B45]/60 bg-[#C89B45]/5 px-3 py-1 rounded-full border border-[#C89B45]/10">
                            <span className="w-1.5 h-1.5 bg-[#C89B45] rounded-full animate-pulse"></span>
                            {t('footer.idProof')}
                        </div>
                        <p className="font-bold text-gray-500 tracking-wide">
                            Developed by <span className="text-[#C89B45]">UDAY KIRAN VEMPATI</span>
                        </p>
                    </div>
                </div>
            </div>
        </footer >
    );
}
