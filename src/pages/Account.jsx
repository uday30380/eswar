import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, LogOut, ShieldCheck, Coins, Award } from 'lucide-react';
import SEO from '../components/SEO';
import { Button } from '../components/ui/Button';

export default function Account() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
        const name = localStorage.getItem('userName');
        const role = localStorage.getItem('userRole');
        const photo = localStorage.getItem('userPhoto');

        if (isAuthenticated && name) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUser({ name, role, photo });
        }
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = '/login';
    };

    if (user) {
        return (
            <div className="min-h-screen bg-[#F0F2F5] pt-28 pb-12 px-4 font-sans text-gray-800">
                <SEO title="My Dashboard - Eswar Gold & Silver" />

                <div className="max-w-4xl mx-auto space-y-6">

                    {/* Profile Header */}
                    <div className="bg-white rounded-3xl shadow-sm p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 animate-fade-in-up">
                        <div className="w-24 h-24 rounded-full bg-[#C89B45]/10 border-2 border-[#C89B45] flex items-center justify-center p-1">
                            {user.photo ? (
                                <img src={user.photo} alt={user.name} className="w-full h-full rounded-full object-cover" />
                            ) : (
                                <User size={40} className="text-[#C89B45]" />
                            )}
                        </div>
                        <div className="text-center md:text-left flex-1">
                            <h1 className="text-3xl font-heading font-bold text-gray-900 mb-1">
                                {user.name}
                            </h1>
                            <p className="text-gray-500 font-medium flex items-center justify-center md:justify-start gap-2">
                                {user.role === 'admin' ? (
                                    <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
                                        <ShieldCheck size={12} /> ADMIN ACCOUNT
                                    </span>
                                ) : (
                                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
                                        <User size={12} /> VERIFIED MEMBER
                                    </span>
                                )}
                            </p>
                        </div>
                        <Button
                            onClick={handleLogout}
                            className="bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors"
                        >
                            <LogOut size={18} /> Sign Out
                        </Button>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up delay-100">
                        {/* Card 1: Loyalty */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-yellow-50 text-[#C89B45] rounded-xl">
                                    <Award size={24} />
                                </div>
                                <h3 className="font-bold text-gray-500 uppercase tracking-wider text-xs">Loyalty Points</h3>
                            </div>
                            <p className="text-4xl font-heading font-bold text-gray-900">0</p>
                            <p className="text-xs text-green-600 font-bold mt-2">+0 this month</p>
                        </div>

                        {/* Card 2: Orders */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                                    <Coins size={24} />
                                </div>
                                <h3 className="font-bold text-gray-500 uppercase tracking-wider text-xs">Total Orders</h3>
                            </div>
                            <p className="text-4xl font-heading font-bold text-gray-900">0</p>
                            <p className="text-xs text-gray-400 font-bold mt-2">View History</p>
                        </div>

                        {/* Card 3: Action */}
                        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#333] p-6 rounded-2xl shadow-sm text-white flex flex-col justify-between">
                            <div>
                                <h3 className="font-bold text-white/80 uppercase tracking-wider text-xs mb-2">Instant Quote</h3>
                                <p className="text-lg font-heading font-medium">Sell your gold instantly.</p>
                            </div>
                            <Link to="/sell" className="mt-4">
                                <Button className="w-full bg-[#C89B45] hover:bg-[#b08738] text-white py-2 rounded-lg font-bold text-sm">
                                    Get Quote Now
                                </Button>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center pt-20 pb-12 px-4">
            <SEO title="My Account - Eswar Gold & Silver" />

            <div className="bg-white max-w-lg w-full rounded-2xl shadow-sm border border-gray-100 p-12 text-center animate-fade-in-up">
                <div className="w-20 h-20 bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                    <User size={40} strokeWidth={1.5} />
                </div>

                <h1 className="text-2xl font-heading font-bold text-[#0b1120] mb-3 uppercase tracking-wide">
                    Login Required
                </h1>

                <p className="text-gray-500 mb-8 max-w-sm mx-auto leading-relaxed">
                    Please login to view your loyalty points and rewards.
                </p>

                <Link to="/login">
                    <Button className="bg-[#1a1a1a] text-white hover:bg-black px-8 py-2.5 rounded-lg font-bold uppercase tracking-wider text-sm transition-transform hover:-translate-y-0.5">
                        Login
                    </Button>
                </Link>
            </div>
        </div>
    );
}
