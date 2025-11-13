import Image from "next/image";
import image1 from "@/public/Big-O-Chart.png";

export default function ComplexityPage() {
  const complexities = [
    {
      name: "O(1)",
      title: "Tempo Constante",
      rating: "Excelente",
      color: "text-green-600 dark:text-green-300",
      bgColor:
        "bg-green-50 border-green-200 dark:bg-green-900/30 dark:border-green-600",
      description:
        "O algoritmo executa sempre na mesma quantidade de tempo, independentemente do tamanho da entrada. Isso significa que ele não depende do número de elementos processados. Exemplos incluem acessar um índice específico em um array ou realizar uma operação simples.",
      examples: [
        "Acesso direto em array",
        "Busca em tabela hash",
        "Operações push/pop em pilha",
      ],
    },
    {
      name: "O(log n)",
      title: "Tempo Logarítmico",
      rating: "Excelente",
      color: "text-blue-600 dark:text-blue-300",
      bgColor:
        "bg-blue-50 border-blue-200 dark:bg-blue-900/30 dark:border-blue-600",
      description:
        "O tempo de execução cresce de forma logarítmica em relação ao tamanho da entrada. A cada etapa, o tamanho do problema é reduzido pela metade. Esse tipo de complexidade é altamente eficiente para grandes volumes de dados.",
      examples: [
        "Busca binária",
        "Operações em árvores balanceadas",
        "Busca em skip list",
      ],
    },
    {
      name: "O(n)",
      title: "Tempo Linear",
      rating: "Bom",
      color: "text-yellow-600 dark:text-yellow-300",
      bgColor:
        "bg-yellow-50 border-yellow-200 dark:bg-yellow-900/30 dark:border-yellow-600",
      description:
        "O tempo de execução cresce de forma proporcional ao tamanho da entrada. Normalmente, cada elemento é processado uma vez. É uma complexidade comum e previsível, adequada para a maioria dos casos práticos.",
      examples: [
        "Busca linear",
        "Percorrer um array",
        "Encontrar o mínimo/máximo",
      ],
    },
    {
      name: "O(n log n)",
      title: "Tempo Linearítmico",
      rating: "Bom",
      color: "text-orange-600 dark:text-orange-300",
      bgColor:
        "bg-orange-50 border-orange-200 dark:bg-orange-900/30 dark:border-orange-600",
      description:
        "Combina o comportamento linear e logarítmico. É comum em algoritmos eficientes que usam a técnica de dividir e conquistar (divide and conquer), como os de ordenação mais rápidos.",
      examples: ["Merge sort", "Heap sort", "Quick sort (média)"],
    },
    {
      name: "O(n²)",
      title: "Tempo Quadrático",
      rating: "Regular",
      color: "text-orange-700 dark:text-orange-400",
      bgColor:
        "bg-orange-100 border-orange-300 dark:bg-orange-950/30 dark:border-orange-700",
      description:
        "O tempo de execução cresce quadraticamente em relação ao tamanho da entrada. Isso geralmente ocorre quando há laços aninhados (loop dentro de outro loop), onde cada elemento é comparado com todos os outros.",
      examples: ["Bubble sort", "Selection sort", "Loops aninhados"],
    },
    {
      name: "O(2ⁿ)",
      title: "Tempo Exponencial",
      rating: "Ruim",
      color: "text-red-600 dark:text-red-300",
      bgColor:
        "bg-red-50 border-red-200 dark:bg-red-900/30 dark:border-red-600",
      description:
        "O tempo de execução dobra a cada novo elemento adicionado na entrada. Esse tipo de algoritmo se torna inviável rapidamente, mesmo para tamanhos de entrada moderados. Geralmente aparece em problemas recursivos que exploram todas as combinações possíveis.",
      examples: [
        "Sequência de Fibonacci recursiva",
        "Geração de subconjuntos",
        "Força bruta em combinações",
      ],
    },
    {
      name: "O(n!)",
      title: "Tempo Fatorial",
      rating: "Ruim",
      color: "text-red-700 dark:text-red-400",
      bgColor:
        "bg-red-100 border-red-300 dark:bg-red-950/30 dark:border-red-700",
      description:
        "O tempo de execução cresce de forma fatorial conforme o tamanho da entrada aumenta. Esse tipo de algoritmo é extremamente lento e só deve ser usado para conjuntos muito pequenos. Ele considera todas as permutações possíveis.",
      examples: [
        "Problema do caixeiro viajante (força bruta)",
        "Geração de permutações",
        "Percorrer todos os grafos possíveis",
      ],
    },
  ];

  return (
    <article className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Tudo o que você precisa saber sobre "Notação Big O" e seus tipos de
            complexidade
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Um guia sobre complexidade de algoritmos e análise de eficiência.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Introduction */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            O que você precisa saber
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>
              Software é, naturalmente, baseado em dados. Montanhas enormes de
              dados. E fazer uso desses dados é o propósito da programação. Para
              que um programa utilize esses dados, frequentemente precisa
              começar ordenando-os em uma ordem lógica. Seja alfabeticamente,
              cronologicamente, por tamanho, por data, e assim por diante.
            </p>
            <p>
              A ordenação ocorre constantemente e representa uma parcela
              significativa de toda a atividade computacional e da internet. É
              comum ouvir que o Quick Sort é um dos algoritmos fundamentais que
              sustentam grande parte do funcionamento da web.
            </p>
            <p>
              Ordenar dados é uma subseção inteira dentro do estudo de ciência
              da computação, e existem muitos algoritmos bem definidos para
              ordenação: Quick Sort, Bubble Sort, Selection Sort, Merge Sort,
              Heap Sort e muitos outros. Cada um com diferentes abordagens para
              chegar ao mesmo resultado ou resultados semelhantes.
            </p>
          </div>
        </section>

        {/* Big O Explanation */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Mas qual é o melhor?
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>
              Melhor geralmente significa qual é o mais rápido. É aqui que o
              "Big O" entra em cena. A notação Big O, às vezes também chamada de
              "análise assintótica", analisa principalmente quantas operações um
              algoritmo de ordenação realiza para ordenar completamente uma
              coleção muito grande de dados. Esta é uma medida de eficiência e é
              como você pode comparar diretamente um algoritmo com outro.
            </p>
            <p>
              Ao construir um aplicativo simples com apenas alguns dados para
              processar, esse tipo de análise é desnecessária. Mas ao trabalhar
              com quantidades muito grandes de dados, como um site de mídia
              social ou um grande site de e-commerce com muitos clientes e
              produtos, pequenas diferenças entre algoritmos podem ser
              significativas.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Como funciona a notação Big O
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>
              A notação Big O classifica a eficiência de um algoritmo em relação
              a "O" e "n" (exemplo: "O(log n)"), onde:
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>O</strong> refere-se à ordem da função, ou sua taxa de
                crescimento
              </li>
              <li>
                <strong>n</strong> é o comprimento do array a ser ordenado
              </li>
            </ul>
            <p>
              Por exemplo, se um algoritmo tem a fórmula de número de operações
              necessárias de: f(n) = 6n⁴ - 2n³ + 5
            </p>
            <p>
              À medida que "n" se aproxima do infinito (para conjuntos muito
              grandes de dados), dos três termos presentes, 6n⁴ é o único que
              importa. Então os termos menores, 2n³ e 5, são na verdade omitidos
              porque são insignificantes. O mesmo vale para o "6" em 6n⁴.
              Portanto, esta função teria uma taxa de crescimento, ou
              classificação "Big O", de <strong>O(n⁴)</strong>.
            </p>
          </div>
        </section>

        {/* Complexity Types */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            Tipos de Complexidade
          </h2>
          <div className="space-y-6">
            {complexities.map((complexity) => (
              <div
                key={complexity.name}
                className={`rounded-lg border p-6 ${complexity.bgColor}`}
              >
                <div className="mb-3 flex items-center gap-3">
                  <h3 className={`text-xl font-bold ${complexity.color}`}>
                    {complexity.name}
                  </h3>
                  <span className="text-lg font-medium text-foreground">
                    - {complexity.title}
                  </span>
                  <span
                    className={`ml-auto text-sm font-semibold ${complexity.color}`}
                  >
                    {complexity.rating}
                  </span>
                </div>
                <p className="mb-4 text-base leading-relaxed text-foreground">
                  {complexity.description}
                </p>
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-foreground">
                    Exemplos:
                  </h4>
                  <ul className="ml-4 list-disc space-y-1">
                    {complexity.examples.map((example, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            <div className="flex justify-center">
              <Image src={image1} alt="Big O Chart" quality={100} priority />
            </div>
          </div>
        </section>

        {/* Best Practices */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Algoritmos mais comuns e suas classificações
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>
              Ao analisar muitos dos algoritmos de ordenação mais comumente
              usados, a classificação de <strong>O(n log n)</strong> em geral é
              a melhor que pode ser alcançada. Algoritmos que executam nesta
              classificação incluem Quick Sort, Heap Sort e Merge Sort. Quick
              Sort é o padrão e é usado como padrão em quase todas as linguagens
              de software.
            </p>
            <p>
              É importante notar que não existe um único algoritmo que seja o
              mais rápido em todos os casos, já que os dados podem ser inseridos
              em um programa em todos os tipos de estados. E as abordagens de
              cada algoritmo terão um melhor e pior cenário onde executam no seu
              melhor ou pior.
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Quick Sort</strong>: É o padrão, mas também compete com
                Merge Sort e Heap Sort, que são outros algoritmos classificados
                como O(n log n).
              </li>
              <li>
                <strong>Heap Sort</strong>: O tempo de execução também é O(n log
                n), mas o tempo médio de execução do Heap Sort é geralmente
                considerado mais lento que o Quick Sort in-place.
              </li>
              <li>
                <strong>Merge Sort</strong>: É uma ordenação estável, o que
                significa que preserva a ordem de entrada de elementos iguais na
                saída, ao contrário do Quick Sort e Heap Sort padrão in-place.
              </li>
              <li>
                <strong>Bubble / Insertion / Selection Sort</strong>: Executam
                em O(n²), o que em termos de número de operações pode levar
                significativamente mais tempo que aqueles listados acima
                classificados como O(n log n) ao lidar com dados realmente
                grandes.
              </li>
            </ul>
          </div>
        </section>

        {/* Why it matters */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Por que você precisa saber tudo isso?
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>
              Se você sempre recorre ao uso do algoritmo de ordenação integrado
              de uma linguagem (que é baseado no Quick Sort), então por que se
              preocupar com algoritmos de ordenação e "Big O"? Por que as
              empresas perguntariam sobre isso em uma entrevista?
            </p>
            <p>
              A resposta é que estudar a notação Big O faz você compreender o
              conceito muito importante de{" "}
              <strong>eficiência no seu código</strong>. Então, quando você
              trabalha com conjuntos enormes de dados, você terá um bom senso de
              onde grandes lentidões provavelmente causarão gargalos, e onde
              mais atenção deve ser dedicada para obter as maiores melhorias.
              Isso também é chamado de análise de sensibilidade, e é uma parte
              importante da resolução de problemas e escrita de software de
              qualidade.
            </p>
            <p>
              Se você está tentando se preparar para sua primeira entrevista, ou
              talvez teve dificuldades na última, aumentar seu conhecimento em
              conceitos como Notação Big O e outros tópicos de ciência da
              computação ajudará a dar a você uma vantagem. Você estará melhor
              equipado para demonstrar seu potencial e impressionar para
              conseguir aquela posição.
            </p>
          </div>
        </section>

        {/* Conclusion */}
        <section className="rounded-lg border border-border bg-muted/30 p-6">
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Conclusão
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Compreender a complexidade de algoritmos não é apenas sobre passar
            em entrevistas técnicas. É sobre desenvolver a capacidade de
            escrever código eficiente, fazer melhores decisões arquiteturais e
            entender onde seu software pode ter problemas de desempenho. Às
            vezes, você não só precisa considerar as demandas de tempo de um
            algoritmo, mas também as demandas de espaço de dados (ou talvez
            ainda mais). Alguns algoritmos também operam com uma pegada de
            armazenamento menor.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/20">
        <div className="mx-auto max-w-4xl px-6 py-8 sm:px-8 lg:px-12">
          <p className="text-center text-sm text-muted-foreground">
            Este artigo é baseado em conhecimentos fundamentais de ciência da
            computação e práticas comuns da indústria de software.
          </p>
        </div>
      </footer>
    </article>
  );
}
