import { Handle, type NodeProps } from "@xyflow/react";
import { useContext } from "react";
import { cn } from "@/lib/utils";
import type { WorkflowPreviewNode as PreviewNode } from "../interfaces/workflow-preview";
import { NodeTypeIcon } from "./node-type-icon";
import { WorkflowSelectionContext } from "./workflow-selection-context";

export function WorkflowPreviewNode({ id, data }: NodeProps<PreviewNode>) {
  const selectedNodeId = useContext(WorkflowSelectionContext);

  const isSelected = id === selectedNodeId;

  return (
    <article
      data-inspected={isSelected}
      className={cn(
        "workflow-preview-node nopan w-[var(--width-workflow-node)] rounded-[var(--radius-node)] border bg-node text-foreground",
        isSelected ? "border-primary" : "border-line",
      )}
    >
      {data.input && (
        <Handle
          id="in"
          type="target"
          position={data.input}
          isConnectable={false}
        />
      )}
      <div className="flex items-center gap-2 px-3 pt-3">
        <NodeTypeIcon kind={data.kind} />
        <p className="text-ui font-medium">{data.title}</p>
      </div>
      <p className="px-3 pt-1 text-label text-muted-foreground">
        {data.typeLabel}
      </p>
      <p
        className="truncate px-3 pt-2 font-mono text-label"
        title={data.summary}
      >
        {data.summary}
      </p>
      <p className="mt-3 border-t border-line px-3 py-1 text-label text-muted-foreground">
        Preview · not run
      </p>
      {data.output && (
        <Handle
          id="out"
          type="source"
          position={data.output}
          isConnectable={false}
        />
      )}
    </article>
  );
}
