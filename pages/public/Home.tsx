
import React from 'react';
import { Page } from '../../App';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
// FIX: Added UsersIcon to the import to resolve "Cannot find name" error.
import { ChevronRightIcon, SunIcon, HeartPulseIcon, UsersIcon } from '../../components/icons/Icons';
import { motion } from 'framer-motion';

interface HomeProps {
    setCurrentPage: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ setCurrentPage }) => {
    return (
        <div className="space-y-16 md:space-y-24">
            {/* Hero Section */}
            <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center"
            >
                <div 
                    className="bg-cover bg-center rounded-2xl py-20 px-6 md:py-32" 
                    style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://picsum.photos/seed/hero/1200/600')" }}
                >
                    <div className="max-w-3xl mx-auto">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
                            Bem-vindo à Ozonelife
                        </h1>
                        <p className="mt-4 text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
                            Sua jornada para uma vida mais saudável e equilibrada começa aqui. Descubra o poder da ozônioterapia.
                        </p>
                        <div className="mt-8 flex justify-center gap-4">
                            <Button size="lg" onClick={() => setCurrentPage('services')}>
                                Nossos Serviços <ChevronRightIcon className="ml-2 h-5 w-5" />
                            </Button>
                            <Button size="lg" variant="secondary" onClick={() => setCurrentPage('contact')}>
                                Agende uma Consulta
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* About Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Terapia Integrativa para o seu Bem-Estar
                    </h2>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Na Ozonelife, utilizamos a ozônioterapia como uma poderosa ferramenta terapêutica para tratar diversas condições, aliviar dores e melhorar sua qualidade de vida de forma natural e segura.
                    </p>
                </div>
            </motion.section>

            {/* Features Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card className="text-center">
                        <CardContent className="flex flex-col items-center">
                            <div className="bg-primary-100 p-4 rounded-full mb-4">
                               <HeartPulseIcon className="h-8 w-8 text-primary-600"/>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800">Saúde e Vitalidade</h3>
                            <p className="mt-2 text-gray-600">
                                Fortaleça seu sistema imunológico e aumente sua energia com tratamentos personalizados.
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="text-center">
                        <CardContent className="flex flex-col items-center">
                            <div className="bg-primary-100 p-4 rounded-full mb-4">
                                <SunIcon className="h-8 w-8 text-primary-600"/>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800">Tecnologia Avançada</h3>
                            <p className="mt-2 text-gray-600">
                                Utilizamos equipamentos modernos e técnicas seguras para garantir os melhores resultados.
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="text-center">
                        <CardContent className="flex flex-col items-center">
                            <div className="bg-primary-100 p-4 rounded-full mb-4">
                                <UsersIcon className="h-8 w-8 text-primary-600"/>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800">Atendimento Humanizado</h3>
                            <p className="mt-2 text-gray-600">
                                Cuidamos de cada paciente com atenção e carinho, focando em suas necessidades individuais.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </motion.section>
        </div>
    );
};

export default Home;