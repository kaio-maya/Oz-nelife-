
import { useState } from 'react';
import { Service, Product, Appointment, AppointmentStatus } from '../types';
import { MOCK_SERVICES, MOCK_PRODUCTS, MOCK_APPOINTMENTS } from '../constants';

export const useMockData = () => {
    const [services, setServices] = useState<Service[]>(MOCK_SERVICES);
    const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
    const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);

    // --- Service Handlers ---
    const addService = (service: Omit<Service, 'id'>) => {
        setServices(prev => [...prev, { ...service, id: Date.now().toString() }].sort((a,b) => a.order - b.order));
    };

    const updateService = (updatedService: Service) => {
        setServices(prev => prev.map(s => s.id === updatedService.id ? updatedService : s).sort((a,b) => a.order - b.order));
    };

    const deleteService = (id: string) => {
        setServices(prev => prev.filter(s => s.id !== id));
    };

    // --- Product Handlers ---
    const addProduct = (product: Omit<Product, 'id'>) => {
        setProducts(prev => [...prev, { ...product, id: Date.now().toString() }].sort((a,b) => a.order - b.order));
    };

    const updateProduct = (updatedProduct: Product) => {
        setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p).sort((a,b) => a.order - b.order));
    };

    const deleteProduct = (id: string) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    // --- Appointment Handlers ---
    const addAppointment = (appointment: Omit<Appointment, 'id'>) => {
        setAppointments(prev => [...prev, { ...appointment, id: Date.now().toString() }].sort((a,b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()));
    };

    const updateAppointment = (updatedAppointment: Appointment) => {
        setAppointments(prev => prev.map(a => a.id === updatedAppointment.id ? updatedAppointment : a).sort((a,b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()));
    };

    const deleteAppointment = (id: string) => {
        setAppointments(prev => prev.filter(a => a.id !== id));
    };

    return {
        services, addService, updateService, deleteService,
        products, addProduct, updateProduct, deleteProduct,
        appointments, addAppointment, updateAppointment, deleteAppointment
    };
};
