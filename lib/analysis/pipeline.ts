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
    console.log("[Pipeline] Starting modular static code analysis...");
    console.log(`[Pipeline] Language: ${language}`);

    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      // Step 1: Parse code into AST
      console.log("[Pipeline] Step 1: Parsing code...");
      const ast = ParserFactory.parse(code, language);

      // Step 2: Normalize AST into unified IR nodes
      console.log("[Pipeline] Step 2: Normalizing AST...");
      const irNodes = this.normalizer.normalize(ast);

      // Step 3: Build Intermediate Representation
      console.log("[Pipeline] Step 3: Building IR...");
      const ir = this.irBuilder.build(irNodes);

      // Step 4: Construct Control Flow Graph
      console.log("[Pipeline] Step 4: Building CFG...");
      const cfg = this.cfgBuilder.buildCFG(ir);

      // Step 5: Analyze bounds (loops and recursion)
      console.log("[Pipeline] Step 5: Analyzing bounds...");
      const bounds = this.boundsAnalyzer.analyze(code, language);

      // Step 6: Evaluate complexity
      console.log("[Pipeline] Step 6: Evaluating complexity...");
      const complexity = this.evaluator.evaluate(code, bounds, language);

      const explanation = COMPLEXITY_EXPLANATIONS[complexity];
      const suggestions = OPTIMIZATION_SUGGESTIONS[complexity];

      console.log("[Pipeline] Analysis complete!");
      console.log(`[Pipeline] Worst-case: ${complexity}`);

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
