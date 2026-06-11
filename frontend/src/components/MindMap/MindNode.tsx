import type { NodeProps } from "reactflow";

export function MindNode({ data, selected }: NodeProps) {
  const matchRing = data.isCurrentMatch
    ? "ring-2 ring-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]"
    : data.isSearchMatch
      ? "ring-2 ring-yellow-400 shadow-[0_0_6px_rgba(250,204,21,0.4)]"
      : "";
  return <div className={`rounded-lg border px-4 py-2 shadow-sm transition-shadow duration-200 ${selected ? "ring-2 ring-blue-500" : ""} ${matchRing}`} style={{ background: data.bg, color: data.color }}>
    <span className="mr-2">{data.icon}</span>{data.label}
  </div>;
}
