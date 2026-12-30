import { cn } from "@/lib/utils";

type WorkspacePlaceholderProps = {
  id: string;
  title: string;
  description: string;
  className?: string;
};

export function WorkspacePlaceholder({
  id,
  title,
  description,
  className,
}: WorkspacePlaceholderProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      tabIndex={0}
      className={cn(
        "min-h-0 min-w-0 overflow-auto bg-panel p-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
        className,
      )}
    >
      <h2 id={`${id}-title`} className="text-ui font-semibold">
        {title}
      </h2>
      <p className="mt-2 text-label text-muted-foreground wrap-anywhere">
        {description}
      </p>
    </section>
  );
}
