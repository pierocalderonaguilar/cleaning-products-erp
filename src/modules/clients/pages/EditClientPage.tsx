import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { ClientForm } from "../components/ClientForm/ClientForm";
import { useClientsStore } from "../store/clients.store";
import { PATHS } from "@/constants/paths";
import { LoadingScreen } from "@/shared/components/feedback/LoadingScreen";

export default function EditClientPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getClientById, updateClient, isLoading, fetchClients, clients } = useClientsStore();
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

  const handleSubmit = async (data: any) => {
    if (id) {
      try {
        await updateClient(id, data);
        navigate(PATHS.CLIENTES);
      } catch (error) {
        console.error("Error updating client", error);
      }
    }
  };

  if (!client && isLoading) return <LoadingScreen />;
  if (!client) return <div className="text-center py-20 font-bold text-slate-500">Cliente no encontrado</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(PATHS.CLIENTES)}
          className="h-10 w-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Editar Cliente</h1>
          <p className="text-slate-500 mt-1">Actualizando datos de {client.name}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
        <ClientForm 
          initialData={client}
          onSubmit={handleSubmit} 
          onCancel={() => navigate(PATHS.CLIENTES)} 
          isSubmitting={isLoading}
        />
      </div>
    </div>
  );
}
