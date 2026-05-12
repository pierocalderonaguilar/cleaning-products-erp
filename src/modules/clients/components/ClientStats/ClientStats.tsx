import { Users, UserCheck, Clock, Star } from "lucide-react";
import { useClientsStore } from "../../store/clients.store";
import { cn } from "@/utils/utils";

export function ClientStats() {
  const { stats } = useClientsStore();

  const cards = [
    { title: "Total Clientes", value: stats.total, icon: Users, color: "blue" },
    { title: "Activos", value: stats.active, icon: UserCheck, color: "emerald" },
    { title: "Prospectos", value: stats.pending, icon: Clock, color: "amber" },
    { title: "Clientes Top", value: stats.top, icon: Star, color: "purple" },
  ];

  const colorMap = {
    blue: "bg-blue-50 text-blue-600 border-blue-100 shadow-blue-100/50",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100 shadow-emerald-100/50",
    amber: "bg-amber-50 text-amber-600 border-amber-100 shadow-amber-100/50",
    purple: "bg-purple-50 text-purple-600 border-purple-100 shadow-purple-100/50",
  };

  const iconBgMap = {
    blue: "bg-blue-600",
    emerald: "bg-emerald-600",
    amber: "bg-amber-600",
    purple: "bg-purple-600",
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.title} className={cn("bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all")}>
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{card.title}</p>
            <h3 className="text-2xl font-extrabold text-slate-900">{card.value}</h3>
          </div>
          <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110", iconBgMap[card.color as keyof typeof iconBgMap])}>
            <card.icon className="h-6 w-6" />
          </div>
        </div>
      ))}
    </div>
  );
}
