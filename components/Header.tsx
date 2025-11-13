
import React, { useState } from 'react';
import { Page } from '../App';
import { AnimatePresence, motion } from 'framer-motion';
import { MenuIcon, XIcon, SunIcon, UserCheckIcon } from './icons/Icons';

interface HeaderProps {
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
    isAdminView: boolean;
    toggleView: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage, isAdminView, toggleView }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const publicNavLinks = [
        { page: 'home' as Page, label: 'Home' },
        { page: 'ozonetherapy' as Page, label: 'Ozônioterapia' },
        { page: 'services' as Page, label: 'Serviços' },
        { page: 'products' as Page, label: 'Produtos' },
        { page: 'contact' as Page, label: 'Contato' },
    ];
    
    const adminNavLinks = [
        { page: 'dashboard' as Page, label: 'Dashboard' },
        { page: 'manage-services' as Page, label: 'Serviços' },
        { page: 'manage-products' as Page, label: 'Produtos' },
        { page: 'manage-appointments' as Page, label: 'Agendamentos' },
    ];
    
    const navLinks = isAdminView ? adminNavLinks : publicNavLinks;

    const NavLink: React.FC<{ page: Page; label: string }> = ({ page, label }) => (
        <button
            onClick={() => {
                setCurrentPage(page);
                setIsMenuOpen(false);
            }}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                currentPage === page
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:bg-primary-50 hover:text-primary-600'
            }`}
        >
            {label}
        </button>
    );

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                         <SunIcon className="h-8 w-8 text-primary-600" />
                         <span className="ml-2 text-xl font-bold text-gray-800">Ozonelife</span>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navLinks.map(link => (
                                <NavLink key={link.page} {...link} />
                            ))}
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <button 
                            onClick={toggleView}
                            className="p-2 rounded-full text-gray-500 hover:text-primary-600 hover:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                            title={isAdminView ? "Sair da Visão Admin" : "Entrar na Visão Admin"}
                        >
                           <UserCheckIcon className="h-6 w-6"/>
                        </button>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-primary-600 hover:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                        >
                            {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navLinks.map(link => (
                                <NavLink key={link.page} {...link} />
                            ))}
                            <button 
                                onClick={() => { toggleView(); setIsMenuOpen(false); }}
                                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-primary-50 hover:text-primary-600 flex items-center"
                            >
                                <UserCheckIcon className="h-5 w-5 mr-2"/>
                                {isAdminView ? "Sair da Visão Admin" : "Entrar na Visão Admin"}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
