import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Users, Star, Truck, MapPin, Search, Filter, RefreshCw, CheckCircle } from "lucide-react";
import { useDriversStore } from "../store/drivers.store";
import { DataTable } from "@/shared/components/data/DataTable";
import type { TableColumn } from "@/types/common.types";
import type { Driver } from "../types/driver.types";
import { StatusBadge } from "@/shared/components/visuals/status/StatusBadge";
import { RowActions } from "@/shared/components/data/actions/RowActions";
import { SearchInput } from "@/shared/components/data/filters/SearchInput";
import { KPICard } from "@/shared/components/visuals/kpi/KPICard";
import { cn } from "@/utils/utils";

export default function DriversPage() {
  const navigate = useNavigate();
  const { drivers, isLoading, fetchDrivers, stats } = useDriversStore();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchDrivers();
  }, [fetchDrivers]);

  const columns: TableColumn<Driver>[] = [
    {
      key: "name",
      header: "Conductor",
      render: (d) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            {d.fullName.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-900">{d.fullName}</span>
            <span className="text-[10px] text-slate-500 font-medium">DNI: {d.documentNumber}</span>
          </div>
        </div>
      )
    },
    {
      key: "vehicle",
      header: "Vehículo",
      render: (d) => (
        <div className="flex flex-col">
          <span className="font-semibold text-slate-700">{d.vehiclePlate}</span>
          <span className="text-[10px] text-slate-400 truncate max-w-[120px]">{d.vehicleModel}</span>
        </div>
      )
    },
    {
      key: "zone",
      header: "Zona Asignada",
      render: (d) => (
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-sm font-medium text-slate-600">{d.assignedZone}</span>
        </div>
      )
    },
    {
      key: "performance",
      header: "Rendimiento",
      render: (d) => (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
            <span className="text-sm font-bold text-slate-900">{d.satisfactionScore}</span>
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase">{d.deliveriesCompleted} entregas</span>
        </div>
      )
    },
    {
      key: "status",
      header: "Estado",
      render: (d) => (
        <StatusBadge 
          label={d.status} 
          type={
            d.status === 'ACTIVE' ? 'success' : 
            d.status === 'BUSY' ? 'warning' : 'secondary'
          } 
        />
      )
    },
    {
      key: "actions",
      header: "",
      render: (d) => (
        <RowActions 
          onView={() => navigate(`/conductores/detalle/${d.id}`)}
          onEdit={() => navigate(`/conductores/editar/${d.id}`)}
        />
      )
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Gestión de Flota</h1>
          <p className="text-slate-500 mt-1">Administración de conductores y vehículos de distribución.</p>
        </div>
        
        <button 
          onClick={() => navigate("/conductores/nuevo")}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
        >
          <Plus className="h-5 w-5" />
          Nuevo Conductor
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-4">
        <KPICard title="Conductores Totales" value={stats.total} icon={Users} color="blue" />
        <KPICard title="Disponibles" value={stats.active} icon={CheckCircle} color="emerald" />
        <KPICard title="En Servicio" value={stats.busy} icon={Truck} color="amber" />
        <KPICard title="Satisfacción" value={stats.averageSatisfaction.toFixed(1)} icon={Star} color="purple" />
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-[32px] border border-slate-100 shadow-sm">
        <SearchInput 
          value={searchTerm} 
          onChange={setSearchTerm} 
          placeholder="Buscar por nombre, documento o zona..."
          className="md:max-w-md"
        />
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            <Filter className="h-4 w-4" />
            Filtros
          </button>
          <button 
            onClick={() => fetchDrivers()}
            className="p-2.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all"
          >
            <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
          </button>
        </div>
      </div>

      {/* Table */}
      <DataTable 
        columns={columns} 
        data={drivers.filter(d => 
          d.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
          d.assignedZone.toLowerCase().includes(searchTerm.toLowerCase())
        )} 
        isLoading={isLoading}
        onRowClick={(d) => navigate(`/conductores/detalle/${d.id}`)}
      />
    </div>
  );
}
