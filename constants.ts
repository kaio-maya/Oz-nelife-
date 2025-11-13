
import { Service, Product, Appointment, AppointmentStatus } from './types';

export const CONTACT_INFO = {
    address: 'Lo 11, Arso 41, Quadra 32 Lote 32, Palmas - TO',
    phone: '(63) 99255-0112',
    whatsappUrl: 'https://wa.me/5563992550112',
    email: 'marciacostamaya@gmail.com',
    instagram: '@ozone_life_integrativa',
    instagramUrl: 'https://www.instagram.com/ozone_life_integrativa',
    hours: 'Seg-Sex 8-11h / 14-20h, Sáb 8h30-11h'
};

export const MOCK_SERVICES: Service[] = [
    { id: '1', name: 'Aplicação de Ozônio Auricular', description: 'Terapia para tratar infecções de ouvido, zumbido e outras condições auriculares.', image: 'https://picsum.photos/seed/service1/400/300', order: 1 },
    { id: '2', name: 'Hidrozonioterapia (membros inferiores)', description: 'Tratamento para dores e problemas circulatórios nas pernas utilizando água ozonizada.', image: 'https://picsum.photos/seed/service2/400/300', order: 2 },
    { id: '3', name: 'Ozonioterapia Sistêmica (retal)', description: 'Aplicação sistêmica para fortalecimento do sistema imunológico e tratamento de diversas doenças.', image: 'https://picsum.photos/seed/service3/400/300', order: 3 },
    { id: '4', name: 'Aplicação Localizada', description: 'Tratamento focado em dores musculares, articulares e lesões de pele.', image: 'https://picsum.photos/seed/service4/400/300', order: 4 },
];

export const MOCK_PRODUCTS: Product[] = [
    { id: '1', name: 'Óleo Ozonizado de Girassol', description: 'Potente cicatrizante, anti-inflamatório e bactericida para uso tópico.', image: 'https://picsum.photos/seed/product1/400/300', order: 1 },
    { id: '2', name: 'Sabonete de Ozônio', description: 'Limpeza profunda da pele, auxiliando no tratamento de acne, micoses e dermatites.', image: 'https://picsum.photos/seed/product2/400/300', order: 2 },
    { id: '3', name: 'Creme Dental Ozonizado', description: 'Promove a saúde bucal, combatendo bactérias e auxiliando na cicatrização de gengivas.', image: 'https://picsum.photos/seed/product3/400/300', order: 3 },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
    { id: '1', patientName: 'João Silva', dateTime: '2024-08-10T10:00', serviceId: '1', contact: '(63) 91111-2222', notes: 'Primeira consulta.', status: AppointmentStatus.Confirmed },
    { id: '2', patientName: 'Maria Oliveira', dateTime: '2024-08-10T14:30', serviceId: '3', contact: '(63) 93333-4444', notes: 'Retorno.', status: AppointmentStatus.Pending },
    { id: '3', patientName: 'Carlos Pereira', dateTime: '2024-08-11T09:00', serviceId: '2', contact: '(63) 95555-6666', notes: '', status: AppointmentStatus.Completed },
];
