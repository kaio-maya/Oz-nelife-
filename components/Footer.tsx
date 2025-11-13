
import React from 'react';
import { Page } from '../App';
import { CONTACT_INFO } from '../constants';
import { PhoneIcon, MailIcon, MapPinIcon, InstagramIcon, ClockIcon } from './icons/Icons';

interface FooterProps {
    setCurrentPage: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="container mx-auto px-4 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* About */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-800">Ozonelife</h3>
                        <p className="text-gray-600">
                            Promovendo saúde e bem-estar através de terapias integrativas com ozônio.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-800">Navegação</h3>
                        <ul className="space-y-2">
                            <li><button onClick={() => setCurrentPage('home')} className="text-gray-600 hover:text-primary-600 transition">Home</button></li>
                            <li><button onClick={() => setCurrentPage('ozonetherapy')} className="text-gray-600 hover:text-primary-600 transition">Ozônioterapia</button></li>
                            <li><button onClick={() => setCurrentPage('services')} className="text-gray-600 hover:text-primary-600 transition">Serviços</button></li>
                            <li><button onClick={() => setCurrentPage('products')} className="text-gray-600 hover:text-primary-600 transition">Produtos</button></li>
                            <li><button onClick={() => setCurrentPage('contact')} className="text-gray-600 hover:text-primary-600 transition">Contato</button></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-800">Contato</h3>
                        <ul className="space-y-3 text-gray-600">
                            <li className="flex items-start">
                                <MapPinIcon className="h-5 w-5 mt-1 mr-3 shrink-0 text-primary-500" />
                                <span>{CONTACT_INFO.address}</span>
                            </li>
                            <li className="flex items-center">
                                <PhoneIcon className="h-5 w-5 mr-3 shrink-0 text-primary-500" />
                                <a href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`} className="hover:text-primary-600 transition">{CONTACT_INFO.phone}</a>
                            </li>
                            <li className="flex items-center">
                                <MailIcon className="h-5 w-5 mr-3 shrink-0 text-primary-500" />
                                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary-600 transition break-all">{CONTACT_INFO.email}</a>
                            </li>
                             <li className="flex items-start">
                                <ClockIcon className="h-5 w-5 mt-1 mr-3 shrink-0 text-primary-500" />
                                <span>{CONTACT_INFO.hours}</span>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-800">Siga-nos</h3>
                        <div className="flex space-x-4">
                            <a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary-600 transition">
                                <InstagramIcon className="h-7 w-7" />
                            </a>
                             <a href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-green-500 transition">
                               <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M18.403 5.633A8.919 8.919 0 0 0 12.053 3c-4.948 0-8.976 4.027-8.976 8.974 0 1.582.413 3.126 1.198 4.488L3 21l4.629-1.224a8.948 8.948 0 0 0 4.424 1.193h.001c4.947 0 8.975-4.027 8.975-8.974 0-2.472-1.004-4.714-2.628-6.368Zm-6.35 13.812h-.001a7.446 7.446 0 0 1-3.798-1.041l-.272-.162-2.824.741.753-2.753-.177-.282a7.44 7.44 0 0 1-1.141-3.971c0-4.102 3.337-7.44 7.44-7.44a7.425 7.425 0 0 1 5.261 2.183 7.425 7.425 0 0 1 2.183 5.26c0 4.103-3.337 7.44-7.44 7.44Zm4.093-5.352c-.225-.113-1.327-.655-1.533-.73-.205-.075-.354-.112-.504.112s-.58.729-.711.879-.262.168-.486.056-.947-.349-1.804-1.113c-.667-.595-1.117-1.329-1.248-1.554s-.014-.346.099-.458c.101-.1.224-.262.336-.393.112-.131.149-.224.224-.374s.038-.281-.019-.393c-.056-.113-.505-1.217-.692-1.666-.181-.435-.366-.377-.504-.383a.906.906 0 0 0-.458.056c-.149.094-.58 0.281-.71 0.563-.131.281-.504.946-.504 2.306s.504 2.671.58 2.869.947 1.448 2.306 2.042c.33.149.588.236.793.301.354.112.676.094.922.056.281-.037.883-.36 1.008-.71.125-.349.125-.654.088-.71s-.15-.168-.225-.282Z" clipRule="evenodd" /></svg>
                             </a>
                        </div>
                    </div>
                </div>

                <div className="mt-8 border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Ozonelife. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
};
