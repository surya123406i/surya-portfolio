import type { ArchitectureNode } from "@/data/projects";

export function ArchitectureDiagram({
  nodes,
  title,
}: {
  nodes: ArchitectureNode[];
  title: string;
}) {
  const layerLabels: Record<ArchitectureNode["layer"], string> = {
    input: "01 / INPUT",
    core: "02 / CORE",
    storage: "03 / STORAGE",
    output: "04 / OUTPUT",
  };

  return (
    <div
      role="region"
      aria-label={`${title} system architecture`}
      className="mono-card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DADADA] pb-4">
        <span className="font-mono text-xs font-semibold text-[#111111]">
          Architecture Pipeline
        </span>
        <span className="font-mono text-[11px] text-[#595959]">
          4-Stage Data Flow
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {nodes.map((node, idx) => (
          <div key={node.id} className="relative flex flex-col">
            <div className="flex h-full flex-col justify-between rounded-xl border border-[#DADADA] bg-[#FAFAFA] p-4">
              <span className="font-mono text-[11px] font-medium text-[#595959]">
                {layerLabels[node.layer]}
              </span>
              <div className="mt-3">
                <h3 className="font-display text-sm font-bold text-[#111111]">
                  {node.label}
                </h3>
                <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#595959]">
                  {node.sublabel}
                </p>
              </div>
            </div>
            {idx < nodes.length - 1 && (
              <span
                aria-hidden="true"
                className="mt-2 self-center font-mono text-xs text-[#595959] md:hidden"
              >
                ↓
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
