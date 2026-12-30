"use client";

import { useState } from "react";
import { NODE_LIBRARY } from "../data/node-library";

export function useNodeLibrarySearch() {
  const [search, setSearch] = useState("");

  const matches = NODE_LIBRARY.filter((item) => {
    return item.title.toLowerCase().includes(search.trim().toLowerCase());
  });

  const categories = [...new Set(matches.map((node) => node.category))];

  return { search, setSearch, matches, categories };
}
