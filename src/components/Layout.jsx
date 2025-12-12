import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ChatBot from './ChatBot';

export default function Layout() {
    return (
        <div className="flex flex-col min-h-screen font-body text-gray-800 bg-white">
            <Header />
            <main className="flex-grow">
                <Outlet />
            </main>
            <ChatBot />
            <Footer />
        </div>
    );
}
