"use client";

import { useCallback, useState, type KeyboardEvent } from "react";
import type { OnNodesChange } from "@xyflow/react";
import { PREVIEW_NODES } from "../fixtures/workflow-preview";
import type { WorkflowPreviewNode as PreviewNode } from "../interfaces/workflow-preview";

export function useWorkflowEditor() {
  const [nodes, setNodes] = useState<PreviewNode[]>(() =>
    PREVIEW_NODES.map((node) => ({
      ...node,
      ariaRole: "button",
      ariaLabel: `${node.data.title}, ${node.data.typeLabel}`,
      domAttributes: {
        "aria-controls": "node-inspector",
        "aria-describedby":
          "workflow-canvas-instructions workflow-selection-status",
      },
    })),
  );

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Preserve the owner's functional updater: each drag uses the current nodes.
  const onNodesChange = useCallback<OnNodesChange<PreviewNode>>(
    (changes) => setNodes((currentNodes) => changes.applyTo(currentNodes)),
    [],
  );

  const selectedNode = nodes.find((node) => node.id === selectedNodeId);

  const onSelectNode = useCallback(
    (nodeId: string) => setSelectedNodeId(nodeId),
    [],
  );

  const onClearSelection = useCallback(() => setSelectedNodeId(null), []);

  const onCanvasKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === "Escape") {
        event.preventDefault();

        onClearSelection();

        return;
      }

      // Only node wrappers activate inspection; viewport controls keep native keys.
      if (!(event.target instanceof HTMLElement)) return;

      const nodeId = event.target.closest<HTMLElement>(
        ".react-flow__node[data-id]",
      )?.dataset.id;

      if (nodeId && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();

        onSelectNode(nodeId);
      }
    },
    [onClearSelection, onSelectNode],
  );

  return {
    nodes,
    selectedNode,
    selectedNodeId: selectedNode?.id ?? null,
    onNodesChange,
    onSelectNode,
    onClearSelection,
    onCanvasKeyDown,
  };
}
