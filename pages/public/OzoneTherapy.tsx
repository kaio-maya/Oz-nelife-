
import React from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { motion } from 'framer-motion';

const OzoneTherapy: React.FC = () => {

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
        <div className="max-w-4xl mx-auto space-y-12">
            <motion.div variants={itemVariants}>
                <h1 className="text-4xl font-extrabold text-center text-gray-900 tracking-tight">O que é Ozônioterapia?</h1>
                <p className="mt-4 text-lg text-center text-gray-600">Uma abordagem terapêutica natural com múltiplos benefícios.</p>
            </motion.div>

            <motion.div variants={itemVariants}>
                <img src="https://picsum.photos/seed/ozone/800/400" alt="Equipamento de Ozônioterapia" className="rounded-lg shadow-lg w-full" />
            </motion.div>

            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8 prose prose-lg max-w-none prose-p:text-gray-700 prose-headings:text-primary-700">
                <motion.p variants={itemVariants}>
                    A Ozonioterapia é uma prática terapêutica que utiliza o ozônio medicinal — uma mistura de oxigênio e ozônio — para tratar uma ampla gama de doenças e condições de saúde. É reconhecida por suas propriedades anti-inflamatórias, antimicrobianas e de modulação do estresse oxidativo.
                </motion.p>
                <motion.p variants={itemVariants}>
                    Ao entrar em contato com o organismo, o ozônio medicinal reage com os fluidos corporais, gerando substâncias que estimulam o sistema imunológico, melhoram a oxigenação dos tecidos e combatem agentes infecciosos como bactérias, vírus e fungos.
                </motion.p>
                
                <motion.h2 variants={itemVariants}>Principais Benefícios</motion.h2>
                <motion.ul variants={itemVariants}>
                    <li>Melhora da circulação sanguínea e oxigenação celular.</li>
                    <li>Ação anti-inflamatória, aliviando dores crônicas.</li>
                    <li>Fortalecimento do sistema imunológico.</li>
                    <li>Efeito bactericida, fungicida e virucida.</li>
                    <li>Aceleração da cicatrização de feridas e lesões.</li>
                    <li>Efeito antioxidante, combatendo radicais livres.</li>
                </motion.ul>

                <motion.h2 variants={itemVariants}>Aplicações Comuns</motion.h2>
                 <motion.p variants={itemVariants}>
                    A versatilidade da Ozonioterapia permite seu uso em diversas áreas da saúde, incluindo:
                </motion.p>
                 <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6 not-prose">
                    <Card>
                        <CardContent>
                            <h3 className="font-semibold text-gray-800">Tratamento da Dor</h3>
                            <p className="text-gray-600 mt-2">Artrite, artrose, hérnia de disco, fibromialgia e dores musculares.</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardContent>
                            <h3 className="font-semibold text-gray-800">Doenças Infecciosas</h3>
                            <p className="text-gray-600 mt-2">Infecções de repetição, hepatites virais, herpes e candidíase.</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardContent>
                            <h3 className="font-semibold text-gray-800">Problemas Circulatórios</h3>
                            <p className="text-gray-600 mt-2">Úlceras diabéticas, varizes e insuficiência venosa.</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardContent>
                            <h3 className="font-semibold text-gray-800">Estética e Dermatologia</h3>
                            <p className="text-gray-600 mt-2">Acne, celulite, rejuvenescimento facial e cicatrização de feridas.</p>
                        </CardContent>
                    </Card>
                </motion.div>
                 <motion.p variants={itemVariants}>
                    Na Ozonelife, cada tratamento é cuidadosamente planejado de acordo com as necessidades individuais de cada paciente, garantindo segurança e eficácia.
                </motion.p>
            </motion.div>
        </div>
    );
};

export default OzoneTherapy;
