import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { ClientForm } from "../components/ClientForm/ClientForm";
import { useClientsStore } from "../store/clients.store";
import { PATHS } from "@/constants/paths";

export default function CreateClientPage() {
  const navigate = useNavigate();
  const { createClient, isLoading } = useClientsStore();

  const handleSubmit = async (data: any) => {
    try {
      await createClient(data);
      navigate(PATHS.CLIENTES);
    } catch (error) {
      console.error("Error creating client", error);
    }
  };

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
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Nuevo Cliente</h1>
          <p className="text-slate-500 mt-1">Registra una nueva empresa en el sistema.</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
        <ClientForm 
          onSubmit={handleSubmit} 
          onCancel={() => navigate(PATHS.CLIENTES)} 
          isSubmitting={isLoading}
        />
      </div>
    </div>
  );
}
