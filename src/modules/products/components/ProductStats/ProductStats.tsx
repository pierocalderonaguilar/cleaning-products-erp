import { Package, AlertTriangle, XCircle, DollarSign, CheckCircle } from "lucide-react";
import { useProductsStore } from "../../store/products.store";
import { KPICard } from "@/shared/components/visuals/kpi/KPICard";
import { formatCurrency } from "@/utils/currency";

export function ProductStats() {
  const { stats } = useProductsStore();

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
      <KPICard 
        title="Total Productos" 
        value={stats.total} 
        icon={Package} 
        color="blue" 
      />
      <KPICard 
        title="Activos" 
        value={stats.active} 
        icon={CheckCircle} 
        color="emerald" 
      />
      <KPICard 
        title="Stock Bajo" 
        value={stats.lowStock} 
        icon={AlertTriangle} 
        color="amber" 
      />
      <KPICard 
        title="Stock Crítico" 
        value={stats.critical} 
        icon={XCircle} 
        color="rose" 
      />
      <KPICard 
        title="Valor Inventario" 
        value={formatCurrency(stats.totalValue)} 
        icon={DollarSign} 
        color="purple" 
      />
    </div>
  );
}
