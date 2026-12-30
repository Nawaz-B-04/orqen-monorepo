"use client";

import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass";
import { Input } from "@/components/ui/input";
import { useNodeLibrarySearch } from "../hooks/use-node-library-search";
import { NodeLibraryRow } from "./node-library-row";

export function NodeLibrary() {
  const { search, setSearch, matches, categories } = useNodeLibrarySearch();

  return (
    <section
      id="node-library"
      aria-labelledby="node-library-title"
      className="flex h-[28rem] min-h-0 min-w-0 flex-col overflow-hidden border-b border-line bg-panel workspace:col-start-1 workspace:row-start-1 workspace:row-span-2 workspace:h-auto workspace:border-r workspace:border-b-0"
    >
      <div className="shrink-0 border-b border-line p-3">
        <h2 id="node-library-title" className="text-ui font-semibold">
          Node library
        </h2>
        <label htmlFor="node-library-search" className="sr-only">
          Search nodes
        </label>
        <div className="relative mt-2">
          <MagnifyingGlassIcon
            aria-hidden="true"
            focusable="false"
            size={14}
            className="pointer-events-none absolute top-1/2 left-2 -translate-y-1/2 text-muted-foreground"
          />
          {/* Your exercise: connect this field to your search state. */}
          <Input
            id="node-library-search"
            type="search"
            placeholder="Search nodes"
            autoComplete="off"
            spellCheck={false}
            value={search}
            aria-describedby="node-library-preview-note"
            className="pl-7 text-label"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      <p role="status" className="sr-only">
        {matches.length} {matches.length === 1 ? "node" : "nodes"} found.
      </p>
      <div
        role="region"
        aria-label="Node library results"
        tabIndex={0}
        className="min-h-0 flex-1 overflow-auto p-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
      >
        {matches.length === 0 ? (
          <div className="px-2 py-3">
            <p className="text-ui font-medium">No nodes found</p>
            <p className="mt-1 text-label text-muted-foreground">
              Try another name or category.
            </p>
          </div>
        ) : (
          categories.map((category) => (
            <div key={category} className="mb-3 last:mb-0">
              <h3 className="px-2 pb-1 text-label text-muted-foreground">
                {category}
              </h3>
              <ul>
                {matches
                  .filter((node) => node.category === category)
                  .map((node) => (
                    <NodeLibraryRow key={node.id} node={node} />
                  ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
