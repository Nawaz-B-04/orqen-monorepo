import type { Icon } from "@phosphor-icons/react";
import { LightningIcon } from "@phosphor-icons/react/dist/csr/Lightning";
import { GlobeIcon } from "@phosphor-icons/react/dist/csr/Globe";
import { GitBranchIcon } from "@phosphor-icons/react/dist/csr/GitBranch";
import { BracketsCurlyIcon } from "@phosphor-icons/react/dist/csr/BracketsCurly";
import { ClockIcon } from "@phosphor-icons/react/dist/csr/Clock";
import type { LibraryNodeType } from "../interfaces/node-library";
import { cn } from "@/lib/utils";

const appearance: Record<LibraryNodeType, { icon: Icon; className: string }> = {
  "manual-trigger": { icon: LightningIcon, className: "text-node-trigger" },
  "http-request": { icon: GlobeIcon, className: "text-node-http" },
  condition: { icon: GitBranchIcon, className: "text-node-condition" },
  transform: { icon: BracketsCurlyIcon, className: "text-node-transform" },
  delay: { icon: ClockIcon, className: "text-node-delay" },
};

export function NodeTypeIcon({
  kind,
  className,
}: {
  kind: LibraryNodeType;
  className?: string;
}) {
  const { icon: NodeIcon, className: color } = appearance[kind];

  return (
    <NodeIcon
      aria-hidden="true"
      focusable="false"
      size={16}
      weight="regular"
      className={cn("shrink-0", color, className)}
    />
  );
}
