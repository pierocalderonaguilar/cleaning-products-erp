export interface Product {
  id: string;
  companyId?: string;
  createdAt: string;
  updatedAt: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  unit: 'L' | 'KG' | 'UN' | 'MT';
  category: string;
  status: 'ACTIVE' | 'INACTIVE' | 'OUT_OF_STOCK';
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    companyId: 'comp-01',
    sku: 'CLEAN-001',
    name: 'Jabón Líquido Industrial',
    description: 'Jabón líquido de alta concentración para industrias.',
    price: 15.50,
    stock: 1200,
    unit: 'L',
    category: 'Limpieza',
    status: 'ACTIVE',
    createdAt: '2026-01-05T09:00:00Z',
    updatedAt: '2026-05-10T14:00:00Z',
  },
  {
    id: '2',
    companyId: 'comp-01',
    sku: 'CLEAN-002',
    name: 'Desinfectante Pino 20L',
    description: 'Desinfectante multiuso aroma pino.',
    price: 45.00,
    stock: 8,
    unit: 'UN',
    category: 'Desinfección',
    status: 'OUT_OF_STOCK',
    createdAt: '2026-01-05T09:00:00Z',
    updatedAt: '2026-05-11T11:00:00Z',
  },
];
