import { categoryMeta, nodeMap, type NeuralNode } from "@/data/neuralBrain";

export default function BrainPanel({
  node,
  connectedNodes,
  onSelect,
  onClose,
}: {
  node: NeuralNode;
  connectedNodes: NeuralNode[];
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  const cat = categoryMeta[node.category];
  const projectNodes = node.relatedProjects
    .map((id) => nodeMap.get(id))
    .filter((n): n is NeuralNode => Boolean(n));

  return (
    <div
      role="region"
      aria-live="polite"
      aria-label={`Details for ${node.name}`}
      className="border border-[#523d24] bg-[#100c08]/95 p-5 text-[#f2efe8] shadow-[0_20px_60px_rgba(0,0,0,0.62)] backdrop-blur-sm"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#342617] pb-3">
        <div>
          <p className="mono flex items-center gap-2 text-[9px] uppercase tracking-[0.22em] text-[#bdb9b0]">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: cat.color, boxShadow: `0 0 8px ${cat.glow}` }}
            />
            {cat.label}
            {node.status && (
              <>
                <span className="text-white/25">·</span>
                <span className="text-[#e6e2da]">{node.status}</span>
              </>
            )}
          </p>
          <h3 className="display mt-1 text-xl font-medium text-[#f2efe8]">
            {node.name}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close node details"
          className="mono shrink-0 border border-[#4a3722] px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-[#c7b397] transition-colors hover:border-[#f5be5b] hover:text-[#fff1c2]"
        >
          Close ✕
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[#d9d6cf]">
        {node.description}
      </p>

      <div className="mt-3.5 border-l pl-3" style={{ borderColor: `${cat.color}99` }}>
        <p className="mono text-[8.5px] uppercase tracking-[0.2em]" style={{ color: cat.color }}>
          How I&apos;ve Used It
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#c6c3bc]">
          {node.experience}
        </p>
      </div>

      {projectNodes.length > 0 && (
        <div className="mt-4 border-t border-[#342617] pt-3">
          <p className="mono mb-2 text-[9px] uppercase tracking-[0.2em] text-[#b89f7c]">
            Related Projects
          </p>
          <div className="flex flex-wrap gap-1.5">
            {projectNodes.map((pn) => (
              <button
                key={pn.id}
                type="button"
                onClick={() => onSelect(pn.id)}
                className="mono border border-[#8f6428] bg-[#24180b] px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] text-[#ffd88a] transition-colors hover:border-[#ffd278] hover:text-[#fff6dc]"
              >
                {pn.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {connectedNodes.length > 0 && (
        <div className="mt-4 border-t border-[#342617] pt-3">
          <p className="mono mb-2 text-[9px] uppercase tracking-[0.2em] text-[#b89f7c]">
            Connected Technologies ({connectedNodes.length})
          </p>
          <div className="flex flex-wrap gap-1.5">
            {connectedNodes.slice(0, 12).map((cn) => (
              <button
                key={cn.id}
                type="button"
                onClick={() => onSelect(cn.id)}
                className="mono border border-[#463522] px-2 py-0.5 text-[9px] text-[#e6dac6] transition-colors hover:border-[#f5be5b] hover:text-[#fff1c2]"
              >
                {cn.shortLabel || cn.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {node.links && node.links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-4 border-t border-[#342617] pt-3">
          {node.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="mono text-[10px] uppercase tracking-[0.16em] text-[#ffd278] underline decoration-[#9e7232] underline-offset-4 transition-colors hover:text-[#fff4d4] hover:decoration-[#ffd278]"
            >
              {l.label} {l.external ? "↗" : "→"}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
