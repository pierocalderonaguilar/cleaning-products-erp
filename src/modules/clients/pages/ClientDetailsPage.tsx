import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, Edit, Mail, Phone, MapPin, CreditCard, Calendar, ShieldCheck } from "lucide-react";
import { useClientsStore } from "../store/clients.store";
import { PATHS } from "@/constants/paths";
import { LoadingScreen } from "@/shared/components/feedback/LoadingScreen";
import { formatCurrency } from "@/utils/currency";
import { formatDate } from "@/utils/date";
import { cn } from "@/utils/utils";

export default function ClientDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getClientById, isLoading, fetchClients, clients } = useClientsStore();
  const [client, setClient] = useState<any>(null);

  useEffect(() => {
    if (clients.length === 0) {
      fetchClients();
    }
  }, [clients, fetchClients]);

  useEffect(() => {
    if (id) {
      const found = getClientById(id);
      if (found) {
        setClient(found);
      }
    }
  }, [id, getClientById, clients]);

  if (!client && isLoading) return <LoadingScreen />;
  if (!client) return <div className="text-center py-20 font-bold text-slate-500">Cliente no encontrado</div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(PATHS.CLIENTES)}
            className="h-10 w-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{client.name}</h1>
              <span className={cn(
                "px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider",
                client.status === 'ACTIVE' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
              )}>
                {client.status}
              </span>
            </div>
            <p className="text-slate-500 mt-1">Código: {client.code} • ID Fiscal: {client.taxId}</p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate(`${PATHS.CLIENTES}/editar/${client.id}`)}
          className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
        >
          <Edit className="h-4 w-4" />
          Editar Información
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Info Cards */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Mail className="h-5 w-5 text-blue-600" />
                Contacto
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Responsable</p>
                  <p className="text-sm font-semibold text-slate-700">{client.contactName}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Correo</p>
                  <p className="text-sm font-semibold text-slate-700">{client.email}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Teléfono</p>
                  <p className="text-sm font-semibold text-slate-700">{client.phone}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-emerald-600" />
                Ubicación
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Zona</p>
                  <p className="text-sm font-semibold text-slate-700">{client.zone}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Dirección</p>
                  <p className="text-sm font-semibold text-slate-700 leading-relaxed">{client.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-purple-600" />
              Historial de Actividad
            </h3>
            <div className="h-40 flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-2xl">
              Próximamente: Línea de tiempo de pedidos y pagos.
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white shadow-xl shadow-blue-200">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Resumen de Cuenta
            </h3>
            <div className="space-y-6">
              <div>
                <p className="text-blue-100/70 text-xs font-bold uppercase tracking-widest">Saldo Actual</p>
                <p className="text-3xl font-extrabold">{formatCurrency(client.balance)}</p>
              </div>
              <div className="pt-6 border-t border-white/10">
                <div className="flex justify-between items-end mb-2">
                  <p className="text-blue-100/70 text-xs font-bold uppercase">Límite de Crédito</p>
                  <p className="text-sm font-bold">{formatCurrency(client.creditLimit)}</p>
                </div>
                <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full transition-all",
                      client.balance / client.creditLimit > 0.8 ? "bg-amber-400" : "bg-emerald-400"
                    )}
                    style={{ width: `${Math.min((client.balance / client.creditLimit) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-600" />
              Categorización
            </h3>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Categoría</p>
              <p className="text-lg font-bold text-slate-800">{client.category}</p>
            </div>
            <div className="mt-6">
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">Miembro desde</p>
              <p className="text-sm font-semibold text-slate-700">{formatDate(client.createdAt)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
