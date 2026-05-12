export const ROUTES = {
  DASHBOARD: '/',
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
  },
  CLIENTS: '/clientes',
  CRM: '/crm',
  ORDERS: '/pedidos',
  PRODUCTS: '/productos',
  INVENTORY: '/inventario',
  LOGISTICS: '/logistica',
  DRIVERS: '/conductores',
  REPORTS: '/reportes',
  SETTINGS: '/configuracion',
} as const;
