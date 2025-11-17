"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  HelpCircle,
  ArrowRight,
  BookOpen,
  Code2,
  AlertCircle,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export default function Faq() {
  const faqCategories = [
    {
      title: "About Big O Notation",
      icon: BookOpen,
      questions: [
        {
          question: "What is Big O notation?",
          answer:
            "Big O notation is a mathematical way to describe the limiting behavior of a function when the argument tends towards a particular value or infinity. In computer science, it's used to classify algorithms according to how their run time or space requirements grow as the input size grows. It provides an upper bound on the time complexity, describing the worst-case scenario for an algorithm's performance.",
        },
        {
          question: "Why is Big O notation important?",
          answer:
            "Big O notation helps developers understand and compare the efficiency of different algorithms. It's crucial for making informed decisions about which algorithm to use, especially when dealing with large datasets. Understanding Big O helps you write more efficient code, identify performance bottlenecks, and is essential for technical interviews and system design discussions.",
        },
        {
          question: "What does 'worst-case' mean in Big O?",
          answer:
            "Worst-case complexity describes the maximum amount of time or space an algorithm will need for any input of size n. For example, a linear search has O(n) worst-case complexity because in the worst scenario, you might need to check every element in the array. It's important to note that Big O focuses on worst-case to ensure your algorithm performs well even in the most challenging scenarios.",
        },
        {
          question: "What's the difference between time and space complexity?",
          answer:
            "Time complexity measures how the runtime of an algorithm increases as the input size grows, while space complexity measures how the memory usage increases. This analyzer focuses on time complexity. For example, an algorithm with O(n) time complexity might process n elements, while O(n) space complexity means it uses memory proportional to n elements.",
        },
        {
          question: "Is a lower Big O always better?",
          answer:
            "Generally yes, but not always. O(1) is better than O(n), which is better than O(n²). However, constants and lower-order terms matter for small inputs. An O(n²) algorithm with very small constants might outperform an O(n log n) algorithm for small datasets. Also, space complexity and other factors like code readability and maintainability should be considered.",
        },
      ],
    },
    {
      title: "Using the Analyzer",
      icon: Code2,
      questions: [
        {
          question: "How accurate is the Big O Analyzer?",
          answer:
            "The analyzer uses heuristic-based static analysis, which means it provides best-effort estimates based on common patterns and code structure. It's highly accurate for standard algorithms and common patterns like loops, recursion, and built-in methods. However, for complex metaprogramming, highly abstracted code, or edge cases, manual verification is recommended. The analyzer prioritizes educational clarity and speed over exhaustive correctness.",
        },
        {
          question: "Why can't I analyze my code?",
          answer:
            "The Analyze button is disabled when there are syntax errors in your code. Check the error count in the editor header and fix any syntax issues. The button may also be disabled if analysis is already running. Make sure your code is valid for the selected programming language.",
        },
        {
          question: "Does the analyzer execute my code?",
          answer:
            "No, the analyzer uses static analysis, meaning it analyzes your code without executing it. This makes it fast and safe - your code never leaves your browser and is never executed. The analysis is based on code structure, patterns, and heuristics rather than runtime behavior.",
        },
        {
          question: "Can I analyze code with multiple functions?",
          answer:
            "Yes, you can analyze code with multiple functions. The analyzer will evaluate the overall complexity, typically focusing on the most complex operation or the main function's complexity. For best results, provide complete, well-structured code.",
        },
        {
          question:
            "Why does my recursive function show unexpected complexity?",
          answer:
            "Recursive functions are detected by matching function names in definitions and calls. Make sure the function name is consistent. The analyzer recognizes patterns like factorial (O(n!)) and exponential (O(2ⁿ)) recursion. If the pattern doesn't match common algorithms, the result might be a general estimate. Try using more explicit patterns or verify manually.",
        },
        {
          question: "How do I get better analysis results?",
          answer:
            "Write complete, runnable functions with clear structure. Use descriptive variable names (like 'left', 'right', 'mid' for binary search) to help pattern recognition. Focus on the core algorithmic logic. Avoid highly abstracted or metaprogramming-heavy code. The analyzer works best with standard algorithm implementations.",
        },
      ],
    },
    {
      title: "Language Support",
      icon: Code2,
      questions: [
        {
          question: "Which programming languages are supported?",
          answer:
            "Currently, the analyzer supports JavaScript (ES6+), Python (3.x), and Java (8+). Each language has its own parser that understands language-specific syntax and features. Support for additional languages may be added in the future.",
        },
        {
          question: "Does it support all language features?",
          answer:
            "The analyzer focuses on structural elements that affect complexity: functions, loops, conditionals, and common patterns. It supports modern features like arrow functions, async/await, list comprehensions, and lambda expressions. However, it may not fully understand every edge case or advanced metaprogramming feature.",
        },
        {
          question: "Can I use external libraries?",
          answer:
            "You can use external libraries in your code, but the analyzer recognizes common standard library methods (like .sort(), sorted(), Collections.sort()) and their typical complexities. For custom or third-party libraries, the analyzer may not know their internal complexity, which could affect the accuracy of results.",
        },
        {
          question: "What if my code uses features not yet supported?",
          answer:
            "The analyzer will still attempt to analyze your code, but results may be less accurate. If you encounter issues, try simplifying the code structure or using more standard patterns. You can also manually verify the complexity for edge cases.",
        },
      ],
    },
    {
      title: "Complexity Classes",
      icon: BookOpen,
      questions: [
        {
          question: "What does O(1) mean?",
          answer:
            "O(1) means constant time complexity. The algorithm takes the same amount of time regardless of input size. Examples include accessing an array element by index, hash table lookups, or simple arithmetic operations.",
        },
        {
          question: "What does O(log n) mean?",
          answer:
            "O(log n) means logarithmic time complexity. The time grows logarithmically with input size. Each step typically reduces the problem size by half. Common examples include binary search, operations on balanced binary trees, and some divide-and-conquer algorithms.",
        },
        {
          question: "What does O(n) mean?",
          answer:
            "O(n) means linear time complexity. The time grows proportionally with input size. If you double the input, the time roughly doubles. Examples include iterating through an array, linear search, or finding the maximum element.",
        },
        {
          question: "What does O(n log n) mean?",
          answer:
            "O(n log n) means linearithmic time complexity. It's common in efficient sorting algorithms like merge sort, heap sort, and quick sort (average case). It combines linear and logarithmic growth, making it efficient for large datasets.",
        },
        {
          question: "What does O(n²) mean?",
          answer:
            "O(n²) means quadratic time complexity. The time grows with the square of input size. This often occurs with nested loops where each element is compared with every other element. Examples include bubble sort, selection sort, and checking for duplicates with nested loops.",
        },
        {
          question: "What does O(2ⁿ) mean?",
          answer:
            "O(2ⁿ) means exponential time complexity. The time doubles with each additional element. This is very inefficient and becomes impractical for larger inputs. Examples include naive recursive Fibonacci, generating all subsets, or brute-force solutions to certain problems.",
        },
        {
          question: "What does O(n!) mean?",
          answer:
            "O(n!) means factorial time complexity. The time grows factorially with input size. This is extremely inefficient and is typically only acceptable for very small inputs. Examples include generating all permutations, brute-force solutions to the traveling salesman problem, or exhaustive search algorithms.",
        },
      ],
    },
    {
      title: "Limitations & Troubleshooting",
      icon: AlertCircle,
      questions: [
        {
          question: "What are the limitations of the analyzer?",
          answer:
            "The analyzer uses heuristic-based analysis, not formal verification. It doesn't analyze space complexity (memory usage). Complex metaprogramming, dynamic code generation, or highly abstracted code may not be fully understood. Results are best-effort worst-case estimates focused on educational clarity rather than exhaustive correctness.",
        },
        {
          question: "Why doesn't it analyze space complexity?",
          answer:
            "The current version focuses on time complexity analysis. Space complexity analysis would require tracking memory allocations, data structure sizes, and recursive call stacks, which is more complex. Future versions may include space complexity analysis.",
        },
        {
          question: "The result seems incorrect. What should I do?",
          answer:
            "First, verify your code structure is clear and follows standard patterns. Check if the code uses features that might not be fully supported. Try simplifying the code or using more explicit patterns. You can also manually trace through your algorithm to verify. Remember, the analyzer provides estimates, and manual verification is always recommended for critical code.",
        },
        {
          question: "Can I trust the optimization suggestions?",
          answer:
            "The optimization suggestions are general recommendations based on common patterns. They're helpful starting points, but you should evaluate them in the context of your specific use case. Consider factors like input size, data characteristics, and other requirements beyond just time complexity.",
        },
        {
          question: "Does the analyzer work offline?",
          answer:
            "Yes! All analysis happens in your browser using client-side JavaScript. No code is sent to any server, and no internet connection is required after the initial page load. This ensures your code remains private and secure.",
        },
        {
          question: "How can I report issues or suggest improvements?",
          answer:
            "You can report issues or suggest improvements through the project's GitHub repository. Check the README or contact page for links to issue trackers and contribution guidelines.",
        },
      ],
    },
  ];

  return (
    <article className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3 mb-6">
            <HelpCircle className="h-8 w-8 text-primary" />
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Frequently Asked Questions
            </h1>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Find answers to common questions about Big O notation and the Big O
            Analyzer application.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Quick Links */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Quick Navigation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {faqCategories.map((category) => (
                  <Button
                    key={category.title}
                    asChild
                    variant="outline"
                    size="sm"
                  >
                    <a
                      href={`#${category.title
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {category.title}
                    </a>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* FAQ Categories */}
        {faqCategories.map((category) => {
          const Icon = category.icon;
          const categoryId = category.title.toLowerCase().replace(/\s+/g, "-");

          return (
            <section
              key={category.title}
              id={categoryId}
              className="mb-12 scroll-mt-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Icon className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-semibold text-foreground">
                  {category.title}
                </h2>
              </div>

              <div className="space-y-4">
                {category.questions.map((faq, index) => (
                  <Collapsible key={index} className="group">
                    <Card
                      className="
                        relative overflow-hidden border-border
                        transition-all duration-300
                        hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10
                        hover:bg-muted/30 dark:hover:bg-muted/40
                        hover:-translate-y-0.5
                        p-0
                      "
                    >
                      {/* Entire header block (including padding) is clickable */}
                      <CollapsibleTrigger asChild>
                        <button className="w-full text-left cursor-pointer flex items-stretch">
                          <CardHeader className="w-full py-6 px-6 transition-colors duration-200">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-left text-lg pr-4 group-hover:text-primary transition-colors duration-200">
                                {faq.question}
                              </CardTitle>
                              <div className="flex-shrink-0">
                                <ArrowRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:text-primary group-hover:scale-110 group-data-[state=open]:rotate-90" />
                              </div>
                            </div>
                          </CardHeader>
                        </button>
                      </CollapsibleTrigger>

                      <CollapsibleContent className="data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up">
                        <CardContent className="pt-0 pb-6 px-6">
                          <div className="pl-1 border-l-2 border-primary/20 group-data-[state=open]:border-primary/40 transition-colors duration-300">
                            <p className="text-base leading-relaxed text-muted-foreground pl-4">
                              {faq.answer}
                            </p>
                          </div>
                        </CardContent>
                      </CollapsibleContent>
                    </Card>
                  </Collapsible>
                ))}
              </div>
            </section>
          );
        })}

        {/* Still Have Questions */}
        <section className="mb-12 rounded-lg">
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Still Have Questions?
          </h2>
          <p className="mb-4 text-base leading-relaxed text-muted-foreground">
            If you couldn&apos;t find the answer you&apos;re looking for, check
            out our other resources or get in touch.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <Link href="/user-guide">
                <BookOpen className="mr-2 h-4 w-4" />
                User Guide
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/getting-started">Getting Started</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/how-it-works">How It Works</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/20">
        <div className="mx-auto max-w-4xl px-6 py-8 sm:px-8 lg:px-12">
          <p className="text-center text-sm text-muted-foreground">
            Can&apos;t find what you&apos;re looking for? Check the{" "}
            <Link href="/user-guide" className="text-primary hover:underline">
              User Guide
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-primary hover:underline">
              contact us
            </Link>
            .
          </p>
        </div>
      </footer>
    </article>
  );
}
