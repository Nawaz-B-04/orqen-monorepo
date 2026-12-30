import type { NodeLibraryDefinition } from "../interfaces/node-library";

export const NODE_LIBRARY: readonly NodeLibraryDefinition[] = [
  {
    id: "manual-trigger",
    title: "Manual trigger",
    description: "Start on demand",
    category: "Triggers",
  },
  {
    id: "http-request",
    title: "HTTP Request",
    description: "REST / JSON call",
    category: "Requests",
  },
  {
    id: "condition",
    title: "Condition",
    description: "Branch true / false",
    category: "Logic",
  },
  {
    id: "transform",
    title: "Transform",
    description: "Map & pick fields",
    category: "Data",
  },
  {
    id: "delay",
    title: "Delay",
    description: "Pause execution",
    category: "Utilities",
  },
];
