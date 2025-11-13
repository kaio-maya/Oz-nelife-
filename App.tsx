
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import Home from './pages/public/Home';
import OzoneTherapy from './pages/public/OzoneTherapy';
import Services from './pages/public/Services';
import Products from './pages/public/Products';
import Contact from './pages/public/Contact';
import Dashboard from './pages/admin/Dashboard';
import ManageServices from './pages/admin/ManageServices';
import ManageProducts from './pages/admin/ManageProducts';
import ManageAppointments from './pages/admin/ManageAppointments';
import { useMockData } from './hooks/useMockData';
import { AnimatePresence, motion } from 'framer-motion';

export type Page = 'home' | 'ozonetherapy' | 'services' | 'products' | 'contact' | 'dashboard' | 'manage-services' | 'manage-products' | 'manage-appointments';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('home');
    const [isAdminView, setIsAdminView] = useState(false);
    const mockData = useMockData();
    
    // FIX: Moved handleSetPage and toggleView function definitions before their use in the component to resolve "Cannot find name" errors.
    const handleSetPage = (page: Page) => {
        window.scrollTo(0, 0);
        setCurrentPage(page);
    }
    
    const toggleView = () => {
        setIsAdminView(prev => {
            if (!prev) {
                handleSetPage('dashboard');
            } else {
                handleSetPage('home');
            }
            return !prev;
        });
    }

    const renderPage = () => {
        const key = isAdminView ? `admin-${currentPage}` : `public-${currentPage}`;
        let component;
        switch (currentPage) {
            case 'home': component = <Home setCurrentPage={setCurrentPage} />; break;
            case 'ozonetherapy': component = <OzoneTherapy />; break;
            case 'services': component = <Services services={mockData.services} />; break;
            case 'products': component = <Products products={mockData.products} />; break;
            case 'contact': component = <Contact />; break;
            case 'dashboard': component = <Dashboard {...mockData} />; break;
            case 'manage-services': component = <ManageServices {...mockData} />; break;
            case 'manage-products': component = <ManageProducts {...mockData} />; break;
            case 'manage-appointments': component = <ManageAppointments {...mockData} />; break;
            default: component = <Home setCurrentPage={setCurrentPage} />;
        }

        return (
            <AnimatePresence mode="wait">
                <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    {component}
                </motion.div>
            </AnimatePresence>
        );
    };

    return (
        <div className="bg-gray-50 min-h-screen flex flex-col font-sans text-gray-800">
            <Header currentPage={currentPage} setCurrentPage={handleSetPage} isAdminView={isAdminView} toggleView={toggleView} />
            <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
                {renderPage()}
            </main>
            <Footer setCurrentPage={handleSetPage} />
        </div>
    );
};

export default App;