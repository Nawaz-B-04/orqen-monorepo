"use client";

import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
} from "@xyflow/react";
import type { OnNodesChange } from "@xyflow/react";
import type { KeyboardEvent } from "react";
import { PREVIEW_EDGES } from "../fixtures/workflow-preview";
import type { WorkflowPreviewNode as PreviewNode } from "../interfaces/workflow-preview";
import { WorkflowPreviewNode } from "./workflow-preview-node";
import { WorkflowSelectionContext } from "./workflow-selection-context";

// Keep component registrations stable across renders.
const nodeTypes = { preview: WorkflowPreviewNode };

// React Flow 13 treats numeric padding as pixels. Reserve room for the caption/controls.
const fitViewOptions = {
  padding: { top: 64, right: 24, bottom: 56, left: 24 },
  minZoom: 0.4,
  maxZoom: 1,
};

type WorkflowCanvasProps = {
  nodes: PreviewNode[];
  onNodesChange: OnNodesChange<PreviewNode>;
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
  onClearSelection: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
};

export function WorkflowCanvas({
  nodes,
  onNodesChange,
  selectedNodeId,
  onSelectNode,
  onClearSelection,
  onKeyDown,
}: WorkflowCanvasProps) {
  return (
    <section
      id="workflow-canvas"
      aria-labelledby="workflow-canvas-title"
      onKeyDown={onKeyDown}
      className="relative h-80 min-h-0 min-w-0 overflow-hidden border-b border-line bg-canvas workspace:col-start-2 workspace:row-start-1 workspace:h-auto workspace:border-b-0"
    >
      <div className="pointer-events-none absolute top-3 left-3 z-10">
        <h2 id="workflow-canvas-title" className="text-ui font-semibold">
          Workflow canvas
        </h2>
        <p className="text-label text-muted-foreground">
          Sample · click to inspect · drag to move · not saved
        </p>
      </div>
      <p id="workflow-canvas-instructions" className="sr-only">
        Press Enter or Space on a node to inspect it. Escape clears selection.
        Node positions are not saved.
      </p>
      <WorkflowSelectionContext value={selectedNodeId}>
        <ReactFlow
          className="orqen-flow"
          aria-label="Sample workflow with movable, inspectable nodes; positions are not saved"
          nodes={nodes}
          edges={PREVIEW_EDGES}
          onNodesChange={onNodesChange}
          onNodeClick={(_, node) => onSelectNode(node.id)}
          onNodeDragStart={(_, node) => onSelectNode(node.id)}
          onPaneClick={onClearSelection}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={fitViewOptions}
          minZoom={0.4}
          maxZoom={1.5}
          nodesDraggable={true}
          nodesConnectable={false}
          nodesFocusable={true}
          disableKeyboardA11y={true}
          edgesFocusable={false}
          edgesReconnectable={false}
          elementsSelectable={false}
          selectNodesOnDrag={false}
          selectionOnDrag={false}
          deleteKeyCode={null}
          selectionKeyCode={null}
          multiSelectionKeyCode={null}
          zoomActivationKeyCode={null}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          preventScrolling={false}
          defaultMarkerColor={null}
          attributionPosition="bottom-left"
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={24}
            size={0.7}
            color="var(--color-canvas-dot)"
            patternClassName="opacity-65"
          />
          <Controls
            position="bottom-right"
            orientation="horizontal"
            showInteractive={false}
            fitViewOptions={fitViewOptions}
            aria-label="Canvas viewport controls"
          />
        </ReactFlow>
      </WorkflowSelectionContext>
    </section>
  );
}
