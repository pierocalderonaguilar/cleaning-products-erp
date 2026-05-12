import { 
  Bell, 
  Search, 
  ChevronDown,
  HelpCircle,
  Menu
} from "lucide-react";
import { Breadcrumbs } from "@/shared/components/layout/Breadcrumbs";
import { useUIStore } from "@/store/ui.store";

export function Topbar() {
  const { toggleSidebar } = useUIStore();

  return (
    <header className="h-20 border-b bg-white/80 backdrop-blur-md sticky top-0 z-40 px-8 flex items-center justify-between shadow-sm border-slate-100">
      <div className="flex items-center gap-6 flex-1">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <Menu className="h-6 w-6 text-slate-600" />
        </button>
        
        <div className="hidden md:block">
          <Breadcrumbs />
        </div>
      </div>

      <div className="flex items-center gap-2 lg:gap-6">
        <div className="relative max-w-[240px] hidden xl:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none border border-transparent focus:border-blue-500/20"
          />
        </div>

        <div className="flex items-center gap-1 lg:gap-3">
          <button className="h-10 w-10 flex items-center justify-center rounded-xl hover:bg-slate-100 relative text-slate-500 transition-all active:scale-95">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          
          <button className="h-10 w-10 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-500 transition-all active:scale-95">
            <HelpCircle className="h-5 w-5" />
          </button>
        </div>

        <div className="h-8 w-[1px] bg-slate-200 mx-2 hidden sm:block"></div>

        <div className="flex items-center gap-3 cursor-pointer group p-1.5 rounded-xl hover:bg-slate-50 transition-all">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 leading-none">Admin Usuario</p>
            <p className="text-[10px] text-blue-600 mt-1 font-bold uppercase tracking-wider">Super Admin</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-slate-100 to-slate-200 flex items-center justify-center text-slate-700 text-xs font-bold border border-slate-200 group-hover:border-blue-200 transition-all">
            AD
          </div>
          <ChevronDown className="h-4 w-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
        </div>
      </div>
    </header>
  );
}
