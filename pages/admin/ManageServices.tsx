
import React, { useState, useEffect } from 'react';
import { Service } from '../../types';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Dialog } from '../../components/ui/Dialog';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { PlusIcon, EditIcon, TrashIcon } from '../../components/icons/Icons';

type FormState = Omit<Service, 'id'> | Service;

interface ManageServicesProps {
    services: Service[];
    addService: (service: Omit<Service, 'id'>) => void;
    updateService: (service: Service) => void;
    deleteService: (id: string) => void;
}

const ServiceForm: React.FC<{
    service: FormState | null;
    onSave: (service: FormState) => void;
    onClose: () => void;
}> = ({ service, onSave, onClose }) => {
    const [formData, setFormData] = useState<Partial<FormState>>({});
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    useEffect(() => {
        if (service) {
            setFormData(service);
            setImagePreview(service.image || null);
        } else {
            setFormData({ name: '', description: '', image: '', order: 0 });
            setImagePreview(null);
        }
    }, [service]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'order' ? parseInt(value) || 0 : value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                setFormData(prev => ({ ...prev, image: result }));
                setImagePreview(result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData as FormState);
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Nome do Serviço" name="name" value={formData.name || ''} onChange={handleChange} required />
            <Textarea label="Descrição" name="description" value={formData.description || ''} onChange={handleChange} rows={4} required />
            <Input label="Ordem de Exibição" name="order" type="number" value={formData.order || 0} onChange={handleChange} required />
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Imagem</label>
                <input type="file" onChange={handleImageChange} accept="image/*" className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"/>
                {imagePreview && <img src={imagePreview} alt="Preview" className="mt-4 h-32 w-auto rounded-md" />}
            </div>
            <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
                <Button type="submit">Salvar</Button>
            </div>
        </form>
    );
};

const ManageServices: React.FC<ManageServicesProps> = ({ services, addService, updateService, deleteService }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingService, setEditingService] = useState<Service | null>(null);

    const handleOpenModal = (service: Service | null = null) => {
        setEditingService(service);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingService(null);
    };

    const handleSave = (service: FormState) => {
        if ('id' in service) {
            updateService(service as Service);
        } else {
            addService(service);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Gerenciar Serviços</h1>
                <Button onClick={() => handleOpenModal()}>
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Novo Serviço
                </Button>
            </div>

            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ordem</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descrição</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {services.map(service => (
                                    <tr key={service.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{service.order}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10">
                                                    <img className="h-10 w-10 rounded-full object-cover" src={service.image} alt="" />
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">{service.name}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500 max-w-sm truncate">{service.description}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                            <Button size="icon" variant="ghost" onClick={() => handleOpenModal(service)}>
                                                <EditIcon className="h-5 w-5" />
                                            </Button>
                                            <Button size="icon" variant="ghost" className="text-red-600 hover:bg-red-50" onClick={() => deleteService(service.id)}>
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

            <Dialog isOpen={isModalOpen} onClose={handleCloseModal} title={editingService ? 'Editar Serviço' : 'Novo Serviço'}>
                <ServiceForm service={editingService} onSave={handleSave} onClose={handleCloseModal} />
            </Dialog>
        </div>
    );
};

export default ManageServices;
