import type { Icon } from "@phosphor-icons/react";
import { LightningIcon } from "@phosphor-icons/react/dist/csr/Lightning";
import { GlobeIcon } from "@phosphor-icons/react/dist/csr/Globe";
import { GitBranchIcon } from "@phosphor-icons/react/dist/csr/GitBranch";
import { BracketsCurlyIcon } from "@phosphor-icons/react/dist/csr/BracketsCurly";
import { ClockIcon } from "@phosphor-icons/react/dist/csr/Clock";
import type { LibraryNodeType, NodeLibraryDefinition } from "../interfaces/node-library";

const appearance: Record<LibraryNodeType, { icon: Icon; className: string }> = {
  "manual-trigger": { icon: LightningIcon, className: "text-node-trigger" },
  "http-request": { icon: GlobeIcon, className: "text-node-http" },
  condition: { icon: GitBranchIcon, className: "text-node-condition" },
  transform: { icon: BracketsCurlyIcon, className: "text-node-transform" },
  delay: { icon: ClockIcon, className: "text-node-delay" },
};

export function NodeLibraryRow({ node }: { node: NodeLibraryDefinition }) {
  const { icon: NodeIcon, className } = appearance[node.id];

  return (
    <li data-node-type={node.id} className="flex min-w-0 items-start gap-2 rounded-ui px-2 py-2 hover:bg-node">
      <NodeIcon aria-hidden="true" focusable="false" size={16} weight="regular" className={`mt-0.5 shrink-0 ${className}`} />
      <div className="min-w-0 wrap-anywhere">
        <p className="text-ui font-medium">{node.title}</p>
        <p className="text-label text-muted-foreground">{node.description}</p>
      </div>
    </li>
  );
}
