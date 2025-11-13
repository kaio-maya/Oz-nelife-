
export interface Service {
    id: string;
    name: string;
    description: string;
    image: string;
    order: number;
}

export interface Product {
    id: string;
    name: string;
    description: string;
    image: string;
    order: number;
}

export enum AppointmentStatus {
    Pending = 'Pendente',
    Confirmed = 'Confirmado',
    Cancelled = 'Cancelado',
    Completed = 'Concluído'
}

export interface Appointment {
    id: string;
    patientName: string;
    dateTime: string; 
    serviceId: string;
    contact: string;
    notes: string;
    status: AppointmentStatus;
}
