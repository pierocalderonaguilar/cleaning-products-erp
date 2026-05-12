import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { useUIStore } from "@/store/ui.store";
import { cn } from "@/utils/utils";

export default function MainLayout() {
  const { sidebarOpen } = useUIStore();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      
      <div 
        className={cn(
          "flex-1 flex flex-col transition-all duration-300",
          sidebarOpen ? "pl-64" : "pl-20"
        )}
      >
        <Topbar />
        
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
        
        <footer className="h-16 border-t bg-white px-8 flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-widest">
          <p>© 2026 START ERP • v1.0.0-beta</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-blue-600 transition-all">Soporte Técnico</a>
            <a href="#" className="hover:text-blue-600 transition-all">Documentación API</a>
            <a href="#" className="hover:text-blue-600 transition-all">Estado del Sistema</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
