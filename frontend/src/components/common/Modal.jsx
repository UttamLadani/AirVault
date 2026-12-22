
import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

const Modal = ({
  isOpen = false,
  onClose,
  title,
  children,
  footer,
  size = "md",
}) => {
  const dialogRef = useRef(null);
  const titleId = useId();

  const sizes = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };

  // Open and close modal
  useEffect(() => {
    const dialog = dialogRef.current;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Disable background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
      className={`
        fixed inset-0 m-auto
        w-[calc(100%-2rem)]
        ${sizes[size] || sizes.md}
        max-h-[90vh]
        overflow-y-auto
        rounded-2xl bg-white
        p-0 shadow-2xl
        backdrop:bg-black/50
      `}
    >

      {/* Modal Container */}
      <div>

        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">

          <h2
            id={titleId}
            className="text-xl font-bold text-slate-900"
          >
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={22} />
          </button>

        </div>

        {/* Modal Body */}
        <div className="px-6 py-5 text-slate-600">
          {children}
        </div>

        {/* Modal Footer */}
        {footer && (
          <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 px-6 py-4">
            {footer}
          </div>
        )}

      </div>

    </dialog>
  );
};

export default Modal;
