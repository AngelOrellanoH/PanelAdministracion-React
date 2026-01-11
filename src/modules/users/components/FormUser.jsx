import { useCallback, useEffect, useMemo, useState } from "react";
import Modal from "../../../components/ui/Modal";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";

const ROLES = [
    { value: "Usuario", label: "Usuario" },
    { value: "Administrador", label: "Administrador" },
    { value: "Analista", label: "Analista" },
    { value: "Supervisor", label: "Supervisor" },
    { value: "Desarrollador", label: "Desarrollador" },
    { value: "Diseñador", label: "Diseñador" },
];

const DEPARTAMENTOS = [
    { value: "Ventas", label: "Ventas" },
    { value: "Soporte", label: "Soporte" },
    { value: "Operaciones", label: "Operaciones" },
    { value: "Finanzas", label: "Finanzas" },
    { value: "Marketing", label: "Marketing" },
    { value: "Recursos Humanos", label: "Recursos Humanos" },
    { value: "TI", label: "TI" },
];


const EMPTY = { nombreCompleto: "", email: "", rol: "Usuario", estado: true, departamento: "Soporte" };

const isEmail = (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export default function FormUser({ open, onClose, onSubmit, titulo="", descripcion="", user=null }) {
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({ nombre: "", email: "" });

    useEffect(() => {
      if (!open) return;
      setForm(user ? {
        nombreCompleto: user.nombreCompleto ?? "",
        email: user.email ?? "",
        rol: user.rol ?? "Usuario",
        estado: true,
        departamento: user.departamento ?? "Soporte",
      } : EMPTY);
      setErrors({ nombre: "", email: "" });
    }, [open, user]);

    const validateName = useCallback((v) => {
        return v.trim().length > 0 ? "" : "Debe ingresar un nombre para el usuario";
      }, []);
    
      const validateEmail = useCallback((v) => {
        if (v.trim().length === 0) return "Debe ingresar un email para el usuario";
        return isEmail(v) ? "" : "Ingrese un email válido (ej. usuario@dominio.com)";
      }, []);

    const set = useCallback((patch) => setForm(prev => ({ ...prev, ...patch })), []);

    const handleSubmit = useCallback(
        (e) => {
        e.preventDefault();

        const nombreErr = validateName(form.nombreCompleto);
        const emailErr = validateEmail(form.email);

        setErrors({ nombre: nombreErr, email: emailErr });
        if (nombreErr || emailErr) return;

        onSubmit?.(form);
        setErrors({ nombre: "", email: "" });
        setForm(EMPTY);
        onClose?.();
        },
        [form, onSubmit, onClose, validateName, validateEmail]
    );

    const handleCancel = useCallback(
        (e) => {
        e?.preventDefault?.();
        setErrors({ nombre: "", email: "" });
        onClose?.();
        },
        [onClose]
    );
  
    return (
      <Modal
        open={open}
        onClose={handleCancel}
        title={titulo}
        description={descripcion}
        footer={
          <>
            <Button variant="outline" onClick={handleCancel}>Cancelar</Button>
            <Button onClick={handleSubmit}>Guardar</Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input
                label="Nombre Completo"
                placeholder="Nombre del Usuario"
                value={form.nombreCompleto}
                onChange={(e) => set({ nombreCompleto: e.target.value })}
                required
                error={errors.nombre}
            />
            <Input
                label="Email"
                placeholder="Email del Usuario"
                value={form.email}
                onChange={(e) => set({ email: e.target.value })}
                required
                type="email"
                error={errors.email}
            />
            <Select
                label="Rol"
                value={form.rol}
                onChange={(e) => set({ rol: e.target.value })}
            >
                {ROLES.map(p => (
                <option key={p.value} value={p.value}>{p.label}</option>
                ))}
            </Select>
            <Select
                label="Departamento"
                value={form.departamento}
                onChange={(e) => set({ departamento: e.target.value })}
            >
                {DEPARTAMENTOS.map(p => (
                <option key={p.value} value={p.value}>{p.label}</option>
                ))}
            </Select>
        </form>
      </Modal>
    );
}