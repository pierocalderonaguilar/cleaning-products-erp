export interface Client {
  id: string;
  companyId?: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  status: 'ACTIVE' | 'INACTIVE';
  category: 'PREMIUM' | 'REGULAR' | 'WHOLESALE';
}

export const MOCK_CLIENTS: Client[] = [
  {
    id: '1',
    companyId: 'comp-01',
    name: 'Limpieza Total S.A.',
    email: 'contacto@limpiezatotal.com',
    phone: '+54 11 4455-6677',
    address: 'Av. Industrial 450, CABA',
    status: 'ACTIVE',
    category: 'WHOLESALE',
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-05-01T15:00:00Z',
  },
  {
    id: '2',
    companyId: 'comp-01',
    name: 'Hogar Brillante',
    email: 'info@hogarbrillante.com',
    phone: '+54 11 2233-4455',
    address: 'Calle Falsa 123, CABA',
    status: 'ACTIVE',
    category: 'REGULAR',
    createdAt: '2026-02-15T12:00:00Z',
    updatedAt: '2026-04-20T09:00:00Z',
  },
  {
    id: '3',
    companyId: 'comp-01',
    name: 'Hotel del Prado',
    email: 'compras@hoteldelprado.com',
    phone: '+54 11 9988-7766',
    address: 'Av. Libertador 1200, CABA',
    status: 'ACTIVE',
    category: 'PREMIUM',
    createdAt: '2026-05-11T10:00:00Z',
    updatedAt: '2026-05-11T10:00:00Z',
  },
];
