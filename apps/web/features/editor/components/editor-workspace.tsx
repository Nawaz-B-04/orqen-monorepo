import { WorkspaceHeader } from "./workspace-header";
import { WorkspacePlaceholder } from "./workspace-placeholder";
import { WorkspaceStatusBar } from "./workspace-status-bar";
import { WorkflowTitle } from "./workflow-title";
import { NodeLibrary } from "./node-library";
import { WorkflowEditor } from "./workflow-editor";

type EditorWorkspaceProps = {
  projectName: string;
};

export function EditorWorkspace({ projectName }: EditorWorkspaceProps) {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr_auto] bg-background workspace:h-dvh workspace:grid-rows-[auto_minmax(0,1fr)_var(--height-status)] workspace:overflow-hidden">
      <WorkspaceHeader
        projectName={projectName}
        status={<span>Layout preview · not saved</span>}
      >
        <WorkflowTitle title="Workflow Project 1" />
      </WorkspaceHeader>
      <main
        id="main-content"
        aria-label="Workflow editor layout preview"
        className="grid min-h-0 min-w-0 content-start workspace:grid-cols-[var(--width-library)_minmax(0,1fr)_var(--width-inspector)] workspace:grid-rows-[minmax(0,1fr)_var(--height-execution)] workspace:content-stretch"
      >
        <NodeLibrary />
        <WorkflowEditor>
          <WorkspacePlaceholder
            id="execution-output"
            title="Execution output"
            description="Layout placeholder. Results will appear here; nothing has run."
            className="h-execution border-b border-line workspace:col-start-2 workspace:row-start-2 workspace:border-t workspace:border-b-0"
          />
        </WorkflowEditor>
      </main>
      <WorkspaceStatusBar />
    </div>
  );
}
