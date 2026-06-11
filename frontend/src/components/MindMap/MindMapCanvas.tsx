import { useCallback, useEffect } from "react";
import ReactFlow, { Background, Controls, MiniMap, ReactFlowProvider, useReactFlow, applyEdgeChanges, applyNodeChanges, type EdgeChange, type NodeChange } from "reactflow";
import { THEMES } from "../../constants/themes";
import { useAutoSave } from "../../hooks/useAutoSave";
import { useMindMapStore } from "../../stores/mindMapStore";
import { MindNode } from "./MindNode";

const nodeTypes = { default: MindNode };

function CanvasInner({ id }: { id: string }) {
  const store = useMindMapStore();
  const active = store.active();
  const { fitView } = useReactFlow();

  useAutoSave(active);

  const currentMatchId = store.matchedNodeIds[store.currentMatchIndex] ?? null;

  useEffect(() => {
    if (!currentMatchId) return;
    fitView({ nodes: [{ id: currentMatchId }], padding: 0.5, duration: 300 });
  }, [currentMatchId, fitView]);

  if (!active) return null;
  const theme = THEMES[active.theme as keyof typeof THEMES] ?? THEMES.business;

  const matchedSet = new Set(store.matchedNodeIds);
  const nodes = active.nodes.map((node) => ({
    ...node,
    data: {
      ...node.data,
      bg: theme.node,
      color: theme.text,
      isSearchMatch: matchedSet.has(node.id),
      isCurrentMatch: node.id === currentMatchId,
    },
  }));

  const onNodesChange = useCallback((changes: NodeChange[]) => { store.setNodesEdges(applyNodeChanges(changes, active.nodes), active.edges); }, [active.nodes, active.edges]);
  const onEdgesChange = useCallback((changes: EdgeChange[]) => { store.setNodesEdges(active.nodes, applyEdgeChanges(changes, active.edges)); }, [active.nodes, active.edges]);

  return <div id={id} className="h-full w-full">
    <ReactFlow nodeTypes={nodeTypes} nodes={nodes} edges={active.edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onNodeClick={(_, node) => store.selectNode(node.id)} fitView>
      <Background /><Controls /><MiniMap pannable zoomable nodeColor={() => theme.node} />
    </ReactFlow>
  </div>;
}

export function MindMapCanvas({ id }: { id: string }) {
  return (
    <ReactFlowProvider>
      <CanvasInner id={id} />
    </ReactFlowProvider>
  );
}
