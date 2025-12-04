import type { Language, Analysis } from "../types";
import {
  COMPLEXITY_EXPLANATIONS,
  OPTIMIZATION_SUGGESTIONS,
} from "../constants";
import { ParserFactory } from "./parser";
import { ASTNormalizer } from "./normalizer";
import { IRBuilder } from "./ir";
import { CFGBuilder } from "./cfg";
import { BoundsAnalyzer } from "./bounds";
import { ComplexityEvaluator } from "./evaluator";

export class AnalysisPipeline {
  private normalizer = new ASTNormalizer();
  private irBuilder = new IRBuilder();
  private cfgBuilder = new CFGBuilder();
  private boundsAnalyzer = new BoundsAnalyzer();
  private evaluator = new ComplexityEvaluator();

  async analyze(code: string, language: Language): Promise<Analysis> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      // Step 1: Parse code into AST
      const ast = ParserFactory.parse(code, language);

      // Step 2: Normalize AST into unified IR nodes
      const irNodes = this.normalizer.normalize(ast);

      // Step 3: Build Intermediate Representation
      const ir = this.irBuilder.build(irNodes);

      // Step 4: Construct Control Flow Graph
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const cfg = this.cfgBuilder.buildCFG(ir);

      // Step 5: Analyze bounds (loops and recursion)
      const bounds = this.boundsAnalyzer.analyze(code, language);

      // Step 6: Evaluate complexity
      const complexity = this.evaluator.evaluate(code, bounds, language);

      const explanation = COMPLEXITY_EXPLANATIONS[complexity];
      const suggestions = OPTIMIZATION_SUGGESTIONS[complexity];

      return {
        complexity,
        explanation,
        suggestions,
      };
    } catch (error) {
      console.error("[Pipeline] Analysis failed:", error);

      return {
        complexity: "O(n)",
        explanation:
          "Unable to complete analysis. Please check your code syntax.",
        suggestions: ["Ensure your code is syntactically correct."],
      };
    }
  }
}
