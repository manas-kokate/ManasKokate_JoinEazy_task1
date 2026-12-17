import { useEffect, useId, useRef } from "react";

export default function Modal({ open, onClose, title, children, footer }) {
    const ref = useRef(null);
    const titleId = useId();

    // Sync `open` prop with native dialog
    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    // Click on backdrop = click on <dialog> itself (not inner content)
    const handleClick = (e) => {
        if (e.target === ref.current) onClose();
    };

    return (
        <dialog
            ref={ref}
            aria-labelledby={titleId}
            onCancel={(e) => {
                e.preventDefault(); // we control close via state
                onClose();
            }}
            onClick={handleClick}
            className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl p-0 shadow-xl backdrop:bg-slate-900/50 backdrop:backdrop-blur-sm"
        >
            <div className="p-5 sm:p-6">
                <h2 id={titleId} className="text-lg font-semibold text-slate-900">
                    {title}
                </h2>
                <div className="mt-3 text-slate-600">{children}</div>
                {footer && (
                    <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                        {footer}
                    </div>
                )}
            </div>
        </dialog>
    );
}