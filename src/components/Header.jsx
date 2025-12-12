import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui/Button';

export default function Header() {
    const { language, toggleLanguage, t } = useLanguage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [user, setUser] = useState(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate(); // Hook for navigation

    // Search Index
    const SEARCH_ITEMS = [
        { title: 'Home', path: '/', keywords: 'home main start index' },
        { title: 'Sell Gold & Silver', path: '/sell', keywords: 'sell price cash old gold silver scrap exchange' },
        { title: 'Buy Gold & Silver', path: '/buy', keywords: 'buy purchase gold silver coins certified invest' },
        { title: 'About Us', path: '/about', keywords: 'about history story trust profile' },
        { title: 'How It Works', path: '/how-it-works', keywords: 'process steps procedure guide help' },
        { title: 'Loyalty Program', path: '/loyalty', keywords: 'loyalty points rewards tier benefits' },
        { title: 'My Account', path: '/account', keywords: 'account login profile user dashboard' },
        { title: 'FAQ', path: '/faq', keywords: 'faq questions help support common doubts' },
        { title: 'Testimonials', path: '/testimonials', keywords: 'reviews feedback testimonials customers rating' },
        { title: 'Contact Us', path: '/contact', keywords: 'contact phone email address location map store' },
        { title: 'Logo Reveal', path: '/logo', keywords: 'logo brand branding video' },
    ];

    // Handle Search Input
    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (query.trim().length > 0) {
            const filtered = SEARCH_ITEMS.filter(item =>
                item.title.toLowerCase().includes(query.toLowerCase()) ||
                item.keywords.toLowerCase().includes(query.toLowerCase())
            );
            setSearchResults(filtered);
        } else {
            setSearchResults([]);
        }
    };

    const handleSearchResultClick = (path) => {
        setIsSearchOpen(false);
        setSearchQuery('');
        setSearchResults([]);
        navigate(path);
    };

    // Scroll Effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close search/menu when route changes
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsSearchOpen(false);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsMenuOpen(false);
    }, [location]);

    // Check User Auth
    useEffect(() => {
        const name = localStorage.getItem('userName');
        const role = localStorage.getItem('userRole');
        const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

        if (isAuthenticated && name) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUser({ name, role });
        }
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userName');
        localStorage.removeItem('userPhoto');
        localStorage.removeItem('isAdmin');
        setUser(null);
        window.location.href = '/login';
    };

    const navLinks = [
        { name: t('header.home'), path: "/" },
        { name: t('header.about'), path: "/about" },
        { name: t('header.sell'), path: "/sell" },
        { name: t('header.buy'), path: "/buy" },
        { name: t('header.howItWorks'), path: "/how-it-works" },
        { name: t('header.loyalty'), path: "/loyalty" },
        { name: t('header.account'), path: "/account" },
        { name: t('header.faq'), path: "/faq" },
        { name: t('header.testimonials'), path: "/testimonials" },
        { name: t('header.contact'), path: "/contact" },
        { name: t('header.logo'), path: "/logo" },
    ];

    return (
        <>
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-white py-4 shadow-sm'}`}>
                <div className="w-full px-4 md:px-10 flex items-center justify-between relative">

                    {/* Search Overlay */}
                    {isSearchOpen ? (
                        <div className="absolute inset-0 bg-white z-50 flex flex-col items-center px-4 animate-fade-in w-full h-[100vh] fixed top-0 left-0">
                            <div className="w-full max-w-4xl mx-auto pt-24 px-4">
                                <div className="flex items-center gap-4 border-b-2 border-gray-100 pb-4 mb-8">
                                    <Search size={24} className="text-[#C89B45] flex-shrink-0" />
                                    <input
                                        type="text"
                                        placeholder={t('header.searchPlaceholder') || "Search..."}
                                        className="flex-1 bg-transparent border-none text-gray-900 focus:ring-0 text-xl md:text-2xl placeholder-gray-300 font-bold outline-none"
                                        autoFocus
                                        value={searchQuery}
                                        onChange={handleSearch}
                                    />
                                    <button
                                        onClick={() => setIsSearchOpen(false)}
                                        className="p-2 text-gray-400 hover:text-gray-900 transition-colors flex-shrink-0"
                                    >
                                        <X size={28} />
                                    </button>
                                </div>

                                {/* Results Grid */}
                                {searchResults.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-up">
                                        {searchResults.map((item) => (
                                            <button
                                                key={item.path}
                                                onClick={() => handleSearchResultClick(item.path)}
                                                className="flex items-center justify-between p-4 md:p-6 rounded-2xl bg-gray-50 hover:bg-[#C89B45]/5 hover:border-[#C89B45]/20 border border-transparent transition-all group text-left"
                                            >
                                                <div>
                                                    <h3 className="text-base md:text-lg font-bold text-gray-900 group-hover:text-[#C89B45] transition-colors">{item.title}</h3>
                                                    <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest mt-1">Navigate</p>
                                                </div>
                                                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white flex items-center justify-center text-gray-300 group-hover:text-[#C89B45] group-hover:scale-110 transition-all shadow-sm">
                                                    <Search size={16} />
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                ) : searchQuery.length > 0 ? (
                                    <div className="text-center text-gray-400 py-12">
                                        <p className="text-lg">No results found for "{searchQuery}"</p>
                                    </div>
                                ) : (
                                    <div className="text-center text-gray-300 py-12">
                                        <p className="text-sm uppercase tracking-widest">Type to search</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Logo Section */}
                            <Link to="/" className="flex-shrink-0">
                                <div className="relative group">
                                    <img
                                        src="/logo.jpg"
                                        alt="Eswar Gold & Silver"
                                        className="relative h-10 md:h-16 w-auto object-contain rounded-xl"
                                    />
                                </div>
                            </Link>

                            {/* Desktop Navigation */}
                            <nav className="hidden xl:flex items-center gap-6 2xl:gap-8 ml-12 whitespace-nowrap">
                                {navLinks.map(link => {
                                    // Logic to swap Account for Login if not authenticated
                                    if (link.path === '/account' && !user) {
                                        return (
                                            <NavLink
                                                key="/login"
                                                to="/login"
                                                className={({ isActive }) =>
                                                    `text-[14px] font-bold uppercase tracking-wide transition-all duration-300 relative group py-2
                                                    ${isActive ? 'text-[#C89B45]' : 'text-gray-700 hover:text-[#C89B45]'}
                                                    `
                                                }
                                            >
                                                Login
                                                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C89B45] transform origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100`}></span>
                                            </NavLink>
                                        );
                                    }

                                    return (
                                        <NavLink
                                            key={link.path}
                                            to={link.path}
                                            className={({ isActive }) =>
                                                `text-[14px] font-bold uppercase tracking-wide transition-all duration-300 relative group py-2
                                                ${isActive ? 'text-[#C89B45]' : 'text-gray-700 hover:text-[#C89B45]'}
                                                `
                                            }
                                        >
                                            {link.name}
                                            <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C89B45] transform origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100`}></span>
                                        </NavLink>
                                    );
                                })}
                            </nav>

                            {/* Right Actions (Desktop) */}
                            <div className="hidden md:flex items-center gap-3">
                                <button
                                    onClick={() => setIsSearchOpen(true)}
                                    className="text-gray-600 hover:text-[#C89B45] transition-colors p-2 rounded-full hover:bg-gray-100"
                                >
                                    <Search size={20} />
                                </button>

                                <a href="tel:+919866375275" className="flex items-center justify-center w-10 h-10 rounded-full bg-[#fae8c8] text-[#C89B45] hover:scale-110 transition-transform">
                                    <Phone size={18} />
                                </a>
                                <a href="https://wa.me/919866375275" className="flex items-center justify-center w-10 h-10 rounded-full bg-[#dcfce7] text-[#22c55e] hover:scale-110 transition-transform">
                                    <MessageCircle size={18} />
                                </a>

                                <button
                                    onClick={toggleLanguage}
                                    className="h-10 px-4 rounded-full border border-gray-200 bg-gray-50 text-gray-700 text-sm font-bold hover:border-[#C89B45] hover:text-[#C89B45] transition-all flex items-center justify-center min-w-[80px]"
                                >
                                    {language === 'en' ? 'తెలుగు' : 'ENG'}
                                </button>

                                <Link to="/sell">
                                    <Button className="bg-gradient-to-r from-[#C89B45] to-[#B2873E] text-white hover:shadow-gold font-bold px-6 py-2.5 rounded-lg uppercase tracking-wider transform hover:-translate-y-0.5 transition-all shadow-md animate-pulse">
                                        {t('header.sellNow')}
                                    </Button>
                                </Link>
                            </div>

                            {/* Mobile Actions & Menu Trigger */}
                            <div className="flex items-center gap-3 xl:hidden">
                                {/* Mobile Search Trigger */}
                                <button
                                    onClick={() => setIsSearchOpen(true)}
                                    className="p-2 text-gray-600 hover:text-[#C89B45]"
                                >
                                    <Search size={22} />
                                </button>

                                {/* Mobile Call Button (Visible) */}
                                <a href="tel:+919866375275" className="flex items-center justify-center w-9 h-9 rounded-full bg-[#fae8c8] text-[#C89B45]">
                                    <Phone size={18} />
                                </a>

                                <button className="p-2 text-gray-800 hover:text-[#C89B45] transition-colors -mr-2" onClick={() => setIsMenuOpen(true)}>
                                    <Menu size={28} />
                                </button>
                            </div>
                        </>
                    )}
                </div>

                {/* User Welcome Bar */}
                {user && (
                    <div className="w-full bg-[#FDF8F0] border-t border-[#C89B45]/20 py-2 px-6 md:px-10 flex justify-end items-center gap-4 animate-fade-in">
                        <span className="text-sm font-medium text-gray-600">
                            Welcome, <span className="font-bold text-[#C89B45]">{user.name}</span>
                        </span>
                        <button
                            onClick={handleLogout}
                            className="text-xs font-bold text-gray-400 hover:text-red-500 uppercase tracking-wider transition-colors"
                        >
                            Sign Out
                        </button>
                    </div>
                )}
            </header>

            {/* Spacer for fixed header - Adjusted height if user bar is present */}
            <div className={`${isScrolled ? 'h-20' : 'h-24'} ${user ? 'mb-10' : ''}`} style={{ backgroundColor: '#ffffff' }}></div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-[60] z-50">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
                        onClick={() => setIsMenuOpen(false)}
                    ></div>

                    {/* Slide-over Menu */}
                    <div className="absolute right-0 top-0 bottom-0 w-[300px] bg-white shadow-2xl animate-slide-in-right flex flex-col font-body">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <span className="font-heading font-bold text-xl text-gray-900">MENU</span>
                            <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-gray-100 rounded-full text-gray-500 hover:text-gray-900 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <nav className="flex-1 overflow-y-auto p-6 space-y-2">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `block px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wide transition-all
                                        ${isActive
                                            ? 'bg-[#C89B45]/10 text-[#C89B45] border border-[#C89B45]/20'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}

                            <div className="my-6 border-t border-gray-100"></div>

                            <div className="space-y-4">
                                <Link to="/buy" onClick={() => setIsMenuOpen(false)}>
                                    <Button className="w-full bg-[#111827] text-white hover:bg-black font-bold py-3 uppercase tracking-wider shadow-md mb-3 border border-gray-800">
                                        {t('header.buy')}
                                    </Button>
                                </Link>

                                <Link to="/sell" onClick={() => setIsMenuOpen(false)}>
                                    <Button className="w-full bg-[#C89B45] text-white hover:bg-[#B2873E] font-bold py-3 uppercase tracking-wider shadow-md">
                                        {t('header.sellNow')}
                                    </Button>
                                </Link>

                                <div className="grid grid-cols-2 gap-3">
                                    <a href="tel:+919866375275" className="flex flex-col items-center justify-center gap-2 p-3 bg-[#fae8c8] text-[#C89B45] rounded-xl font-bold text-xs hover:bg-[#f5d085] transition-all">
                                        <Phone size={18} /> CALL
                                    </a>
                                    <a href="https://wa.me/919866375275" className="flex flex-col items-center justify-center gap-2 p-3 bg-[#dcfce7] text-[#16a34a] rounded-xl font-bold text-xs hover:bg-[#bbf7d0] transition-all">
                                        <MessageCircle size={18} /> WHATSAPP
                                    </a>
                                </div>

                                <button onClick={() => { toggleLanguage(); setIsMenuOpen(false) }} className="w-full py-3 text-center text-gray-600 text-xs font-bold border border-gray-200 rounded-xl hover:border-[#C89B45] hover:text-[#C89B45] uppercase tracking-wider transition-all">
                                    {language === 'en' ? 'SWITCH TO TELUGU' : 'SWITCH TO ENGLISH'}
                                </button>
                            </div>
                        </nav>
                    </div>
                </div>
            )}
        </>
    );
}
