
import React from 'react';
import { Service } from '../../types';
import { Card, CardContent } from '../../components/ui/Card';
import { motion } from 'framer-motion';

interface ServicesProps {
    services: Service[];
}

const Services: React.FC<ServicesProps> = ({ services }) => {
    
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
        },
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Nossos Serviços</h1>
                <p className="mt-4 text-lg text-gray-600">Conheça os tratamentos que oferecemos para cuidar da sua saúde e bem-estar.</p>
            </div>
            {services.length > 0 ? (
                <motion.div 
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {services.map(service => (
                        <motion.div key={service.id} variants={itemVariants}>
                            <Card className="h-full flex flex-col">
                                <img src={service.image} alt={service.name} className="w-full h-48 object-cover" />
                                <CardContent className="flex-grow">
                                    <h2 className="text-xl font-semibold text-gray-800">{service.name}</h2>
                                    <p className="mt-2 text-gray-600">{service.description}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            ) : (
                <p className="text-center text-gray-500">Nenhum serviço disponível no momento.</p>
            )}
        </div>
    );
};

export default Services;
