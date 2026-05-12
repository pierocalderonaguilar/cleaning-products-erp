import { DollarSign, Clock, CheckCircle, TrendingUp, Users } from "lucide-react";
import { useOrdersStore } from "../../store/orders.store";
import { KPICard } from "@/shared/components/visuals/kpi/KPICard";
import { formatCurrency } from "@/utils/currency";

export function OrderStats() {
  const { stats } = useOrdersStore();

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <KPICard 
        title="Ventas Totales" 
        value={formatCurrency(stats.totalSales)} 
        icon={DollarSign} 
        color="blue" 
      />
      <KPICard 
        title="Pendientes" 
        value={stats.pendingOrders} 
        icon={Clock} 
        color="amber" 
      />
      <KPICard 
        title="Entregados" 
        value={stats.deliveredOrders} 
        icon={CheckCircle} 
        color="emerald" 
      />
      <KPICard 
        title="Ticket Promedio" 
        value={formatCurrency(stats.averageTicket)} 
        icon={TrendingUp} 
        color="purple" 
      />
    </div>
  );
}
