import type { NodeLibraryDefinition } from "../interfaces/node-library";
import { NodeTypeIcon } from "./node-type-icon";

export function NodeLibraryRow({ node }: { node: NodeLibraryDefinition }) {
  return (
    <li
      data-node-type={node.id}
      className="flex min-w-0 items-start gap-2 rounded-ui px-2 py-2 hover:bg-node"
    >
      <NodeTypeIcon kind={node.id} className="mt-0.5" />
      <div className="min-w-0 wrap-anywhere">
        <p className="text-ui font-medium">{node.title}</p>
        <p className="text-label text-muted-foreground">{node.description}</p>
      </div>
    </li>
  );
}
