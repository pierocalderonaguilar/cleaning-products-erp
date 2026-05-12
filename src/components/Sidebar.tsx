import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Target,
  ShoppingCart,
  TrendingUp,
  Package,
  Warehouse,
  Truck,
  UserSquare2,
  BarChart3,
  Settings,
  ChevronLeft,
  Menu
} from "lucide-react";
import { cn } from "@/utils/utils";
import { useUIStore } from "@/store/ui.store";
import { PATHS } from "@/constants/paths";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: PATHS.DASHBOARD },
  { icon: Users, label: "Clientes", path: PATHS.CLIENTES },
  { icon: Target, label: "CRM", path: PATHS.CRM },
  { icon: TrendingUp, label: "Ventas", path: PATHS.VENTAS },
  { icon: ShoppingCart, label: "Pedidos", path: PATHS.PEDIDOS },
  { icon: Package, label: "Productos", path: PATHS.PRODUCTOS },
  { icon: Warehouse, label: "Inventario", path: PATHS.INVENTARIO },
  { icon: Truck, label: "Logística", path: PATHS.LOGISTICA },
  { icon: UserSquare2, label: "Conductores", path: PATHS.CONDUCTORES },
  { icon: BarChart3, label: "Reportes", path: PATHS.REPORTES },
  { icon: Settings, label: "Configuración", path: PATHS.CONFIGURACION },
];

export function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useUIStore();

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-[#0f172a] text-slate-400 transition-all duration-300 border-r border-slate-800 shadow-2xl",
        sidebarOpen ? "w-64" : "w-20"
      )}
    >
      {/* Brand Logo */}
      <div className="flex h-20 items-center px-6 border-b border-slate-800/50">
        <div className={cn("flex items-center gap-3 overflow-hidden transition-all duration-300", !sidebarOpen && "justify-center w-full")}>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white font-bold shadow-lg shadow-blue-500/20">
            S
          </div>
          {sidebarOpen && (
            <div className="flex flex-col">
              <span className="text-lg font-bold text-white tracking-tight leading-none">
                START <span className="text-blue-500">ERP</span>
              </span>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold mt-1">Enterprise</span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                isActive 
                  ? "bg-blue-600 text-white font-medium shadow-lg shadow-blue-600/20" 
                  : "hover:bg-slate-800 hover:text-slate-200"
              )
            }
          >
            <item.icon className={cn("h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110")} />
            {sidebarOpen && <span className="text-sm tracking-wide">{item.label}</span>}
            
            {!sidebarOpen && (
              <div className="absolute left-full ml-4 px-3 py-2 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all translate-x-[-10px] group-hover:translate-x-0 whitespace-nowrap z-50 shadow-xl border border-slate-700">
                {item.label}
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer / Toggle */}
      <div className="p-4 border-t border-slate-800/50">
        <button
          onClick={toggleSidebar}
          className="flex w-full items-center justify-center rounded-xl h-12 bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white transition-all border border-slate-700/50"
        >
          {sidebarOpen ? <ChevronLeft className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
    </aside>
  );
}
