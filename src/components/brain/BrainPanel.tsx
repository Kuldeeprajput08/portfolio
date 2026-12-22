import { regions, type NeuralNode } from "@/data/neuralBrain";

export default function BrainPanel({
  node,
  connectedNodes,
  onSelect,
  onReset,
}: {
  node: NeuralNode;
  connectedNodes: NeuralNode[];
  onSelect: (id: string) => void;
  onReset: () => void;
}) {
  const reg = regions[node.region];

  return (
    <div
      role="region"
      aria-live="polite"
      aria-label={`Details for ${node.label}`}
      className="border border-[#3f3d39] bg-[#161614] p-5 text-[#F2EFE8] transition-all"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#3a3834] pb-3">
        <div>
          <p className="mono text-[9px] uppercase tracking-[0.22em] text-[#bdb9b0]">
            {reg.label} · {node.role}
          </p>
          <h3 className="display mt-1 text-xl font-medium text-[#F2EFE8]">
            {node.label}
          </h3>
          {node.subtitle && (
            <p className="mt-0.5 text-xs text-[#9e9a92]">{node.subtitle}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onReset}
          className="mono shrink-0 border border-[#3f3d39] px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-[#9e9a92] transition-colors hover:border-[#f4f1ea] hover:text-[#f4f1ea]"
        >
          Reset ✕
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[#d4d0c7]">
        {node.description}
      </p>

      {(node.meta || node.status) && (
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {node.status && (
            <span className="mono border border-[#d6d2c9]/55 bg-[#ede9e0]/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-[#ede9e0]">
              {node.status}
            </span>
          )}
          {node.meta?.map((m) => (
            <span
              key={m}
              className="mono border border-[#3f3d39] px-2 py-0.5 text-[9px] text-[#9e9a92]"
            >
              {m}
            </span>
          ))}
        </div>
      )}

      {connectedNodes.length > 0 && (
        <div className="mt-4 border-t border-[#3a3834] pt-3">
          <p className="mono mb-2 text-[9px] uppercase tracking-[0.2em] text-[#9e9a92]">
            Connected ({connectedNodes.length})
          </p>
          <div className="flex flex-wrap gap-1.5">
            {connectedNodes.slice(0, 10).map((cn) => (
              <button
                key={cn.id}
                type="button"
                onClick={() => onSelect(cn.id)}
                className="mono border border-[#5a5751] px-2 py-0.5 text-[9px] text-[#e6e2da] transition-colors hover:border-[#f4f1ea] hover:text-white"
              >
                {cn.shortLabel || cn.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {node.links && node.links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-3 border-t border-[#3a3834] pt-3">
          {node.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="mono text-[10px] uppercase tracking-[0.16em] text-[#f2efe8] underline underline-offset-4 transition-colors hover:text-[#bdb9b0]"
            >
              {l.label} {l.external ? "↗" : "→"}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
