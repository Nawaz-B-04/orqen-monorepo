import type { WorkflowPreviewNode as PreviewNode } from "../interfaces/workflow-preview";

type NodeInspectorProps = {
  node?: PreviewNode;
};

export function NodeInspector({ node }: NodeInspectorProps) {
  return (
    <section
      id="node-inspector"
      aria-label="Node inspector"
      tabIndex={0}
      className="h-52 min-h-0 min-w-0 overflow-auto border-b border-line bg-panel focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary workspace:col-start-3 workspace:row-start-1 workspace:row-span-2 workspace:h-auto workspace:border-b-0 workspace:border-l"
    >
      <div className="border-b border-line px-4 py-3">
        <h2 className="text-ui font-semibold wrap-anywhere">
          {node?.data.title ?? "Node inspector"}
        </h2>
        <p className="mt-0.5 text-label text-muted-foreground wrap-anywhere">
          {node?.data.typeLabel ?? "Sample workflow"}
        </p>
      </div>
      <p id="workflow-selection-status" role="status" className="sr-only">
        {node ? `${node.data.title} selected.` : "No node selected."}
      </p>
      <div className="p-4">
        {node ? (
          <>
            <h3 className="text-label font-medium text-muted-foreground">
              Summary
            </h3>
            <p className="mt-2 font-mono text-label wrap-anywhere">
              {node.data.summary}
            </p>
            <p className="mt-4 text-label text-muted-foreground">
              Sample · read-only · not run
            </p>
          </>
        ) : (
          <p className="text-ui text-muted-foreground">
            Select a node to inspect its details.
          </p>
        )}
      </div>
    </section>
  );
}
