import type { ControlFlowGraph, CFGEdge } from "../../types";
import { IRNodeType } from "../../types";

export class CFGBuilder {
  buildCFG(cfg: ControlFlowGraph): ControlFlowGraph {
    const enhancedEdges: CFGEdge[] = [];
    const nodes = Array.from(cfg.nodes.values());

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];

      if (node.type === IRNodeType.CONDITIONAL) {
        // conditional branches to next two nodes
        if (i + 1 < nodes.length) {
          enhancedEdges.push({
            from: node.id,
            to: nodes[i + 1].id,
            condition: "true",
          });
        }
        if (i + 2 < nodes.length) {
          enhancedEdges.push({
            from: node.id,
            to: nodes[i + 2].id,
            condition: "false",
          });
        }
      } else if (node.type === IRNodeType.LOOP) {
        // loop back edge
        if (i + 1 < nodes.length) {
          enhancedEdges.push({
            from: node.id,
            to: nodes[i + 1].id,
            condition: "continue",
          });
          enhancedEdges.push({
            from: nodes[i + 1].id,
            to: node.id,
            condition: "loop",
          });
        }
      } else if (node.type !== IRNodeType.EXIT) {
        // regular sequential flow
        if (i + 1 < nodes.length) {
          enhancedEdges.push({
            from: node.id,
            to: nodes[i + 1].id,
          });
        }
      }
    }

    return {
      ...cfg,
      edges: enhancedEdges,
    };
  }

  analyzeCFGStructure(cfg: ControlFlowGraph): {
    hasLoops: boolean;
    loopCount: number;
    hasRecursion: boolean;
    branchCount: number;
  } {
    const nodes = Array.from(cfg.nodes.values());

    const loopNodes = nodes.filter((n) => n.type === IRNodeType.LOOP);
    const conditionalNodes = nodes.filter(
      (n) => n.type === IRNodeType.CONDITIONAL
    );
    const functionNodes = nodes.filter(
      (n) => n.type === IRNodeType.FUNCTION_DEF
    );

    const definedFunctions = new Set(
      functionNodes.map((n) => n.metadata.functionName)
    );
    const callNodes = nodes.filter((n) => n.type === IRNodeType.CALL);
    const hasRecursion = callNodes.some((call) =>
      definedFunctions.has(call.metadata.functionName as string)
    );

    return {
      hasLoops: loopNodes.length > 0,
      loopCount: loopNodes.length,
      hasRecursion,
      branchCount: conditionalNodes.length,
    };
  }
}
