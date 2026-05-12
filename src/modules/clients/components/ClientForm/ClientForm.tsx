import { useState } from "react";
import { FormInput } from "@/shared/components/forms/FormInput";
import { FormSelect } from "@/shared/components/forms/FormSelect";
import { FormTextarea } from "@/shared/components/forms/FormTextarea";
import { FormActions } from "@/shared/components/forms/FormActions";
import type { Client } from "../../types/client.types";
import { ClientStatus } from "@/types/enums.types";

interface ClientFormProps {
  initialData?: Partial<Client>;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export function ClientForm({ initialData, onSubmit, onCancel, isSubmitting }: ClientFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    code: initialData?.code || "",
    taxId: initialData?.taxId || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    address: initialData?.address || "",
    zone: initialData?.zone || "",
    contactName: initialData?.contactName || "",
    creditLimit: initialData?.creditLimit || 0,
    status: initialData?.status || ClientStatus.ACTIVE,
    category: initialData?.category || 'REGULAR',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "El nombre de la empresa es requerido";
    if (!formData.code) newErrors.code = "El código de cliente es requerido";
    if (!formData.taxId) newErrors.taxId = "La identificación fiscal es requerida";
    if (!formData.email) {
      newErrors.email = "El correo es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Formato de correo inválido";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      await onSubmit(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Basic Info */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Información General</h3>
          <FormInput 
            label="Nombre de la Empresa" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            error={errors.name}
            placeholder="Ej: Limpieza Total S.A."
          />
          <div className="grid grid-cols-2 gap-4">
            <FormInput 
              label="Código Cliente" 
              name="code" 
              value={formData.code} 
              onChange={handleChange} 
              error={errors.code}
              placeholder="CL-001"
            />
            <FormInput 
              label="RUC / VAT" 
              name="taxId" 
              value={formData.taxId} 
              onChange={handleChange} 
              error={errors.taxId}
              placeholder="30-XXXXXXXX-X"
            />
          </div>
          <FormSelect 
            label="Estado Comercial" 
            name="status" 
            value={formData.status} 
            onChange={handleChange}
            options={[
              { value: ClientStatus.ACTIVE, label: "Activo" },
              { value: ClientStatus.PROSPECT, label: "Prospecto" },
              { value: ClientStatus.INACTIVE, label: "Inactivo" },
              { value: ClientStatus.SUSPENDED, label: "Suspendido" },
            ]}
          />
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Contacto y Ubicación</h3>
          <FormInput 
            label="Contacto Principal" 
            name="contactName" 
            value={formData.contactName} 
            onChange={handleChange}
            placeholder="Nombre del responsable"
          />
          <div className="grid grid-cols-2 gap-4">
            <FormInput 
              label="Teléfono" 
              name="phone" 
              value={formData.phone} 
              onChange={handleChange}
              placeholder="+54 XXXXXXXX"
            />
            <FormInput 
              label="Correo Electrónico" 
              name="email" 
              type="email" 
              value={formData.email} 
              onChange={handleChange} 
              error={errors.email}
              placeholder="email@empresa.com"
            />
          </div>
          <FormInput 
            label="Zona / Región" 
            name="zone" 
            value={formData.zone} 
            onChange={handleChange}
            placeholder="Ej: Norte, CABA, etc."
          />
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Detalles Operativos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormInput 
            label="Límite de Crédito ($)" 
            name="creditLimit" 
            type="number" 
            value={formData.creditLimit} 
            onChange={handleChange}
          />
          <FormSelect 
            label="Categoría" 
            name="category" 
            value={formData.category} 
            onChange={handleChange}
            options={[
              { value: "REGULAR", label: "Regular" },
              { value: "PREMIUM", label: "Premium" },
              { value: "WHOLESALE", label: "Mayorista" },
            ]}
          />
        </div>
        <FormTextarea 
          label="Dirección Completa" 
          name="address" 
          value={formData.address} 
          onChange={handleChange}
          placeholder="Calle, número, localidad..."
        />
      </div>

      <FormActions 
        onCancel={onCancel} 
        isSubmitting={isSubmitting} 
        submitLabel={initialData ? "Actualizar Cliente" : "Crear Cliente"}
      />
    </form>
  );
}
