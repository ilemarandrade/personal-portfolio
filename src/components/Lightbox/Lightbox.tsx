import useTranslation from "@/hooks/useTranslation";
import { useRef } from "react";

interface Props {
  src: string;
  alt: string;
  title: string;
}

export default function Lightbox({ src, alt, title }: Props) {
  const { t } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const close = () => {
    dialog.current?.close();
    trigger.current?.focus();
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="group relative block h-75 w-full overflow-hidden border-3 border-line bg-surface-alt p-0 text-left shadow-hard-md press-card focus-ring"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="size-full object-cover object-top" />
        <span className="absolute inset-x-0 bottom-0 border-t-3 border-line bg-surface px-3 py-2 font-mono text-label font-semibold uppercase text-ink group-hover:bg-primary group-hover:text-on-primary">
          {t("detail.full_page")}
        </span>
      </button>
      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && close()}
        aria-label={title}
        className="m-auto max-h-[92vh] w-[min(100%-1.5rem,1200px)] border-4 border-line bg-surface p-0 shadow-hard-lg backdrop:bg-ink/85"
      >
        <div className="flex items-center justify-between gap-4 border-b-3 border-line bg-surface px-4 py-3 text-ink">
          <span className="font-mono text-label font-semibold uppercase">
            {title}
          </span>
          <button
            type="button"
            onClick={close}
            autoFocus
            className="border-3 border-line bg-surface px-3 py-1.5 font-bold text-ink shadow-hard-xs press focus-ring"
          >
            {t("detail.close")}
          </button>
        </div>
        <div className="max-h-[calc(92vh-64px)] overflow-y-auto bg-surface-alt p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="mx-auto block h-auto max-w-full" />
        </div>
      </dialog>
    </>
  );
}
