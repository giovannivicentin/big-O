export type Language = "javascript" | "python" | "java";

export type ComplexityClass =
  | "O(1)"
  | "O(log n)"
  | "O(n)"
  | "O(n log n)"
  | "O(n²)"
  | "O(2^n)"
  | "O(n!)";

export interface Analysis {
  complexity: ComplexityClass;
  explanation: string;
  suggestions: string[];
}

export enum TokenType {
  KEYWORD = "KEYWORD",
  IDENTIFIER = "IDENTIFIER",
  OPERATOR = "OPERATOR",
  LITERAL = "LITERAL",
  PUNCTUATION = "PUNCTUATION",
  WHITESPACE = "WHITESPACE",
  COMMENT = "COMMENT",
}

export interface Token {
  type: TokenType;
  value: string;
  line: number;
  column: number;
}

export enum ASTNodeType {
  PROGRAM = "PROGRAM",
  FUNCTION = "FUNCTION",
  LOOP = "LOOP",
  CONDITIONAL = "CONDITIONAL",
  RETURN = "RETURN",
  ASSIGNMENT = "ASSIGNMENT",
  CALL = "CALL",
  BINARY_OP = "BINARY_OP",
  IDENTIFIER = "IDENTIFIER",
  LITERAL = "LITERAL",
}

export interface ASTNode {
  type: ASTNodeType;
  value?: string | number;
  children: ASTNode[];
  metadata?: Record<string, unknown>;
}

export enum IRNodeType {
  ENTRY = "ENTRY",
  EXIT = "EXIT",
  FUNCTION_DEF = "FUNCTION_DEF",
  LOOP = "LOOP",
  CONDITIONAL = "CONDITIONAL",
  STATEMENT = "STATEMENT",
  CALL = "CALL",
}

export interface IRNode {
  id: string;
  type: IRNodeType;
  label: string;
  metadata: {
    loopVariable?: string;
    loopBound?: string;
    functionName?: string;
    isRecursive?: boolean;
    [key: string]: unknown;
  };
}

export interface CFGEdge {
  from: string;
  to: string;
  condition?: string;
}

export interface ControlFlowGraph {
  nodes: Map<string, IRNode>;
  edges: CFGEdge[];
  entry: string;
  exit: string;
}

export interface LoopInfo {
  depth: number;
  variable?: string;
  bound?: string;
  isNested: boolean;
}

export interface RecursionInfo {
  type: "none" | "linear" | "logarithmic" | "divide-conquer" | "exponential";
  callCount: number;
  hasDivision: boolean;
}

export interface BoundsAnalysis {
  loops: LoopInfo[];
  recursion: RecursionInfo;
  maxLoopDepth: number;
}
