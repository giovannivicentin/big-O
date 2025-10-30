## Big-O Analyzer — Arquitetura e Fluxo de Dados

Este documento explica como a página Big-O Analyzer (`app/big-o-analyzer/page.tsx`) interage com o pipeline de análise em `lib/analysis`. Ele cobre o fluxo da UI, as etapas de análise, módulos principais, contratos de dados e como estender o sistema.

### Visão Geral de Alto Nível

- **UI (página Next.js)**: `app/big-o-analyzer/page.tsx` renderiza o editor Monaco, seletores de linguagem/tema e um painel de resultados. Ao clicar em **Analyze**, a página chama o pipeline de análise.
- **Pipeline (análise estática modular)**: `lib/analysis/pipeline.ts` orquestra uma série de módulos focados:
  - `parser` → produz uma AST simples a partir do texto-fonte
  - `normalizer` → converte a AST para uma lista de nós IR independente de linguagem
  - `ir` → constrói um grafo IR trivial com nós de entrada/saída
  - `cfg` → anota as arestas do grafo para representar padrões de fluxo de controle
  - `bounds` → detecta laços e recursão de forma heurística a partir do código bruto
  - `evaluator` → mapeia fatos estruturais/de limites para uma classe Big-O
- **Apresentação**: A página exibe a complexidade no pior caso, uma explicação em linguagem natural e sugestões de otimização usando os mapeamentos de `lib/constants`.

### Fluxo de Ponta a Ponta

1. A pessoa usuária edita o código e seleciona uma linguagem na UI.
2. Ao clicar em Analyze, chama-se `AnalysisPipeline.analyze(code, language)`.
3. O pipeline executa as etapas:
   - Parse → Normalize → IR → CFG → Bounds → Evaluate.
4. O pipeline retorna um objeto `Analysis`:
   - `complexity` (ex.: `O(n log n)`)
   - `explanation` (descrição em linguagem natural)
   - `suggestions` (dicas de otimização)
5. A página renderiza badges, explicação e sugestões.

### UI: `app/big-o-analyzer/page.tsx`

- Usa `@monaco-editor/react` para edição e oferece 3 linguagens: `javascript`, `python`, `java`.
- Chama `pipelineRef.current.analyze(code, language)` para calcular os resultados.
- Exibe um spinner durante a análise e um badge colorido para a classe Big-O.
- Usa constantes de `lib/constants` para mostrar a lista de referência de classes de complexidade.

### Orquestração do Pipeline: `lib/analysis/pipeline.ts`

Responsabilidades:

- Coordenar todas as etapas de análise.
- Tratar erros e retornar um padrão seguro com orientação se algo falhar.
- Mapear a `ComplexityClass` final para explicação e sugestões via `lib/constants`.

Sequência-chave (simplificada):

- `ParserFactory.parse(code, language)` → `ASTNode`
- `ASTNormalizer.normalize(ast)` → `IRNode[]`
- `IRBuilder.build(irNodes)` → `ControlFlowGraph`
- `CFGBuilder.buildCFG(cfg)` → `ControlFlowGraph` (com arestas anotadas)
- `BoundsAnalyzer.analyze(code, language)` → fatos de laços/recursão
- `ComplexityEvaluator.evaluate(code, bounds, language)` → `ComplexityClass`

### Parsing: `lib/analysis/parser/*`

- `ParserFactory` despacha para `JavaScriptParser`, `PythonParser` ou `JavaParser`.
- Os parsers primeiro removem comentários e literais de string para evitar falsos positivos (ex.: nomes de métodos dentro de strings ou código comentado) e depois tokenizam com divisões por regex e conjuntos de palavras-chave de `lib/constants`.
- A AST produzida é propositalmente grosseira: identifica programas, declarações de função, laços e alguns outros tipos de nós (`ASTNodeType`).

Por que uma análise sintática simples? O sistema troca completude por portabilidade e velocidade, mantendo o IR a jusante genérico e as etapas de limites/avaliação guiadas por heurísticas.

### Normalização: `lib/analysis/normalizer`

- Converte `ASTNode`s específicos de linguagem em `IRNode`s independentes de linguagem (`IRNodeType.FUNCTION_DEF`, `LOOP`, `CONDITIONAL`, `CALL`, `STATEMENT`).
- Gera uma lista plana de nós IR com IDs estáveis e metadados mínimos (ex.: `functionName`, `loopType`).

### Construção de IR: `lib/analysis/ir`

- Empacota os nós IR em um `ControlFlowGraph` mínimo com nós sintéticos `ENTRY` e `EXIT`.
- Cria arestas sequenciais ingênuas entre os IDs de nós como grafo base simples.

### Grafo de Fluxo de Controle (CFG): `lib/analysis/cfg`

- Enriquece o fluxo sequencial com padrões básicos:
  - Nós `CONDITIONAL` ramificam para os dois próximos nós (arestas de verdadeiro/falso).
  - Nós `LOOP` adicionam uma aresta de avanço e uma de retorno para modelar iteração.
- Fornece o utilitário `analyzeCFGStructure` para contar laços, ramificações e detectar recursão a partir de pares chamada/definição.

### Análise de Limites (Bounds): `lib/analysis/bounds`

- Varre o texto-fonte bruto (não a AST) para detectar:
  - Ocorrências de laços e profundidade de aninhamento de forma heurística.
  - Padrões de recursão via extração de nome de função e contagem de autochamadas.
  - Indícios de dividir-e-conquistar (ex.: presença de lógica de divisão ou partição).
- Retorna `BoundsAnalysis` com `loops[]`, `recursion{}` e `maxLoopDepth`.
- Observação: com a remoção de comentários/strings feita pelo parser, reduz-se a chance de correspondências acidentais, tornando mais confiável a detecção de laços e recursão.

### Avaliação de Complexidade: `lib/analysis/evaluator`

- Combina heurísticas do código e `BoundsAnalysis` para produzir uma `ComplexityClass`:
  - Reconhecimento centralizado de métodos nativos via `lib/constants.NATIVE_METHOD_COMPLEXITY` para JS/Python/Java (ex.: `.sort()`, `sorted()`, `Collections.sort`, `heapq`, `bisect`, operações comuns de mapas/conjuntos).
  - Sinaliza padrões de recursão fatorial ou exponencial.
  - Usa profundidade de aninhamento de laços e indícios de dividir-e-conquistar para escolher entre `O(n)`, `O(n log n)`, `O(n²)` etc.
- Retorna uma única classe Big-O de pior caso.

### Constantes e Contratos de Dados

- `lib/constants`:
  - `SUPPORTED_LANGUAGES`, `COMPLEXITY_LEVELS` para UI e referência.
  - `KEYWORDS`, `LOOP_PATTERNS` ampliados para cobrir melhor estruturas de controle (try/catch/finally, class, enhanced for, JS for..of/in) e operadores.
  - `COMPLEXITY_EXPLANATIONS`, `OPTIMIZATION_SUGGESTIONS` para os resultados.
  - `NATIVE_METHOD_COMPLEXITY` mapeamentos centralizados para métodos de biblioteca comuns e suas complexidades típicas por linguagem.
- `lib/types/index.ts` define os tipos compartilhados entre módulos:
  - `Language`, `ComplexityClass`, `Analysis`
  - Formatos/enums de tokens/AST/IR (`TokenType`, `ASTNodeType`, `IRNodeType`)
  - Estruturas de CFG (`CFGEdge`, `ControlFlowGraph`)
  - Resultados de limites (`LoopInfo`, `RecursionInfo`, `BoundsAnalysis`)

### Formato Retornado para a UI

A página espera um objeto `Analysis`:

```ts
type ComplexityClass =
  | "O(1)"
  | "O(log n)"
  | "O(n)"
  | "O(n log n)"
  | "O(n²)"
  | "O(2^n)"
  | "O(n!)";

interface Analysis {
  complexity: ComplexityClass;
  explanation: string;
  suggestions: string[];
}
```

O pipeline garante esse contrato mesmo em caso de falha, retornando uma mensagem alternativa útil.

### Adicionando uma Nova Linguagem

- Implemente um parser: `lib/analysis/parser/<lang>-parser.ts` que retorne uma árvore `ASTNode` para sua linguagem. Mantenha simples: identifique funções, laços e condicionais.
- Registre em `lib/analysis/parser/index.ts` (`ParserFactory`).
- Estenda as constantes:
  - Adicione a linguagem em `SUPPORTED_LANGUAGES` (para habilitar na UI).
  - Adicione padrões de palavras-chave e laços, se necessário.
- Opcionalmente aumente as heurísticas em `bounds` e `evaluator` se sua linguagem tiver idiossincrasias.

### Limitações e Notas de Projeto

- O parsing e o CFG são heurísticos, não compiladores completos; visam feedback rápido e pedagógico.
- Os resultados são estimativas de pior caso por melhor esforço; código com casos extremos ou metaprogramação pode não ser plenamente compreendido.
- O avaliador prioriza reconhecibilidade (ex.: chamadas de sort, marcadores de busca binária) em vez de exaustividade.

### Exemplo Passo a Passo (Busca Binária)

Dado um trecho típico de busca binária em JavaScript:

```javascript
function binarySearch(arr, target) {
  let left = 0,
    right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
```

O sistema irá:

- Analisar função e laço → AST
- Normalizar para nós IR (`FUNCTION_DEF`, `LOOP`, `CONDITIONAL`)
- Construir o CFG com uma aresta de retorno para o laço
- O analisador de limites detecta um único laço e marcadores de “busca binária” (`left/right/mid`)
- O avaliador mapeia para **O(log n)** e retorna explicação/sugestões correspondentes

### Arquivos em Destaque

- UI: `app/big-o-analyzer/page.tsx`
- Pipeline: `lib/analysis/pipeline.ts`
- Parsers: `lib/analysis/parser/{javascript,python,java}-parser.ts`, `lib/analysis/parser/index.ts`
- Normalizer: `lib/analysis/normalizer/index.ts`
- IR: `lib/analysis/ir/index.ts`
- CFG: `lib/analysis/cfg/index.ts`
- Bounds: `lib/analysis/bounds/index.ts`
- Evaluator: `lib/analysis/evaluator/index.ts`
- Tipos compartilhados: `lib/types/index.ts`
- Constantes: `lib/constants/index.ts`
