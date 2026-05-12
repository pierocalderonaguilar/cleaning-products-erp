import React, { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import AuthLayout from "@/layouts/AuthLayout";
import { LoadingScreen } from "@/shared/components/feedback/LoadingScreen";
import { PATHS } from "@/constants/paths";

// Lazy Loaded Pages
const DashboardPage = lazy(() => import("@/modules/dashboard/pages/DashboardPage"));
const ClientsPage = lazy(() => import("@/modules/clients/pages/ClientsPage"));
const CreateClientPage = lazy(() => import("@/modules/clients/pages/CreateClientPage"));
const EditClientPage = lazy(() => import("@/modules/clients/pages/EditClientPage"));
const ClientDetailsPage = lazy(() => import("@/modules/clients/pages/ClientDetailsPage"));
const ProductsPage = lazy(() => import("@/modules/products/pages/ProductsPage"));
const CreateProductPage = lazy(() => import("@/modules/products/pages/ProductsPage")); // Reusing for now or create specific
const ProductDetailsPage = lazy(() => import("@/modules/products/pages/ProductsPage")); // Reusing for now
const OrdersPage = lazy(() => import("@/modules/orders/pages/OrdersPage"));
const CreateOrderPage = lazy(() => import("@/modules/orders/pages/OrdersPage")); // Reusing for now
const OrderDetailsPage = lazy(() => import("@/modules/orders/pages/OrdersPage")); // Reusing for now
const LogisticsPage = lazy(() => import("@/modules/logistics/pages/LogisticsPage"));
const DriversPage = lazy(() => import("@/modules/drivers/pages/DriversPage"));
const InventarioPage = lazy(() => import("@/modules/inventory/pages/InventoryPage"));

// Helper for placeholder pages
const createPlaceholder = (title: string) => {
  return lazy(async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      default: () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
            <p className="text-slate-500">Gestión de {title.toLowerCase()} en el sistema START ERP.</p>
          </div>
          <div className="h-[500px] w-full border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400 bg-white shadow-sm overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 to-white pointer-events-none" />
            <div className="relative flex flex-col items-center">
              <div className="h-24 w-24 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 shadow-inner">
                 <div className="h-12 w-12 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin"></div>
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">Módulo en Desarrollo</h2>
              <p className="text-slate-500 max-w-xs text-center">
                Estamos trabajando para traerte la mejor experiencia en gestión de {title.toLowerCase()}.
              </p>
              <button className="mt-8 px-6 py-2 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200">
                Volver al Dashboard
              </button>
            </div>
          </div>
        </div>
      )
    };
  });
};

const CRMPage = lazy(() => import("@/modules/crm/pages/CRMPage"));
const VentasPage = lazy(() => import("@/modules/ventas/pages/VentasPage"));
const ReportesPage = createPlaceholder("Reportes");
const ConfiguracionPage = createPlaceholder("Configuración");

const SuspenseWrapper = () => (
  <Suspense fallback={<LoadingScreen />}>
    <Outlet />
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        element: <SuspenseWrapper />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: "clientes", children: [
            { index: true, element: <ClientsPage /> },
            { path: "nuevo", element: <CreateClientPage /> },
            { path: "editar/:id", element: <EditClientPage /> },
            { path: "detalle/:id", element: <ClientDetailsPage /> },
          ]},
          { path: "crm", element: <CRMPage /> },
          { path: "ventas", element: <VentasPage /> },
          { path: "pedidos", children: [
            { index: true, element: <OrdersPage /> },
            { path: "nuevo", element: <CreateOrderPage /> },
            { path: "detalle/:id", element: <OrderDetailsPage /> },
          ]},
          { path: "productos", children: [
            { index: true, element: <ProductsPage /> },
            { path: "nuevo", element: <CreateProductPage /> },
            { path: "detalle/:id", element: <ProductDetailsPage /> },
          ]},
          { path: "inventario", element: <InventarioPage /> },
          { path: "logistica", children: [
            { index: true, element: <LogisticsPage /> },
            { path: "asignar", element: <LogisticsPage /> }, // Placeholder or specific
            { path: "detalle/:id", element: <LogisticsPage /> },
          ]},
          { path: "conductores", children: [
            { index: true, element: <DriversPage /> },
            { path: "nuevo", element: <DriversPage /> },
            { path: "detalle/:id", element: <DriversPage /> },
          ]},
          { path: "reportes", element: <ReportesPage /> },
          { path: "configuracion", element: <ConfiguracionPage /> },
        ]
      }
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <div className="text-center py-10">Formulario de Login próximamente</div>
      }
    ]
  },
  {
    path: "*",
    element: <Navigate to={PATHS.DASHBOARD} replace />,
  },
]);

export function AppRoutes() {
  return <RouterProvider router={router} />;
}
