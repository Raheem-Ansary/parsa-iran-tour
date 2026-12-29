"use client";
import { useRef } from "react";
import { ArrowRight, X } from "lucide-react";
export function Preview({
  label,
  note,
  close,
  style = "text-link",
}: {
  label: string;
  note: string;
  close: string;
  style?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className={style} onClick={() => dialog.current?.showModal()}>
        {label}
        <ArrowRight className="arrow" size={17} />
      </button>
      <dialog aria-label={label} ref={dialog}>
        <form method="dialog">
          <button aria-label={close}>
            <X />
          </button>
        </form>
        <h3>{label}</h3>
        <p>{note}</p>
      </dialog>
    </>
  );
}
