import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Language } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function stripCommentsAndStrings(
  code: string,
  language: Language
): string {
  let result = code;

  if (language === "javascript" || language === "java") {
    result = result.replace(/\/\*[\s\S]*?\*\//g, " ");

    result = result.replace(/(^|\s)\/\/.*$/gm, " ");

    result = result.replace(/(["'`])(?:(?!\1)[^\\]|\\.)*\1/g, " ");
  } else if (language === "python") {
    result = result.replace(/"""[\s\S]*?"""/g, " ");
    result = result.replace(/'''[\s\S]*?'''/g, " ");

    result = result.replace(/(^|\s)#.*$/gm, " ");

    result = result.replace(/(["'])(?:(?!\1)[^\\]|\\.)*\1/g, " ");
  }

  return result;
}
