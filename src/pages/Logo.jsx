import SEO from '../components/SEO';
import logoPrimary from '../assets/logo_primary.jpg';
import logoSecondary from '../assets/logo_secondary.jpg';
import { Download } from 'lucide-react';

export default function Logo() {
    return (
        <div className="min-h-screen bg-[#0F1218] flex flex-col pt-24 md:pt-20">
            <SEO title="Our Logo" description="Download and view the Eswar Gold & Silver official brand logo." />

            <div className="flex-1 flex flex-col md:flex-row h-full w-full">
                {/* Section 1: Primary Logo - Shiva Theme */}
                <div className="relative w-full md:w-1/2 min-h-[50vh] md:min-h-auto group overflow-hidden border-b border-[#C89B45]/20 md:border-b-0 md:border-r">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-700 z-10"></div>

                    {/* Animated Background */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#C89B45]/10 via-transparent to-black/80 opacity-60"></div>

                    <div className="relative z-20 h-full flex flex-col items-center justify-center p-8 md:p-16 text-center transform transition-transform duration-700">
                        <div className="relative mb-8 md:mb-12 animate-float">
                            <div className="absolute inset-0 bg-[#C89B45] blur-[80px] opacity-20 rounded-full animate-pulse"></div>
                            <img
                                src={logoPrimary}
                                alt="Primary Logo"
                                className="relative w-full max-w-[280px] md:max-w-[480px] object-contain drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-700 ease-out"
                            />
                        </div>

                        <div className="space-y-4 opacity-0 translate-y-10 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                            <h2 className="text-3xl md:text-5xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-[#C29D59] via-[#FDB931] to-[#C29D59] drop-shadow-sm">
                                PRIMARY EMBLEM
                            </h2>
                            <p className="text-gray-400 tracking-[0.2em] font-medium uppercase">Shiva Collection</p>
                        </div>

                        <a
                            href={logoPrimary}
                            download="Eswar_Gold_Silver_Shiva_Logo.jpg"
                            className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 inline-flex items-center gap-2 px-8 py-3 bg-[#C89B45] hover:bg-[#FDB931] text-black font-bold uppercase tracking-wide rounded-full shadow-lg shadow-[#C89B45]/20 transform hover:-translate-y-1"
                        >
                            <Download size={20} /> Download High-Res
                        </a>
                    </div>
                </div>

                {/* Section 2: Secondary Logo - Sunrise Theme */}
                <div className="relative w-full md:w-1/2 min-h-[50vh] md:min-h-auto group overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-700 z-10"></div>

                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-800/50 via-[#0F1218] to-[#0F1218] opacity-80"></div>

                    <div className="relative z-20 h-full flex flex-col items-center justify-center p-8 md:p-16 text-center">
                        <div className="relative mb-8 md:mb-12 animate-float-delayed">
                            <div className="absolute inset-0 bg-white blur-[80px] opacity-10 rounded-full animate-pulse"></div>
                            <img
                                src={logoSecondary}
                                alt="Secondary Logo"
                                className="relative w-full max-w-[280px] md:max-w-[480px] object-contain drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-700 ease-out"
                            />
                        </div>

                        <div className="space-y-4 opacity-0 translate-y-10 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                            <h2 className="text-3xl md:text-5xl font-heading font-black text-white drop-shadow-sm">
                                BRAND WORDMARK
                            </h2>
                            <p className="text-gray-500 tracking-[0.2em] font-medium uppercase">Sunrise Edition</p>
                        </div>

                        <a
                            href={logoSecondary}
                            download="Eswar_Gold_Silver_Sunrise_Logo.jpg"
                            className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 inline-flex items-center gap-2 px-8 py-3 bg-white hover:bg-gray-100 text-black font-bold uppercase tracking-wide rounded-full shadow-lg shadow-white/10 transform hover:-translate-y-1"
                        >
                            <Download size={20} /> Download High-Res
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
