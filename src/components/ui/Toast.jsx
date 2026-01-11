import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { CircleX } from 'lucide-react';


const ToastCtx = createContext(null);
let idSeq = 0;

export function ToastProvider({children}){
    const [items, setItems] = useState([]);

    const startDismiss = useCallback((id) => {
        setItems(prev => prev.map(t => t.id === id ? { ...t, visible: false } : t));
        setTimeout(() => {
          setItems(prev => prev.filter(t => t.id !== id));
        }, 400);
      }, []);

    const push = useCallback ((type, message, opts = {}) => {
        const id = ++idSeq;
        const duration = opts.duration ?? 3000;
        const item = {id, type, message, duration, visible:false};
        setItems((prev) => [...prev, item]);

        requestAnimationFrame(() => {
            setItems(prev => prev.map(t => t.id === id ? { ...t, visible: true } : t));
          });

          setTimeout(() => startDismiss(id), duration);

        return id;
    }, [startDismiss]);

    const dismiss = useCallback((id) => {
        startDismiss(id);
    }, [startDismiss]);

    const api = useMemo(() => ({
        success: (m, o) => push("success", m ,o),
        info: (m,o) => push("info", m,o),
        error: (m,o) => push("error", m, o),
        dismiss,
    }), [push, dismiss]);

    return (
        <ToastCtx.Provider value={api}>
            {children}
            {createPortal(
                <ToastView 
                    items={items}
                    onDismiss={dismiss}
                />, document.body
            )}
        </ToastCtx.Provider>
    )
}


export const useToast = () => {
    const ctx = useContext(ToastCtx);
    if(!ctx) throw new Error("useToast debe usarse dentro de un Provider")
    return ctx
};

function ToastView({items, onDismiss}){
    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
            {items.map(({ id, type, message, visible }) => (
                <div
                    key={id}
                    className={`min-w-[240px] rounded-lg border px-3 py-2 text-sm shadow-md ${
                        type === "success" ? "border-green-700 text-green-700 bg-green-100/70" :
                        type === "error"   ? "border-red-600  text-red-700  bg-red-100/70"   :
                        "border-neutral-600 bg-neutral-100/70"
                    } transition-all duration-400 ease-out transform ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"}`}
                >
                    <div className="flex items-start justify-between gap-3">
                        <p>{message}</p>
                        <button
                            type="button"
                            className="text-neutral-400 hover:text-neutral-600 hover:cursor-pointer"
                            onClick={() => onDismiss(id)}
                            aria-label="Cerrar notificación"
                        >
                            <CircleX></CircleX>
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}