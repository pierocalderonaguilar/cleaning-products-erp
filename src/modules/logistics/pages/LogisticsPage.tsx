import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Truck,
  MapPin,
  Clock,
  Calendar,
  Search,
  Filter,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";

import { useLogisticsStore } from "../store/logistics.store";
import { LogisticsStats } from "../components/LogisticsStats/LogisticsStats";

import { DataTable } from "@/shared/components/data/DataTable";
import { StatusBadge } from "@/shared/components/visuals/status/StatusBadge";
import { RowActions } from "@/shared/components/data/actions/RowActions";
import { SearchInput } from "@/shared/components/data/filters/SearchInput";

import type { TableColumn } from "@/types/common.types";
import type { Delivery } from "../types/logistics.types";

import { formatDate } from "@/utils/date";
import { cn } from "@/utils/utils";

export default function LogisticsPage() {
  const navigate = useNavigate();
  const { deliveries, isLoading, fetchDeliveries, updateDeliveryStatus } = useLogisticsStore();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchDeliveries();
  }, [fetchDeliveries]);

  const columns: TableColumn<Delivery>[] = [
    {
      key: "order",
      header: "Pedido",
      render: (d) => (
        <div className="flex flex-col">
          <span className="font-bold text-slate-900">{d.orderNumber}</span>
          <span className="text-[10px] font-bold text-slate-400">ID: {d.orderId}</span>
        </div>
      )
    },
    {
      key: "driver",
      header: "Conductor",
      render: (d) => (
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
            {d.driverName.charAt(0)}
          </div>
          <span className="font-semibold text-slate-700">{d.driverName}</span>
        </div>
      )
    },
    {
      key: "route",
      header: "Ruta / Destino",
      render: (d) => (
        <div className="flex items-center gap-2 max-w-[200px]">
          <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
          <span className="text-xs text-slate-600 truncate">{d.route}</span>
        </div>
      )
    },
    {
      key: "status",
      header: "Estado Logístico",
      render: (d) => (
        <StatusBadge
          label={d.status}
          type={
            d.status === 'ENTREGADO' ? 'success' :
              d.status === 'EN_RUTA' ? 'info' :
                d.status === 'RETRASADO' ? 'error' : 'warning'
          }
        />
      )
    },
    {
      key: "time",
      header: "Est. Entrega",
      render: (d) => (
        <div className="flex items-center gap-1.5 text-slate-500">
          <Clock className="h-3.5 w-3.5" />
          <span className="text-xs font-medium">{d.estimatedTime}</span>
        </div>
      )
    },
    {
      key: "date",
      header: "Fecha",
      render: (d) => <span className="text-xs text-slate-500">{d.deliveryDate ? formatDate(d.deliveryDate) : 'Pendiente'}</span>
    },
    {
      key: "actions",
      header: "",
      render: (d) => (
        <div className="flex items-center justify-end gap-1">
          {d.status === 'EN_RUTA' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                updateDeliveryStatus(d.id, 'ENTREGADO');
              }}
              className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-lg hover:bg-emerald-100 transition-colors"
            >
              Marcar Entregado
            </button>
          )}
          <RowActions
            onView={() => navigate(`/logistica/detalle/${d.id}`)}
          />
        </div>
      )
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Centro Logístico</h1>
          <p className="text-slate-500 mt-1">Monitoreo de flotas, rutas y cumplimiento de entregas.</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/conductores")}
            className="flex items-center gap-2 px-6 py-2.5 bg-slate-100 text-slate-900 rounded-xl text-sm font-bold hover:bg-slate-200 transition-all active:scale-95"
          >
            Gestionar Conductores
          </button>
          <button
            onClick={() => navigate("/logistica/asignar")}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
          >
            Nueva Entrega
          </button>
        </div>
      </div>

      {/* Stats */}
      <LogisticsStats />

      {/* Alerts */}
      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-center gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-600" />
        <p className="text-sm font-semibold text-amber-800">
          Hay 3 pedidos pendientes de asignación y 1 entrega con retraso detectado en la zona Norte.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-[32px] border border-slate-100 shadow-sm">
        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Buscar por pedido, conductor o ruta..."
          className="md:max-w-md"
        />

        <div className="flex items-center gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            <Filter className="h-4 w-4" />
            Filtros
          </button>
          <button
            onClick={() => fetchDeliveries()}
            className="p-2.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all"
          >
            <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
          </button>
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={deliveries.filter(d =>
          d.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.driverName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.route.toLowerCase().includes(searchTerm.toLowerCase())
        )}
        isLoading={isLoading}
        onRowClick={(d) => navigate(`/logistica/detalle/${d.id}`)}
      />
    </div>
  );
}
