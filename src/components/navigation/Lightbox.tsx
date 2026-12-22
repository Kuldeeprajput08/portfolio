"use client";
import { useEffect, useRef, useState } from "react";

type LightboxData = { src: string; alt: string; caption?: string };

export default function Lightbox() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [img, setImg] = useState<LightboxData | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<LightboxData>).detail;
      if (!detail) return;
      setImg(detail);
      if (dlg.current && !dlg.current.open) dlg.current.showModal();
    };
    window.addEventListener("open-lightbox", onOpen);
    return () => window.removeEventListener("open-lightbox", onOpen);
  }, []);

  return (
    <dialog
      ref={dlg}
      aria-label="Screenshot zoom viewer"
      onClick={(e) => e.target === dlg.current && dlg.current?.close()}
      className="no-print m-auto w-[min(96vw,78rem)] max-h-[94svh] overflow-auto border border-[#d8d6ce]/25 bg-[#101522] p-0 text-[#f4f5f7] backdrop:bg-black/85 backdrop:backdrop-blur-sm"
    >
      {img && (
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#101522] px-5 py-3">
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-[#9a9eaa]">
              {img.caption || img.alt}
            </span>
            <button
              type="button"
              onClick={() => dlg.current?.close()}
              className="mono border border-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#f4f5f7] hover:border-[#315bff] hover:text-[#6f91ff]"
            >
              Close (Esc)
            </button>
          </div>
          <div className="bg-[#0b0f18] p-4 sm:p-6">
            <img
              src={img.src}
              alt={img.alt}
              className="raw-asset mx-auto block h-auto max-h-[82svh] w-auto max-w-full"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
