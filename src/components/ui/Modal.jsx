import { X } from "lucide-react";
import { createPortal } from "react-dom";

export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,           
  maxWidth = "max-w-lg",
}) {
  
  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-black/70" />
      <div className={`relative w-full ${maxWidth} mx-4 rounded-xl bg-white shadow-xl ring-1 ring-black/5`}>
        {/* Header */}
        <div className="px-6 pt-5 flex justify-between items-center">
          <div>
            {title && <h2 id="modal-title" className="text-lg font-semibold text-neutral-900">{title}</h2>}
            {description && <h3 className="text-[1rem] text-neutral-600">{description}</h3>}
          </div>
          <button
            type="button"
            className="text-neutral-400 hover:text-neutral-800 hover:cursor-pointer"
            onClick={() => onClose()}
            aria-label="Cerrar notificación"
          >
            <X></X>
          </button>
        </div>
        {/* Body */}
        <div className="px-6 py-4">
          {children}
        </div>
        {/* Footer */}
        {footer && <div className="px-6 pb-5 pt-2 flex justify-end gap-3">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}