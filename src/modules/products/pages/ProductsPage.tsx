import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Plus,
  Filter,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
} from "lucide-react";

import { useProductsStore } from "../store/products.store";
import { ProductStats } from "../components/ProductStats/ProductStats";

import { DataTable } from "@/shared/components/data/DataTable";
import { StatusBadge } from "@/shared/components/visuals/status/StatusBadge";
import { RowActions } from "@/shared/components/data/actions/RowActions";
import { SearchInput } from "@/shared/components/data/filters/SearchInput";

import type { TableColumn } from "@/types/common.types";
import type { Product } from "../types/product.types";

import { formatCurrency } from "@/utils/currency";
import { formatDate } from "@/utils/date";
import { cn } from "@/utils/utils";

export default function ProductsPage() {
  const navigate = useNavigate();
  const { products, isLoading, fetchProducts, registerMovement } = useProductsStore();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const columns: TableColumn<Product>[] = [
    {
      key: "sku",
      header: "SKU",
      render: (p) => <span className="font-mono font-bold text-slate-900">{p.sku}</span>
    },
    {
      key: "name",
      header: "Producto",
      render: (p) => (
        <div className="flex flex-col">
          <span className="font-semibold text-slate-900">{p.name}</span>
          <span className="text-xs text-slate-500">{p.category}</span>
        </div>
      )
    },
    {
      key: "stock",
      header: "Stock",
      render: (p) => (
        <div className="flex items-center gap-2">
          <span className={cn(
            "font-bold",
            p.stock <= 0 ? "text-rose-600" :
              p.stock <= p.minimumStock ? "text-amber-600" :
                "text-slate-900"
          )}>
            {p.stock} {p.unitType}
          </span>
          {p.stock <= p.minimumStock && (
            <AlertCircle className={cn(
              "h-4 w-4",
              p.stock <= 0 ? "text-rose-500" : "text-amber-500"
            )} />
          )}
        </div>
      )
    },
    {
      key: "minimumStock",
      header: "Mínimo",
      render: (p) => <span className="text-slate-400 font-medium">{p.minimumStock} {p.unitType}</span>
    },
    {
      key: "price",
      header: "Precio",
      render: (p) => <span className="font-bold text-slate-900">{formatCurrency(p.price)}</span>
    },
    {
      key: "status",
      header: "Estado",
      render: (p) => (
        <StatusBadge
          label={p.status}
          type={p.status === 'ACTIVE' ? 'success' : 'error'}
        />
      )
    },
    {
      key: "lastMovement",
      header: "Últ. Movimiento",
      render: (p) => p.lastMovementDate ? (
        <span className="text-xs text-slate-500">{formatDate(p.lastMovementDate)}</span>
      ) : (
        <span className="text-xs text-slate-300 italic">Sin registros</span>
      )
    },
    {
      key: "actions",
      header: "",
      render: (p) => (
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              registerMovement(p.id, 'IN', 10);
            }}
            className="p-2 hover:bg-emerald-50 text-emerald-600 rounded-lg transition-colors"
            title="Entrada rápida (+10)"
          >
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              registerMovement(p.id, 'OUT', 10);
            }}
            className="p-2 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors"
            title="Salida rápida (-10)"
          >
            <ArrowDownRight className="h-4 w-4" />
          </button>
          <RowActions
            onView={() => navigate(`/productos/detalle/${p.id}`)}
            onEdit={() => navigate(`/productos/editar/${p.id}`)}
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
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Catálogo de Productos</h1>
          <p className="text-slate-500 mt-1">Gestión de inventario, precios y stock crítico.</p>
        </div>

        <button
          onClick={() => navigate("/productos/nuevo")}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
        >
          <Plus className="h-5 w-5" />
          Nuevo Producto
        </button>
      </div>

      {/* Stats */}
      <ProductStats />

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-[32px] border border-slate-100 shadow-sm">
        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Buscar por nombre, SKU o código de barras..."
          className="md:max-w-md"
        />

        <div className="flex items-center gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            <Filter className="h-4 w-4" />
            Filtros
          </button>
          <button
            onClick={() => fetchProducts()}
            className="p-2.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all"
          >
            <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
          </button>
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={products.filter(p =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.sku.toLowerCase().includes(searchTerm.toLowerCase())
        )}
        isLoading={isLoading}
        onRowClick={(p) => navigate(`/productos/detalle/${p.id}`)}
      />
    </div>
  );
}
