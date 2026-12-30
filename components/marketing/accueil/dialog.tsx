import { useEffect, useRef, type ReactNode } from "react";

export function Dialog({
  id,
  title,
  children,
  onDismiss,
}: {
  id: string;
  title: string;
  children: ReactNode;
  onDismiss: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      id={id}
      aria-labelledby={id + "-title"}
      onClose={(e) => {
        if (!e.currentTarget.open) onDismiss();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } =
          event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < left ||
          event.clientX > right ||
          event.clientY < top ||
          event.clientY > bottom
        )
          event.currentTarget.close();
      }}
    >
      <div className="dialoghead">
        <h2 className="over" id={id + "-title"}>
          {title}
        </h2>
        <button
          type="button"
          className="close"
          aria-label="Fermer"
          onClick={() => ref.current?.close()}
        >
          <svg aria-hidden="true">
            <use href="#close" />
          </svg>
        </button>
      </div>
      {children}
    </dialog>
  );
}
