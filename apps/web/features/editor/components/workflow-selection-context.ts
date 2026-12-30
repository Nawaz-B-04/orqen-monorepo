"use client";

import { createContext } from "react";

// Custom node views are nested inside React Flow, below the canvas props.
export const WorkflowSelectionContext = createContext<string | null>(null);
