export type LibraryNodeType =
  "manual-trigger" | "http-request" | "condition" | "transform" | "delay";

// Catalog definitions describe available types, not created workflow nodes.
export type NodeLibraryDefinition = {
  id: LibraryNodeType;
  title: string;
  description: string;
  category: "Triggers" | "Requests" | "Logic" | "Data" | "Utilities";
};
