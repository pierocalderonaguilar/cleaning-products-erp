import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Plus,
  Filter,
  ExternalLink,
  CreditCard,
  Truck,
} from "lucide-react";

import { useOrdersStore } from "../store/orders.store";
import { OrderStats } from "../components/OrderStats/OrderStats";

import { DataTable } from "@/shared/components/data/DataTable";
import { StatusBadge } from "@/shared/components/visuals/status/StatusBadge";
import { RowActions } from "@/shared/components/data/actions/RowActions";
import { SearchInput } from "@/shared/components/data/filters/SearchInput";

import type { TableColumn } from "@/types/common.types";
import type { Order } from "../types/order.types";

import { formatCurrency } from "@/utils/currency";
import { formatDate } from "@/utils/date";
import { cn } from "@/utils/utils";

export default function OrdersPage() {
  const navigate = useNavigate();
  const { orders, isLoading, fetchOrders } = useOrdersStore();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const columns: TableColumn<Order>[] = [
    {
      key: "orderNumber",
      header: "Nº Pedido",
      render: (o) => (
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-900">{o.orderNumber}</span>
          <ExternalLink className="h-3 w-3 text-slate-300" />
        </div>
      )
    },
    {
      key: "client",
      header: "Cliente",
      render: (o) => (
        <div className="flex flex-col">
          <span className="font-semibold text-slate-900">{o.clientName}</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase">{o.clientZone || 'Sin Zona'}</span>
        </div>
      )
    },
    {
      key: "status",
      header: "Estado",
      render: (o) => (
        <StatusBadge
          label={o.status}
          type={
            o.status === 'DELIVERED' ? 'success' :
              o.status === 'PENDING' ? 'warning' :
                o.status === 'CANCELLED' ? 'error' : 'info'
          }
        />
      )
    },
    {
      key: "total",
      header: "Total",
      render: (o) => <span className="font-extrabold text-slate-900">{formatCurrency(o.total)}</span>
    },
    {
      key: "date",
      header: "Fecha",
      render: (o) => <span className="text-xs text-slate-500">{formatDate(o.createdAt)}</span>
    },
    {
      key: "payment",
      header: "Pago",
      render: (o) => (
        <div className="flex items-center gap-1.5">
          <CreditCard className={cn(
            "h-3.5 w-3.5",
            o.paymentStatus === 'PAID' ? "text-emerald-500" : "text-amber-500"
          )} />
          <span className="text-[10px] font-bold uppercase">{o.paymentStatus}</span>
        </div>
      )
    },
    {
      key: "delivery",
      header: "Entrega",
      render: (o) => (
        <div className="flex items-center gap-1.5">
          <Truck className={cn(
            "h-3.5 w-3.5",
            o.deliveryStatus === 'DELIVERED' ? "text-emerald-500" : "text-blue-500"
          )} />
          <span className="text-[10px] font-bold uppercase">{o.deliveryStatus}</span>
        </div>
      )
    },
    {
      key: "actions",
      header: "",
      render: (o) => (
        <RowActions
          onView={() => navigate(`/pedidos/detalle/${o.id}`)}
          onEdit={() => navigate(`/pedidos/editar/${o.id}`)}
        />
      )
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Gestión de Pedidos</h1>
          <p className="text-slate-500 mt-1">Control de ventas, facturación y despachos.</p>
        </div>

        <button
          onClick={() => navigate("/pedidos/nuevo")}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
        >
          <Plus className="h-5 w-5" />
          Nuevo Pedido
        </button>
      </div>

      {/* Stats */}
      <OrderStats />

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-[32px] border border-slate-100 shadow-sm">
        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Buscar por Nº pedido, cliente o zona..."
          className="md:max-w-md"
        />

        <div className="flex items-center gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            <Filter className="h-4 w-4" />
            Filtros
          </button>
          <button className="flex-1 md:flex-none px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            Exportar
          </button>
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={orders.filter(o =>
          o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
          o.clientName.toLowerCase().includes(searchTerm.toLowerCase())
        )}
        isLoading={isLoading}
        onRowClick={(o) => navigate(`/pedidos/detalle/${o.id}`)}
      />
    </div>
  );
}
