import type { Language, ASTNode } from "../../types";
import { JavaScriptParser } from "./javascript-parser";
import { PythonParser } from "./python-parser";
import { JavaParser } from "./java-parser";

export class ParserFactory {
  static parse(code: string, language: Language): ASTNode {
    switch (language) {
      case "javascript":
        return new JavaScriptParser().parse(code);
      case "python":
        return new PythonParser().parse(code);
      case "java":
        return new JavaParser().parse(code);
      default:
        throw new Error(`Unsupported language: ${language}`);
    }
  }
}

export { JavaScriptParser, PythonParser, JavaParser };
