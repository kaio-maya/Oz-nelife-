
import React from 'react';
import { CONTACT_INFO } from '../../constants';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from '../../components/icons/Icons';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
    return (
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Entre em Contato</h1>
                <p className="mt-4 text-lg text-gray-600">Estamos aqui para ajudar. Agende sua consulta ou tire suas dúvidas.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-8"
                >
                    <Card>
                        <CardContent>
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Informações de Contato</h2>
                            <ul className="space-y-4 text-gray-700">
                                <li className="flex items-start">
                                    <MapPinIcon className="h-6 w-6 mt-1 mr-4 shrink-0 text-primary-600" />
                                    <div>
                                        <h3 className="font-semibold">Endereço</h3>
                                        <p>{CONTACT_INFO.address}</p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <PhoneIcon className="h-6 w-6 mt-1 mr-4 shrink-0 text-primary-600" />
                                    <div>
                                        <h3 className="font-semibold">Telefone / WhatsApp</h3>
                                        <a href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 transition">{CONTACT_INFO.phone}</a>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <MailIcon className="h-6 w-6 mt-1 mr-4 shrink-0 text-primary-600" />
                                    <div>
                                        <h3 className="font-semibold">Email</h3>
                                        <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary-600 transition break-all">{CONTACT_INFO.email}</a>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <ClockIcon className="h-6 w-6 mt-1 mr-4 shrink-0 text-primary-600" />
                                    <div>
                                        <h3 className="font-semibold">Horário de Funcionamento</h3>
                                        <p>{CONTACT_INFO.hours}</p>
                                    </div>
                                </li>
                            </ul>
                        </CardContent>
                    </Card>

                    <Card>
                         <div className="aspect-w-16 aspect-h-9">
                             <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.1384077651817!2d-48.3283256852033!3d-10.22634399262529!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x933b3137b2502801%3A0x63776e73684a0d8d!2sARSO%2041!5e0!3m2!1sen!2sbr!4v1691512968603!5m2!1sen!2sbr"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="rounded-b-xl"
                            ></iframe>
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <Card>
                        <CardContent>
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Envie uma Mensagem</h2>
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <Input label="Seu Nome" id="name" type="text" placeholder="Nome Completo" required />
                                <Input label="Seu Email" id="email" type="email" placeholder="email@exemplo.com" required />
                                <Input label="Seu Telefone" id="phone" type="tel" placeholder="(00) 90000-0000" />
                                <Textarea label="Mensagem" id="message" rows={5} placeholder="Como podemos ajudar?" required />
                                <Button type="submit" className="w-full" size="lg">Enviar Mensagem</Button>
                            </form>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
