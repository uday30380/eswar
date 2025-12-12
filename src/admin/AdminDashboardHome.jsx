import { Users, CheckCircle, Clock, TrendingUp, MoreVertical } from 'lucide-react';

export default function AdminDashboardHome() {
    const stats = [
        { title: 'Total Leads', value: '124', icon: <Users size={24} />, color: 'bg-blue-600' },
        { title: 'Completed', value: '86', icon: <CheckCircle size={24} />, color: 'bg-green-600' },
        { title: 'Pending', value: '38', icon: <Clock size={24} />, color: 'bg-orange-500' },
        { title: 'Today', value: '12', icon: <TrendingUp size={24} />, color: 'bg-[#C89B45]' },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5 hover:shadow-md transition-shadow">
                        <div className={`${stat.color} text-white p-4 rounded-xl shadow-lg shadow-gray-200`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">{stat.title}</p>
                            <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Recent Leads */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                        <h3 className="font-heading font-bold text-lg text-gray-900">Recent Leads</h3>
                        <button className="text-[#C89B45] text-sm font-bold hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-xs text-gray-500 uppercase">
                                    <th className="px-6 py-4 font-bold rounded-tl-lg">Customer</th>
                                    <th className="px-6 py-4 font-bold">Item Type</th>
                                    <th className="px-6 py-4 font-bold">Weight</th>
                                    <th className="px-6 py-4 font-bold">Status</th>
                                    <th className="px-6 py-4 font-bold rounded-tr-lg">Action</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">CN</div>
                                                Customer {i}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">Gold Jewellery</td>
                                        <td className="px-6 py-4 text-gray-600">24.5g</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">
                                                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                                                Pending
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-400">
                                            <button className="hover:text-gray-600"><MoreVertical size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Today's Appointments */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-heading font-bold text-lg mb-6 text-gray-900">Today's Schedule</h3>
                    <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-100">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="relative pl-10">
                                <div className="absolute left-2.5 top-1.5 w-3 h-3 bg-[#C89B45] rounded-full ring-4 ring-white"></div>
                                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 hover:border-[#C89B45]/30 transition-colors group cursor-pointer">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-bold text-[#C89B45]">10:30 AM</span>
                                        <span className="bg-white px-2 py-0.5 rounded text-[10px] font-bold text-gray-400 border border-gray-100">HOME VISIT</span>
                                    </div>
                                    <p className="font-bold text-gray-900 text-sm group-hover:text-[#C89B45] transition-colors">Pickup @ MVP Colony</p>
                                    <p className="text-xs text-gray-500 mt-1">9876543210</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
