import { THEMES } from "../../constants/themes";
import { useMindMapStore } from "../../stores/mindMapStore";
import { exportJson, exportMarkdown, exportPng } from "../../utils/exporters";
import { Button } from "../common/Button";

export function Toolbar({ canvasId }: { canvasId: string }) {
  const store = useMindMapStore();
  const active = store.active();
  const matchCount = store.matchedNodeIds.length;
  const matchLabel = store.searchQuery.trim()
    ? matchCount > 0
      ? `${store.currentMatchIndex + 1}/${matchCount}`
      : "0/0"
    : "";

  return <div className="flex flex-wrap items-center gap-2 border-b bg-white p-3">
    <Button onClick={store.addChild}>添加子节点</Button><Button onClick={store.addSibling}>添加同级</Button><Button onClick={store.removeSelected}>删除节点</Button>
    <select className="rounded-md border p-2" value={active?.theme} onChange={(e) => store.setTheme(e.target.value)}>{Object.entries(THEMES).map(([key, val]) => <option key={key} value={key}>{val.name}</option>)}</select>
    <Button onClick={() => exportJson(active)}>导出 JSON</Button><Button onClick={() => exportMarkdown(active)}>导出 Markdown</Button><Button onClick={() => exportPng(document.getElementById(canvasId)!, active.name)}>导出 PNG</Button>
    <div className="ml-auto flex items-center gap-1">
      <div className="relative">
        <input
          type="text"
          placeholder="搜索节点..."
          className="w-44 rounded-md border px-3 py-1.5 text-sm outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
          value={store.searchQuery}
          onChange={(e) => store.setSearch(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") store.searchNext(); }}
        />
        {store.searchQuery && (
          <button
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded px-1 text-xs text-gray-400 hover:text-gray-600"
            onClick={() => store.clearSearch()}
          >✕</button>
        )}
      </div>
      {matchLabel && <span className="min-w-[3rem] text-center text-xs text-gray-500">{matchLabel}</span>}
    </div>
  </div>;
}
