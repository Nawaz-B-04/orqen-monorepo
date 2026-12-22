import { WorkspaceHeader } from "./workspace-header";
import { WorkspacePlaceholder } from "./workspace-placeholder";
import { WorkspaceStatusBar } from "./workspace-status-bar";
import { WorkflowTitle } from "./workflow-title";

type EditorWorkspaceProps = {
  projectName: string;
};

export function EditorWorkspace({ projectName }: EditorWorkspaceProps) {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr_auto] bg-background workspace:h-dvh workspace:grid-rows-[auto_minmax(0,1fr)_var(--height-status)] workspace:overflow-hidden">
      <WorkspaceHeader projectName={projectName} status={<span>Layout preview · not saved</span>}>
        <WorkflowTitle title="Workflow Project 1" />
      </WorkspaceHeader>
      <main
        id="main-content"
        aria-label="Workflow editor layout preview"
        className="grid min-h-0 min-w-0 content-start workspace:grid-cols-[var(--width-library)_minmax(0,1fr)_var(--width-inspector)] workspace:grid-rows-[minmax(0,1fr)_var(--height-execution)] workspace:content-stretch"
      >
        <WorkspacePlaceholder
          id="node-library"
          title="Node library"
          description="Layout placeholder. Node categories will appear here."
          className="h-44 border-b border-line workspace:col-start-1 workspace:row-start-1 workspace:row-span-2 workspace:h-auto workspace:border-r workspace:border-b-0"
        />
        <WorkspacePlaceholder
          id="workflow-canvas"
          title="Workflow canvas"
          description="Layout placeholder. Nodes and connections come next."
          className="canvas-dot-grid flex h-80 flex-col items-center justify-center border-b border-line bg-canvas p-6 text-center workspace:col-start-2 workspace:row-start-1 workspace:h-auto workspace:border-b-0"
        />
        <WorkspacePlaceholder
          id="execution-output"
          title="Execution output"
          description="Layout placeholder. Results will appear here; nothing has run."
          className="h-execution border-b border-line workspace:col-start-2 workspace:row-start-2 workspace:border-t workspace:border-b-0"
        />
        <WorkspacePlaceholder
          id="node-inspector"
          title="Node inspector"
          description="Layout placeholder. Node configuration will appear here."
          className="h-52 border-b border-line workspace:col-start-3 workspace:row-start-1 workspace:row-span-2 workspace:h-auto workspace:border-b-0 workspace:border-l"
        />
        
      </main>
      <WorkspaceStatusBar />
    </div>
  );
}
