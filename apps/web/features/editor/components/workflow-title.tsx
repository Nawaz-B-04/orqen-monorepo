type WorkflowTitleProps = {
  title: string;
};

export function WorkflowTitle({ title }: WorkflowTitleProps) {
  return <span>{title}</span>;
}
