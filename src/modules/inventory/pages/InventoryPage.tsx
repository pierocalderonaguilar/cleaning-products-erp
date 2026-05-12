import { useEffect, useState } from "react";
import { Warehouse, Package, ArrowRightLeft, AlertTriangle, Search, Filter, RefreshCw, BarChart2 } from "lucide-react";
import { useProductsStore } from "@/modules/products/store/products.store";
import { DataTable } from "@/shared/components/data/DataTable";
import type { TableColumn } from "@/types/common.types";
import type { Product } from "@/modules/products/types/product.types";
import { KPICard } from "@/shared/components/visuals/kpi/KPICard";
import { StatusBadge } from "@/shared/components/visuals/status/StatusBadge";
import { SearchInput } from "@/shared/components/data/filters/SearchInput";
import { cn } from "@/utils/utils";

export default function InventoryPage() {
  const { products, isLoading, fetchProducts, stats } = useProductsStore();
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
          <span className="text-[10px] font-bold text-slate-400 uppercase">{p.category}</span>
        </div>
      )
    },
    {
      key: "stock",
      header: "Stock Actual",
      render: (p) => (
        <div className="flex items-center gap-2">
          <div className={cn(
            "px-2.5 py-1 rounded-lg text-xs font-bold",
            p.stock <= 0 ? "bg-rose-50 text-rose-600" : 
            p.stock <= p.minimumStock ? "bg-amber-50 text-amber-600" : 
            "bg-emerald-50 text-emerald-600"
          )}>
            {p.stock} {p.unitType}
          </div>
        </div>
      )
    },
    {
      key: "value",
      header: "Valor Estimado",
      render: (p) => (
        <span className="font-bold text-slate-900">
          ${(p.stock * p.price).toLocaleString()}
        </span>
      )
    },
    {
      key: "status",
      header: "Estado",
      render: (p) => (
        <StatusBadge 
          label={p.stock <= 0 ? 'SIN STOCK' : p.stock <= p.minimumStock ? 'BAJO STOCK' : 'SALUDABLE'} 
          type={p.stock <= 0 ? 'error' : p.stock <= p.minimumStock ? 'warning' : 'success'} 
        />
      )
    },
    {
      key: "actions",
      header: "",
      render: () => (
        <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors">
          <ArrowRightLeft className="h-4 w-4" />
        </button>
      )
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Control de Inventario</h1>
          <p className="text-slate-500 mt-1">Monitoreo de existencias, valoración de almacén y reposición.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-100 text-slate-900 rounded-xl text-sm font-bold hover:bg-slate-200 transition-all active:scale-95">
             Ajuste Manual
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95">
            <RefreshCw className="h-4 w-4" />
            Sincronizar
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Valor Total Almacén" value={`$${stats.totalValue.toLocaleString()}`} icon={Warehouse} color="blue" />
        <KPICard title="Productos Críticos" value={stats.critical} icon={AlertTriangle} color="rose" />
        <KPICard title="Stock Bajo" value={stats.lowStock} icon={Package} color="amber" />
        <KPICard title="Rotación Mensual" value="68%" icon={BarChart2} color="emerald" />
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-[32px] border border-slate-100 shadow-sm">
        <SearchInput 
          value={searchTerm} 
          onChange={setSearchTerm} 
          placeholder="Buscar producto por SKU o nombre..."
          className="md:max-w-md"
        />
        
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            <Filter className="h-4 w-4" />
            Filtrar Almacén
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
      />
    </div>
  );
}
