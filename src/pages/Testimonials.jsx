import { useLanguage } from '../context/LanguageContext';
import { Star, Quote } from 'lucide-react';
import SEO from '../components/SEO';

export default function Testimonials() {
    const { t } = useLanguage();

    const testimonials = [
        {
            id: 1,
            name: "Rajesh Kumar",
            role: "Business Owner",
            item: "Sold Gold Chain",
            content: "I was skeptical at first, but the transparency at Eswar Gold & Silver is unmatched. They checked the purity right in front of me and the payment was instant.",
            location: "Visakhapatnam"
        },
        {
            id: 2,
            name: "Sita Lakshmi",
            role: "Homemaker",
            item: "Sold Old Jewellery",
            content: "Very professional service. The staff is polite and the rates offered were much higher than local pawn shops. Highly recommended!",
            location: "Gajuwaka"
        },
        {
            id: 3,
            name: "Krishna Mohan",
            role: "Software Engineer",
            item: "Sold Silver Articles",
            content: "Excellent experience. The process was quick, digital, and secure. Sold my silver dinner set at a great price.",
            location: "MVP Colony"
        },
        {
            id: 4,
            name: "Anitha Reddy",
            role: "Teacher",
            item: "Sold Coins",
            content: "Best place to sell gold in Vizag. No hidden charges, no melting loss deductions that other shops impose. Very honest.",
            location: "Madhurawada"
        },
        {
            id: 5,
            name: "Venkatesh",
            role: "Retired Govt Employee",
            item: "Sold Gold Ring",
            content: "Respectful and fast. I needed urgent cash and they helped me within 15 minutes. The bank transfer was immediate.",
            location: "Seethammadhara"
        },
        {
            id: 6,
            name: "Priya Darshini",
            role: "Student",
            item: "Sold Ear Rings",
            content: "Safe and secure environment. As a woman, I felt very comfortable visiting their office. Professional setup.",
            location: "Dwaraka Nagar"
        }
    ];

    return (
        <div className="bg-[#F9FAFB] min-h-screen pb-20">
            <SEO title="Customer Reviews - Eswar Gold & Silver" />

            {/* Header */}
            <div className="bg-[#0a0a0a] text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-95"></div>
                <div className="absolute top-0 right-0 p-40 bg-[#C89B45] opacity-5 blur-[120px] rounded-full pointer-events-none"></div>

                <div className="container relative z-10 text-center space-y-4">
                    <span className="text-[#C89B45] font-bold tracking-widest uppercase text-sm animate-fade-in">Testimonials</span>
                    <h1 className="text-4xl md:text-5xl font-heading font-bold animate-fade-in delay-100">{t('home.testimonials')}</h1>
                    <p className="max-w-2xl mx-auto text-gray-400 text-lg animate-fade-in delay-200">See what our trusted customers have to say about their experience.</p>
                </div>
            </div>

            {/* Grid */}
            <div className="container mx-auto px-4 -mt-10 relative z-20 pb-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {testimonials.map((item, idx) => (
                        <div
                            key={item.id}
                            className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group animate-slide-up"
                            style={{ animationDelay: `${idx * 100}ms` }}
                        >
                            <div className="mb-6 text-[#C89B45] flex items-center justify-between">
                                <div className="flex space-x-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={16} fill="currentColor" />
                                    ))}
                                </div>
                                <Quote size={24} className="opacity-20 group-hover:opacity-100 transition-opacity" />
                            </div>

                            <p className="text-gray-600 mb-6 leading-relaxed italic relative z-10">"{item.content}"</p>

                            <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C89B45] to-[#B2873E] text-white flex items-center justify-center font-bold text-lg shadow-md">
                                    {item.name.charAt(0)}
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900">{item.name}</div>
                                    <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">{item.location} • {item.item}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
