import { 
  LayoutDashboard, 
  Users, 
  Target, 
  ShoppingCart, 
  Package, 
  Warehouse, 
  Truck, 
  UserSquare2, 
  BarChart3, 
  Settings 
} from "lucide-react";
import { ROUTES } from "./routes.constants";

export const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", path: ROUTES.DASHBOARD },
  { icon: Users, label: "Clientes", path: ROUTES.CLIENTS },
  { icon: Target, label: "CRM", path: ROUTES.CRM },
  { icon: ShoppingCart, label: "Pedidos", path: ROUTES.ORDERS },
  { icon: Package, label: "Productos", path: ROUTES.PRODUCTS },
  { icon: Warehouse, label: "Inventario", path: ROUTES.INVENTORY },
  { icon: Truck, label: "Logística", path: ROUTES.LOGISTICS },
  { icon: UserSquare2, label: "Conductores", path: ROUTES.DRIVERS },
  { icon: BarChart3, label: "Reportes", path: ROUTES.REPORTS },
  { icon: Settings, label: "Configuración", path: ROUTES.SETTINGS },
];
