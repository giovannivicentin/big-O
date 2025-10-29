import type { IRNode, ControlFlowGraph } from "../../types";
import { IRNodeType } from "../../types";

export class IRBuilder {
  build(nodes: IRNode[]): ControlFlowGraph {
    const nodeMap = new Map<string, IRNode>();

    const entryNode: IRNode = {
      id: "entry",
      type: IRNodeType.ENTRY,
      label: "Entry",
      metadata: {},
    };

    const exitNode: IRNode = {
      id: "exit",
      type: IRNodeType.EXIT,
      label: "Exit",
      metadata: {},
    };

    nodeMap.set("entry", entryNode);
    nodeMap.set("exit", exitNode);

    for (const node of nodes) {
      nodeMap.set(node.id, node);
    }

    const edges = [];
    const nodeIds = Array.from(nodeMap.keys());

    for (let i = 0; i < nodeIds.length - 1; i++) {
      edges.push({
        from: nodeIds[i],
        to: nodeIds[i + 1],
      });
    }

    return {
      nodes: nodeMap,
      edges,
      entry: "entry",
      exit: "exit",
    };
  }
}
