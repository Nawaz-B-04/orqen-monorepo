import type { ReactNode } from "react";
import { OrqenMark } from "@/components/brand/orqen-mark";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type WorkspaceHeaderProps = {
  projectName: string;
  children: ReactNode;
  status: ReactNode;
};

const rowClassName =
  "flex items-center justify-between gap-3 border-b border-line px-4 compact:flex-wrap compact:gap-2 compact:py-1";

const secondaryTextClassName = "text-label text-muted-foreground";

export function WorkspaceHeader({
  projectName,
  children,
  status,
}: WorkspaceHeaderProps) {
  return (
    <header className="relative shrink-0">
      <a
        className="absolute top-1 left-4 z-10 -translate-y-[200%] rounded-ui bg-primary px-2 py-1 text-primary-foreground focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-foreground"
        href="#main-content"
      >
        Skip to content
      </a>
      <div className={cn(rowClassName, "min-h-navigation bg-background")}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex min-w-0 shrink-0 items-center gap-2 text-workflow font-semibold [&_svg]:size-brand [&_svg]:shrink-0">
            <OrqenMark />
            {projectName}
          </span>
          <span className={secondaryTextClassName} aria-hidden="true">
            /
          </span>
          <nav
            className="flex min-w-0 items-center gap-2"
            aria-label="Workspace breadcrumb"
          >
            <span className="text-label font-medium text-primary">
              Workflows
            </span>
            <span className={secondaryTextClassName} aria-hidden="true">
              /
            </span>
            <div className="min-w-0 text-workflow font-medium wrap-anywhere">
              {children}
            </div>
          </nav>
        </div>
        <span className={cn(secondaryTextClassName, "compact:hidden")}>
          Browser runtime
        </span>
      </div>
      <div className={cn(rowClassName, "min-h-toolbar bg-panel")}>
        <div className={cn(secondaryTextClassName, "min-w-0 wrap-anywhere")}>
          {status}
        </div>
        <div className="flex min-w-0 flex-wrap items-center justify-end gap-2 compact:flex-auto">
          <span
            id="workflow-actions-note"
            className={cn(
              secondaryTextClassName,
              "compact:basis-full compact:text-right",
            )}
          >
            Preview only · actions unavailable
          </span>
          <Button disabled aria-describedby="workflow-actions-note">
            Export
          </Button>
          <Button
            variant="primary"
            disabled
            aria-describedby="workflow-actions-note"
          >
            Run workflow
          </Button>
        </div>
      </div>
    </header>
  );
}
