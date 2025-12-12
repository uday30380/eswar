import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, Loader2, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';
import { Button } from '../components/ui/Button';
import { auth } from '../firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

// Step Constants
const VIEW_USER = 'user';
const VIEW_ADMIN = 'admin';

export default function Login() {
    const navigate = useNavigate();

    // State
    const [view, setView] = useState(VIEW_USER);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Admin Credentials
    const ADMIN_EMAIL = 'vsrrao23@gmail.com';
    const ADMIN_PASS = '9866375275';

    const handleGoogleLogin = async () => {
        setLoading(true);
        setError('');
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            // const user = result.user;
            // Success User Login
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userRole', 'user');
            localStorage.setItem('userName', result.user.displayName);
            localStorage.setItem('userPhoto', result.user.photoURL);
            navigate('/account');
        } catch (err) {
            console.error(err);
            setError(err.message || 'Failed to sign in with Google');
        } finally {
            setLoading(false);
        }
    };

    const handleAdminLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Simulate Network Delay
        await new Promise(resolve => setTimeout(resolve, 800));

        if (email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASS) {
            // Success Admin Login
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('isAdmin', 'true');
            localStorage.setItem('userRole', 'admin');
            navigate('/admin');
        } else {
            setError('Invalid admin credentials');
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-[#F0F2F5] flex items-center justify-center pt-24 pb-12 px-4 font-sans relative">
            <Link to="/" className="absolute top-6 left-6 md:top-10 md:left-10 flex items-center gap-2 text-gray-500 hover:text-[#C89B45] transition-colors font-bold text-sm bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 hover:border-[#C89B45] shadow-sm">
                <ArrowLeft size={18} /> Back to Home
            </Link>

            <SEO title="Login - Eswar Gold & Silver" />

            <div className="bg-white max-w-md w-full rounded-3xl shadow-2xl border border-white/50 overflow-hidden relative">

                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full blur-3xl -z-10 translate-x-10 -translate-y-10"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-400/10 rounded-full blur-3xl -z-10 -translate-x-10 translate-y-10"></div>

                {/* Header Section */}
                <div className="bg-[#1a1a1a] p-6 md:p-8 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#C89B45]/20 to-transparent"></div>

                    {/* Icon Animation */}
                    <div className="relative z-10 w-16 h-16 md:w-20 md:h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md border border-white/10 shadow-inner">
                        {view === VIEW_ADMIN ? (
                            <ShieldCheck className="text-[#C89B45]" size={32} />
                        ) : (
                            // Google G Logo or Lock
                            <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                        )}
                    </div>

                    <h1 className="text-2xl md:text-3xl font-heading font-bold text-white relative z-10 tracking-tight">
                        {view === VIEW_ADMIN ? 'Admin Access' : 'Welcome'}
                    </h1>
                    <p className="text-gray-400 text-xs md:text-sm mt-2 relative z-10 font-medium">
                        {view === VIEW_ADMIN ? 'Secure login for administrators' : 'Sign in to manage your gold & silver'}
                    </p>
                </div>

                <div className="p-6 md:p-8 space-y-6">

                    {/* VIEW: USER (GOOGLE LOGIN) */}
                    {view === VIEW_USER && (
                        <div className="space-y-6 animate-fade-in-up">
                            <button
                                onClick={handleGoogleLogin}
                                disabled={loading}
                                className="w-full bg-white border border-gray-200 hover:border-gray-300 text-gray-700 font-bold py-3 md:py-4 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-3 text-base md:text-lg group"
                            >
                                {loading ? (
                                    <Loader2 size={24} className="animate-spin text-[#C89B45]" />
                                ) : (
                                    <>
                                        <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24">
                                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                        </svg>
                                        <span>Continue with Google</span>
                                    </>
                                )}
                            </button>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-200"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">Administrator?</span>
                                </div>
                            </div>

                            <button
                                onClick={() => setView(VIEW_ADMIN)}
                                className="w-full text-center text-sm font-bold text-[#C89B45] hover:text-[#b08738] hover:underline"
                            >
                                Login with Admin Password
                            </button>
                        </div>
                    )}

                    {/* VIEW: ADMIN (EMAIL/PASS) */}
                    {view === VIEW_ADMIN && (
                        <form onSubmit={handleAdminLogin} className="space-y-4 animate-fade-in-up">
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Email</label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#C89B45] transition-colors">
                                            <Mail size={20} />
                                        </div>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="admin@example.com"
                                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#C89B45] focus:ring-4 focus:ring-[#C89B45]/10 transition-all font-semibold text-gray-900 outline-none"
                                            required
                                            autoFocus
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Password</label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#C89B45] transition-colors">
                                            <Lock size={20} />
                                        </div>
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#C89B45] focus:ring-4 focus:ring-[#C89B45]/10 transition-all font-semibold text-gray-900 outline-none"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {error && (
                                <div className="bg-red-50 text-red-600 text-sm py-3 px-4 rounded-xl font-medium border border-red-100 flex items-center gap-2 animate-shake">
                                    <span className="text-lg">⚠️</span> {error}
                                </div>
                            )}

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-[#C29D59] to-[#D4AF37] hover:shadow-lg hover:shadow-orange-500/20 text-white font-bold py-4 rounded-xl uppercase tracking-wider transform transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-lg"
                            >
                                {loading ? (
                                    <Loader2 size={24} className="animate-spin" />
                                ) : (
                                    <>
                                        Secure Login <ArrowRight size={20} />
                                    </>
                                )}
                            </Button>

                            <button
                                type="button"
                                onClick={() => setView(VIEW_USER)}
                                className="w-full text-center text-sm text-gray-400 hover:text-gray-600 mt-2"
                            >
                                Back to User Login
                            </button>
                        </form>
                    )}

                    {view === VIEW_USER && (
                        <p className="text-center text-xs text-gray-400 leading-relaxed px-4">
                            By continuing, you verify that you are 18+ years old and agree to our <span className="underline cursor-pointer hover:text-gray-600">Terms</span> & <span className="underline cursor-pointer hover:text-gray-600">Privacy Policy</span>.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
