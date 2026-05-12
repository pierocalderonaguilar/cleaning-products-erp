export interface Order {
  id: string;
  companyId?: string;
  createdAt: string;
  updatedAt: string;
  orderNumber: string;
  clientId: string;
  clientName: string;
  total: number;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  itemsCount: number;
}

export const MOCK_ORDERS: Order[] = [
  {
    id: '1',
    companyId: 'comp-01',
    orderNumber: 'ORD-9923',
    clientId: '1',
    clientName: 'Limpieza Total S.A.',
    total: 1200.00,
    status: 'PENDING',
    itemsCount: 5,
    createdAt: '2026-05-11T12:00:00Z',
    updatedAt: '2026-05-11T12:00:00Z',
  },
  {
    id: '2',
    companyId: 'comp-01',
    orderNumber: 'ORD-9922',
    clientId: '2',
    clientName: 'Hogar Brillante',
    total: 850.50,
    status: 'DELIVERED',
    itemsCount: 3,
    createdAt: '2026-05-10T15:00:00Z',
    updatedAt: '2026-05-11T09:00:00Z',
  },
];
