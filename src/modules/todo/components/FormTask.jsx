import { useCallback, useEffect, useMemo, useState } from "react";
import Modal from "../../../components/ui/Modal";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Textarea from "../../../components/ui/Textarea";
import Button from "../../../components/ui/Button";

const PRIORIDADES = [
    { value: "Alta", label: "Alta" },
    { value: "Media", label: "Media" },
    { value: "Baja", label: "Baja" },
  ];
  
const EMPTY = { titulo: "", descripcion: "", prioridad: "Media", estado: false };

export default function FormTask({ open, onClose, onSubmit, titulo="", descripcion="", task=null }) {
    const [form, setForm] = useState(EMPTY);
    const [error, setError] = useState(false);

    useEffect(() => {
      if (!open) return;
      setForm(task ? {
        titulo: task.titulo ?? "",
        descripcion: task.descripcion ?? "",
        prioridad: task.prioridad ?? "Media",
        estado: !!task.estado,
      } : EMPTY);
      setError(false);
    }, [open, task]);

    const isValid = useMemo(() => form.titulo.trim().length > 0, [form.titulo]);
    const set = useCallback((patch) => setForm(prev => ({ ...prev, ...patch })), []);

    const handleSubmit = useCallback((e) => {
      e.preventDefault();
      if (!isValid) { setError(true); return; }
      onSubmit?.(form);
      setError(false);
      onClose?.();          
      setForm(EMPTY);
    }, [isValid, form, onSubmit, onClose]);

    const handleCancel = useCallback((e) => {
      e?.preventDefault?.();
      setError(false);
      onClose?.();
    }, [onClose]);
  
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
            label="Título"
            placeholder="Nombre de la tarea"
            value={form.titulo}
            onChange={(e) => set({ titulo: e.target.value })}
            required
            error = {error ? "Debe ingresar un titulo a la tarea" : ""}
          />
          <Select
            label="Prioridad"
            value={form.prioridad}
            onChange={(e) => set({ prioridad: e.target.value })}
          >
            {PRIORIDADES.map(p => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </Select>
          <Textarea
            label="Descripción"
            placeholder="Descripción opcional"
            rows={4}
            value={form.descripcion}
            onChange={(e) => set({ descripcion: e.target.value })}
          />
        </form>
      </Modal>
    );
  }