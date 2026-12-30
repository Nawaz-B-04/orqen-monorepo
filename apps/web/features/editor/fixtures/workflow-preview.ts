import { MarkerType, Position, type Edge } from "@xyflow/react";
import type { WorkflowPreviewNode } from "../interfaces/workflow-preview";

// IDs identify instances. Several instances could eventually share the same kind.
export const PREVIEW_NODES: WorkflowPreviewNode[] = [
  {
    id: "start",
    type: "preview",
    position: { x: 0, y: 0 },
    data: {
      kind: "manual-trigger",
      title: "Manual trigger",
      typeLabel: "Trigger",
      summary: "Start manually",
      output: Position.Right,
    },
  },
  {
    id: "fetch-profile",
    type: "preview",
    position: { x: 288, y: 0 },
    data: {
      kind: "http-request",
      title: "Fetch profile",
      typeLabel: "HTTP Request",
      summary: "GET /profile",
      input: Position.Left,
      output: Position.Bottom,
    },
  },
  {
    id: "pick-fields",
    type: "preview",
    position: { x: 288, y: 176 },
    data: {
      kind: "transform",
      title: "Pick fields",
      typeLabel: "Transform",
      summary: "pick id, name, active",
      input: Position.Top,
      output: Position.Left,
    },
  },
  {
    id: "is-active",
    type: "preview",
    position: { x: 0, y: 176 },
    data: {
      kind: "condition",
      title: "Is active?",
      typeLabel: "Condition",
      summary: "active equals true",
      input: Position.Right,
    },
  },
];

export const PREVIEW_EDGES: Edge[] = [
  { id: "start-fetch", source: "start", target: "fetch-profile" },
  { id: "fetch-pick", source: "fetch-profile", target: "pick-fields" },
  { id: "pick-check", source: "pick-fields", target: "is-active" },
].map((edge) => ({
  ...edge,
  type: "smoothstep",
  sourceHandle: "out",
  targetHandle: "in",
  markerEnd: {
    type: MarkerType.ArrowClosed,
    color: "var(--color-text-secondary)",
  },
}));
