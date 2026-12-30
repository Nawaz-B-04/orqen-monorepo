import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const mergeClasses = extendTailwindMerge({
  extend: {
    theme: {
      text: ["ui", "label", "workflow"],
      spacing: [
        "control",
        "navigation",
        "toolbar",
        "brand",
        "execution",
        "status",
      ],
      radius: ["ui"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return mergeClasses(clsx(inputs));
}
