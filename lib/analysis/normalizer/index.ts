import type { ASTNode, IRNode } from "../../types";
import { ASTNodeType, IRNodeType } from "../../types";

export class ASTNormalizer {
  normalize(ast: ASTNode): IRNode[] {
    const irNodes: IRNode[] = [];
    let nodeId = 0;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const traverse = (node: ASTNode, parentId?: string): string => {
      const currentId = `node_${nodeId++}`;

      switch (node.type) {
        case ASTNodeType.FUNCTION:
          irNodes.push({
            id: currentId,
            type: IRNodeType.FUNCTION_DEF,
            label: `Function: ${node.value || "anonymous"}`,
            metadata: {
              functionName: String(node.value || "anonymous"),
            },
          });
          break;

        case ASTNodeType.LOOP:
          irNodes.push({
            id: currentId,
            type: IRNodeType.LOOP,
            label: `Loop: ${node.value}`,
            metadata: {
              loopType: String(node.value),
            },
          });
          break;

        case ASTNodeType.CONDITIONAL:
          irNodes.push({
            id: currentId,
            type: IRNodeType.CONDITIONAL,
            label: "Conditional",
            metadata: {},
          });
          break;

        case ASTNodeType.CALL:
          irNodes.push({
            id: currentId,
            type: IRNodeType.CALL,
            label: `Call: ${node.value}`,
            metadata: {
              functionName: String(node.value),
            },
          });
          break;

        default:
          irNodes.push({
            id: currentId,
            type: IRNodeType.STATEMENT,
            label: "Statement",
            metadata: {},
          });
      }

      for (const child of node.children) {
        traverse(child, currentId);
      }

      return currentId;
    };

    traverse(ast);
    return irNodes;
  }
}
