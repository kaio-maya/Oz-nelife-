
import React from 'react';
import { Service, Product, Appointment, AppointmentStatus } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { UsersIcon, PackageIcon, HeartPulseIcon } from '../../components/icons/Icons';
import { motion } from 'framer-motion';

interface DashboardProps {
    services: Service[];
    products: Product[];
    appointments: Appointment[];
}

const StatCard: React.FC<{ title: string; value: number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            {icon}
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
        </CardContent>
    </Card>
);

const Dashboard: React.FC<DashboardProps> = ({ services, products, appointments }) => {
    const pendingAppointments = appointments.filter(a => a.status === AppointmentStatus.Pending).length;
    
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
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
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

            <motion.div 
                className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div variants={itemVariants}>
                    <StatCard 
                        title="Total de Serviços" 
                        value={services.length} 
                        icon={<HeartPulseIcon className="h-5 w-5 text-gray-500" />} 
                    />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <StatCard 
                        title="Total de Produtos" 
                        value={products.length} 
                        icon={<PackageIcon className="h-5 w-5 text-gray-500" />} 
                    />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <StatCard 
                        title="Agendamentos Pendentes" 
                        value={pendingAppointments} 
                        icon={<UsersIcon className="h-5 w-5 text-gray-500" />}
                    />
                </motion.div>
            </motion.div>
            
            <motion.div variants={itemVariants}>
                <Card>
                    <CardHeader>
                        <CardTitle>Próximos Agendamentos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">Paciente</th>
                                        <th scope="col" className="px-6 py-3">Data e Hora</th>
                                        <th scope="col" className="px-6 py-3">Serviço</th>
                                        <th scope="col" className="px-6 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {appointments
                                        .filter(a => new Date(a.dateTime) >= new Date())
                                        .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime())
                                        .slice(0, 5)
                                        .map(appointment => (
                                            <tr key={appointment.id} className="bg-white border-b">
                                                <td className="px-6 py-4 font-medium text-gray-900">{appointment.patientName}</td>
                                                <td className="px-6 py-4">{new Date(appointment.dateTime).toLocaleString('pt-BR')}</td>
                                                <td className="px-6 py-4">{services.find(s => s.id === appointment.serviceId)?.name || 'N/A'}</td>
                                                <td className="px-6 py-4">{appointment.status}</td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
};

export default Dashboard;
