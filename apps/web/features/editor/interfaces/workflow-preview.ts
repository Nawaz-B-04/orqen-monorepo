import type { Node, Position } from "@xyflow/react";
import type { LibraryNodeType } from "./node-library";

// Diagram presentation only; this is not the future workflow engine contract.
export type WorkflowPreviewNode = Node<
  {
    kind: LibraryNodeType;
    title: string;
    typeLabel: string;
    summary: string;
    input?: Position;
    output?: Position;
  },
  "preview"
>;
