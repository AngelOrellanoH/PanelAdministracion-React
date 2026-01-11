import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Button from "./Button";


const ConfirmCtx = createContext(null);

export function ConfirmProvider({children}){
    const [open, setOpen] = useState(false);
    const resolverRef = useRef(null);

    const [options, setOptions] = useState({
        titulo: "¿Estas Seguro?",
        descripcion: "Esta accion es irreversible.",
        cancelText: "Cancelar",
        confirmText: "Aceptar",
        cancelVariant: "outline",
        confirmVariant: "danger"
    });

    const confirm = useCallback((opts ={}) => {
        setOptions((prev) => ({...prev, ...opts}));
        setOpen(true);
        return new Promise((resolve) =>{
            resolverRef.current = resolve;
        });
    }, []);

    const handleClose = useCallback((result) => {
        setOpen(false);
        resolverRef.current?.(result);
        resolverRef.current = null;
    }, []);

    const value = useMemo(() => ({confirm}), [confirm]);


    return (
        <ConfirmCtx.Provider value={value}>
            {children}
            {open && createPortal(
                <ConfirmDialog 
                    open={open}
                    onCancel={() => handleClose(false)}
                    onConfirm = {() => handleClose(true)}
                    {...options}
                />, document.body
            )}
        </ConfirmCtx.Provider>
    );
}

export const useConfirm = () => {
    const ctx = useContext(ConfirmCtx);
    if(!ctx) throw new Error("useConfirm debe usarse dentro de un Provider");

    return ctx.confirm;
}



//UI del cuadro de confirmacion, que se usa en el portal
function ConfirmDialog({
    open, titulo, descripcion, cancelText, confirmText, cancelVariant="outline", confirmVariant="danger", onCancel, onConfirm
}){

    const onBackdrop = (e) => { if (e.target === e.currentTarget) onCancel(); };

    return (
        <div
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="confirm-title"
            className="fixed inset-0 z-50 flex items-center justify-center"
            onClick={onBackdrop}
        >
        
            <div className="absolute inset-0 bg-white/40 backdrop-blur-sm" />
            
            <div className="relative mx-4 w-full max-w-lg rounded-xl bg-white shadow-xl ring-1 ring-black/5 p-6">

                <h2 id="confirm-title" className="text-xl font-semibold text-neutral-900">
                    {titulo}
                </h2>
                {descripcion && (
                    <p className="mt-2 text-sm text-neutral-600">{descripcion}</p>
                )}

                <div className="mt-6 flex justify-end gap-3">
                    <Button
                        type="button"
                        onClick={onCancel}
                        variant={cancelVariant}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        type="button"
                        onClick={onConfirm}
                        variant={confirmVariant}
                    >
                        {confirmText}
                    </Button>
                    
                </div>
            </div>
        </div> 
    )
}