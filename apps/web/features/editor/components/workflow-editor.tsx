"use client";

import type { ReactNode } from "react";
import { useWorkflowEditor } from "../hooks/use-workflow-editor";
import { NodeInspector } from "./node-inspector";
import { WorkflowCanvas } from "./workflow-canvas";

type WorkflowEditorProps = {
  children: ReactNode;
};

export function WorkflowEditor({ children }: WorkflowEditorProps) {
  const {
    nodes,
    selectedNode,
    selectedNodeId,
    onNodesChange,
    onSelectNode,
    onClearSelection,
    onCanvasKeyDown,
  } = useWorkflowEditor();

  return (
    <>
      <WorkflowCanvas
        nodes={nodes}
        onNodesChange={onNodesChange}
        selectedNodeId={selectedNodeId}
        onSelectNode={onSelectNode}
        onClearSelection={onClearSelection}
        onKeyDown={onCanvasKeyDown}
      />
      {children}
      <NodeInspector node={selectedNode} />
    </>
  );
}
