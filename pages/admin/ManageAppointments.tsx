import React, { useState, useEffect } from 'react';
import { Appointment, Service, AppointmentStatus } from '../../types';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Dialog } from '../../components/ui/Dialog';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Select } from '../../components/ui/Select';
import { PlusIcon, EditIcon, TrashIcon } from '../../components/icons/Icons';

type FormState = Omit<Appointment, 'id'> | Appointment;

interface ManageAppointmentsProps {
    appointments: Appointment[];
    services: Service[];
    addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
    updateAppointment: (appointment: Appointment) => void;
    deleteAppointment: (id: string) => void;
}

const AppointmentForm: React.FC<{
    appointment: FormState | null;
    services: Service[];
    onSave: (appointment: FormState) => void;
    onClose: () => void;
}> = ({ appointment, services, onSave, onClose }) => {
    const [formData, setFormData] = useState<Partial<FormState>>({});

    useEffect(() => {
        if (appointment) {
            setFormData(appointment);
        } else {
            setFormData({
                patientName: '',
                dateTime: '',
                serviceId: '',
                contact: '',
                notes: '',
                status: AppointmentStatus.Pending,
            });
        }
    }, [appointment]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData as FormState);
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Nome do Paciente" name="patientName" value={formData.patientName || ''} onChange={handleChange} required />
            <Input label="Data e Hora" name="dateTime" type="datetime-local" value={formData.dateTime || ''} onChange={handleChange} required />
            <Select label="Serviço" name="serviceId" value={formData.serviceId || ''} onChange={handleChange} required>
                <option value="" disabled>Selecione um serviço</option>
                {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </Select>
            <Input label="Contato" name="contact" value={formData.contact || ''} onChange={handleChange} required />
            <Select label="Status" name="status" value={formData.status || ''} onChange={handleChange} required>
                {Object.values(AppointmentStatus).map(status => (
                    <option key={status} value={status}>{status}</option>
                ))}
            </Select>
            <Textarea label="Observações" name="notes" value={formData.notes || ''} onChange={handleChange} rows={3} />
            <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
                <Button type="submit">Salvar</Button>
            </div>
        </form>
    );
};


const ManageAppointments: React.FC<ManageAppointmentsProps> = ({ appointments, services, addAppointment, updateAppointment, deleteAppointment }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
    const [statusFilter, setStatusFilter] = useState<'all' | AppointmentStatus>('all');

    const handleOpenModal = (appointment: Appointment | null = null) => {
        setEditingAppointment(appointment);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingAppointment(null);
    };

    const handleSave = (appointment: FormState) => {
        if ('id' in appointment) {
            updateAppointment(appointment as Appointment);
        } else {
            addAppointment(appointment);
        }
    };
    
    const getStatusColor = (status: AppointmentStatus) => {
        switch (status) {
            case AppointmentStatus.Confirmed: return 'bg-green-100 text-green-800';
            case AppointmentStatus.Pending: return 'bg-yellow-100 text-yellow-800';
            case AppointmentStatus.Cancelled: return 'bg-red-100 text-red-800';
            case AppointmentStatus.Completed: return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const filteredAppointments = appointments.filter(appointment => {
        if (statusFilter === 'all') {
            return true;
        }
        return appointment.status === statusFilter;
    });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Gerenciar Agendamentos</h1>
                <Button onClick={() => handleOpenModal()}>
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Novo Agendamento
                </Button>
            </div>

            <div className="flex justify-start">
                <div className="w-full md:w-1/4">
                    <Select
                        id="statusFilter"
                        label="Filtrar por status"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as 'all' | AppointmentStatus)}
                    >
                        <option value="all">Todos</option>
                        {Object.values(AppointmentStatus).map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </Select>
                </div>
            </div>

            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                             <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paciente</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data e Hora</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Serviço</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredAppointments.map(appointment => (
                                    <tr key={appointment.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{appointment.patientName}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(appointment.dateTime).toLocaleString('pt-BR')}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{services.find(s => s.id === appointment.serviceId)?.name || 'N/A'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(appointment.status)}`}>
                                                {appointment.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                            <Button size="icon" variant="ghost" onClick={() => handleOpenModal(appointment)}>
                                                <EditIcon className="h-5 w-5" />
                                            </Button>
                                            <Button size="icon" variant="ghost" className="text-red-600 hover:bg-red-50" onClick={() => deleteAppointment(appointment.id)}>
                                                <TrashIcon className="h-5 w-5" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            <Dialog isOpen={isModalOpen} onClose={handleCloseModal} title={editingAppointment ? 'Editar Agendamento' : 'Novo Agendamento'}>
                <AppointmentForm appointment={editingAppointment} services={services} onSave={handleSave} onClose={handleCloseModal} />
            </Dialog>
        </div>
    );
};

export default ManageAppointments;