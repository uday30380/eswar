import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';


// Lazy Imports
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Sell = lazy(() => import('./pages/Sell'));
const Buy = lazy(() => import('./pages/Buy'));
const HowItWorks = lazy(() => import('./pages/HowItWorks'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Login = lazy(() => import('./pages/Login'));
const Loyalty = lazy(() => import('./pages/Loyalty'));
const Account = lazy(() => import('./pages/Account'));
const Logo = lazy(() => import('./pages/Logo'));

// Admin Lazy Imports
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const AdminDashboardHome = lazy(() => import('./admin/AdminDashboardHome'));
const AdminLeads = lazy(() => import('./admin/AdminLeads'));
const AdminSettings = lazy(() => import('./admin/AdminSettings'));

function Loading() {
  return (
    <div className="fixed inset-0 bg-[#0F1218] flex flex-col items-center justify-center z-50">
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Spinner Ring */}
        <div className="absolute inset-0 border-4 border-[#C89B45]/20 border-t-[#C89B45] rounded-full animate-spin"></div>

        {/* Logo or Initial */}
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center backdrop-blur-sm">
          <img src="/logo.jpg" alt="Loading" className="w-16 h-16 object-contain opacity-80 animate-pulse" />
        </div>
      </div>
      <p className="mt-6 text-[#C89B45] font-heading font-bold tracking-[0.2em] text-sm animate-pulse">LOADING...</p>
    </div>
  );
}

function ProtectedRoute({ children, role = 'admin' }) {
  const navigate = useNavigate();
  // Check for auth
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const userRole = localStorage.getItem('userRole');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else if (role === 'admin' && userRole !== 'admin') {
      // Redirect non-admins trying to access admin
      navigate('/account');
    } else if (role === 'user' && userRole === 'admin') {
      // Allow admins to access everything or redirect? 
      // For now, let's keep strict roles or just allow access.
      // If admin tries to go to account, maybe let them?
      // Simple logic: if role is specific, check it.
    }
  }, [isAuthenticated, userRole, navigate, role]);

  if (!isAuthenticated) return null;

  if (role === 'admin' && userRole !== 'admin') return null;

  return children;
}

export default function App() {
  // const { language } = useLanguage();

  return (
    <HelmetProvider>
      <BrowserRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            {/* Admin Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={
              <ProtectedRoute role="admin">
                <AdminLayout />
              </ProtectedRoute>
            }>
              <Route index element={<AdminDashboardHome />} />
              <Route path="leads" element={<AdminLeads />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>

            {/* Public Routes */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="sell" element={<Sell />} />
              <Route path="buy" element={<Buy />} />
              <Route path="how-it-works" element={<HowItWorks />} />
              <Route path="loyalty" element={<Loyalty />} />
              <Route path="account" element={
                <ProtectedRoute role="user">
                  <Account />
                </ProtectedRoute>
              } />
              <Route path="faq" element={<FAQ />} />
              <Route path="contact" element={<Contact />} />
              <Route path="testimonials" element={<Testimonials />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
              <Route path="logo" element={<Logo />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}
