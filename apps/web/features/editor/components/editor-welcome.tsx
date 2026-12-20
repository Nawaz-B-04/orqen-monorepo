type EditorWelcomeProps = {
  projectName: string;
};

export function EditorWelcome({ projectName }: EditorWelcomeProps) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="wordmark">{projectName}<span aria-hidden="true">.</span></span>
        <span className="phase-label">01 / Frontend foundation</span>
      </header>
      <main id="main-content" className="welcome">
        <p className="eyebrow">Your APIs. One connected flow.</p>
        <h1>Make the connections.<br /><span>Understand every step.</span></h1>
        <p className="intro">
          A browser-first workspace for building visual API workflows.
          Start as a guest, connect your steps, and see how data moves.
        </p>
        <section className="foundation-card" aria-labelledby="foundation-title">
          <div className="status-heading">
            <span className="status-dot" aria-hidden="true" />
            <h2 id="foundation-title">The foundation is ready</h2>
          </div>
          <p>
            This is the first runnable frontend increment. The visual editor,
            workflow execution, and local saving are upcoming features.
          </p>
          <ol className="next-steps" aria-label="Upcoming editor capabilities">
            <li><span>01</span> Add your nodes</li>
            <li><span>02</span> Connect the steps</li>
            <li><span>03</span> Inspect the results</li>
          </ol>
        </section>
        <p className="guest-note">No account required to open this workspace.</p>
      </main>
      <footer className="app-footer">Built incrementally. Understood completely.</footer>
    </div>
  );
}
