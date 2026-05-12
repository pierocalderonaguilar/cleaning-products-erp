import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Filter, Eye, Edit, Trash2 } from "lucide-react";
import { useClientsStore } from "../store/clients.store";
import { ClientStats } from "../components/ClientStats/ClientStats";
import { DataTable } from "@/shared/components/data/DataTable";
import type { TableColumn } from "@/types/common.types";
import type { Client } from "../types/client.types";
import { formatCurrency } from "@/utils/currency";
import { formatDate } from "@/utils/date";
import { cn } from "@/utils/utils";

export default function ClientsPage() {
  const navigate = useNavigate();
  const { clients, isLoading, fetchClients, searchClients, deleteClient } = useClientsStore();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    searchClients(value);
  };

  const columns: TableColumn<Client>[] = [
    {
      key: "code",
      header: "Cód. Cliente",
      render: (client) => <span className="font-bold text-slate-900">{client.code}</span>
    },
    {
      key: "name",
      header: "Empresa",
      render: (client) => (
        <div className="flex flex-col">
          <span className="font-semibold text-slate-900">{client.name}</span>
          <span className="text-xs text-slate-500">{client.taxId}</span>
        </div>
      )
    },
    { key: "zone", header: "Zona" },
    { key: "contactName", header: "Contacto" },
    {
      key: "status",
      header: "Estado",
      render: (client) => (
        <span className={cn(
          "px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider",
          client.status === 'ACTIVE' ? "bg-emerald-50 text-emerald-600" :
            client.status === 'PROSPECT' ? "bg-amber-50 text-amber-600" :
              "bg-slate-100 text-slate-600"
        )}>
          {client.status}
        </span>
      )
    },
    {
      key: "creditLimit",
      header: "Crédito",
      render: (client) => (
        <div className="flex flex-col">
          <span className="font-medium text-slate-900">{formatCurrency(client.creditLimit)}</span>
          <span className={cn(
            "text-[10px] font-bold",
            client.balance > client.creditLimit * 0.8 ? "text-red-500" : "text-slate-400"
          )}>
            Uso: {formatCurrency(client.balance)}
          </span>
        </div>
      )
    },
    {
      key: "lastOrderDate",
      header: "Último Pedido",
      render: (client) => client.lastOrderDate ? (
        <span className="text-xs text-slate-500">{formatDate(client.lastOrderDate)}</span>
      ) : (
        <span className="text-xs text-slate-400 italic">Sin pedidos</span>
      )
    },
    {
      key: "actions",
      header: "",
      render: (client) => (
        <div className="flex justify-end gap-2">
          <button
            onClick={() => navigate(`/clientes/detalle/${client.id}`)}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-blue-600 transition-colors"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            onClick={() => navigate(`/clientes/editar/${client.id}`)}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-blue-600 transition-colors"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              if (confirm(`¿Estás seguro de eliminar a ${client.name}?`)) {
                deleteClient(client.id);
              }
            }}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-red-600 transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Módulo de Clientes</h1>
          <p className="text-slate-500 mt-1">Gestión integral de cartera de clientes corporativos.</p>
        </div>

        <button
          onClick={() => navigate("/clientes/nuevo")}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
        >
          <Plus className="h-5 w-5" />
          Nuevo Cliente
        </button>
      </div>

      {/* Stats */}
      <ClientStats />

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por nombre, código o identificación..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-transparent rounded-xl text-sm focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all outline-none border border-transparent focus:border-blue-500/20"
          />
        </div>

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
        data={clients}
        isLoading={isLoading}
        pagination={{
          currentPage: 1,
          totalPages: 1,
          pageSize: 10,
          totalItems: clients.length
        }}
        onPageChange={() => { }}
      />
    </div>
  );
}
