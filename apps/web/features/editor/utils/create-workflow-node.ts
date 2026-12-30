import type { XYPosition } from "@xyflow/react";
import type { NodeLibraryDefinition } from "../interfaces/node-library";
import type { WorkflowPreviewNode } from "../interfaces/workflow-preview";

export function createWorkflowNode(
  definition: NodeLibraryDefinition,
  position: XYPosition,
): WorkflowPreviewNode {
  // Owner exercise: replace this guard with the returned node object.
  // Keep the definition's kind, generate a fresh instance ID, and use position.
  // Handles/accessibility metadata will be added before this is wired to the UI.
  throw new Error(
    `Node factory exercise is not implemented for ${definition.title} at ${position.x}, ${position.y}.`,
  );
}
