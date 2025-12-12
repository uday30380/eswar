import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, Users, Settings, ExternalLink, LogOut, LayoutDashboard } from 'lucide-react';

export default function AdminLayout() {
    const location = useLocation();
    // const { t } = useLanguage();

    const menu = [
        { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
        { name: 'Leads', path: '/admin/leads', icon: <Users size={20} /> },
        { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50 font-body">
            {/* Sidebar */}
            <aside className="w-64 bg-[#0F172A] text-white flex flex-col fixed h-full z-20 transition-all duration-300">
                <div className="p-8 border-b border-white/10 flex items-center gap-4 bg-[#0F172A]">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#C89B45] to-[#B2873E] rounded-xl flex items-center justify-center font-heading font-bold text-white text-sm shadow-lg shadow-orange-500/20">
                        EGS
                    </div>
                    <div>
                        <h1 className="font-heading font-bold text-xl tracking-wide text-white">Admin Panel</h1>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                            <p className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">Live System</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    {menu.map((item) => {
                        const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
                                    ? 'bg-[#C89B45] text-white shadow-lg shadow-orange-900/20 font-bold'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                    }`}
                            >
                                {item.icon}
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <div className="px-4 py-3 mb-2 rounded-xl bg-gray-800/50 flex items-center gap-3 overflow-hidden">
                        <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold">AD</div>
                        <div className="flex-1 min-w-0">
                            <div className="text-sm font-bold truncate">Admin User</div>
                            <div className="text-xs text-gray-500 truncate">admin@eswar.com</div>
                        </div>
                    </div>
                    <button className="flex w-full items-center gap-3 px-4 py-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors text-sm font-bold">
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 ml-64 flex flex-col min-h-screen">
                {/* Top Header */}
                <header className="bg-white sticky top-0 z-10 border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm">
                    <h2 className="text-xl font-heading font-bold text-gray-800">
                        {menu.find(m => m.path === location.pathname)?.name || 'Dashboard'}
                    </h2>

                    <div className="flex items-center gap-4">
                        <Link
                            to="/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="view-site-btn"
                            title="Open Live Site"
                        >
                            <ExternalLink size={16} /> View Site
                        </Link>
                        <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200"></div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-6 md:p-8 max-w-7xl mx-auto w-full animate-fade-in">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
