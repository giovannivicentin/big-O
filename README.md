# Big-O Analyzer

An intelligent web application that automatically analyzes source code and determines its time complexity in Big-O notation. Get instant feedback on your algorithm's performance with clear explanations and optimization suggestions.

[![Next.js](https://img.shields.io/badge/Next.js-15.3.4-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0.0-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

## Features

- **Automatic Complexity Detection** - Analyzes code and identifies time complexity: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!)
- **Multi-Language Support** - Works with JavaScript, Python, and Java
- **Real-Time Analysis** - Instant feedback as you type or paste code
- **Monaco Editor** - Professional code editor with syntax highlighting and IntelliSense
- **Human-Readable Explanations** - Clear descriptions of why your code has that complexity
- **Optimization Suggestions** - Actionable recommendations to improve performance
- **Syntax Validation** - Detects and highlights syntax errors in your code
- **Visual Complexity Chart** - Reference chart showing relative performance of complexity classes
- **Multiple Themes** - Dark, light, and high-contrast modes
- **Resizable Panels** - Customize your workspace layout
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

## Tech Stack

### Core Framework

- **Next.js 15.3.4** with App Router and Turbopack
- **React 19.0.0** with Server Components
- **TypeScript 5** for type safety

### UI & Components

- **Monaco Editor** - VS Code's editor component
- **Radix UI** - Accessible component primitives
- **Tailwind CSS 4.1** - Utility-first styling
- **Shadcn UI** - High-quality component library
- **Lucide React** - Beautiful icon library

### Analysis Engine

- Custom static analysis pipeline with:
  - Language-specific parsers (JavaScript, Python, Java)
  - Abstract Syntax Tree (AST) generation
  - Intermediate Representation (IR) normalization
  - Control Flow Graph (CFG) construction
  - Heuristic-based complexity evaluation

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- pnpm (recommended) or npm/yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/giovannivicentin/big-O.git
cd big-O

# Install dependencies
pnpm install
# or
npm install
```

### Development

```bash
# Run the development server
pnpm dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Build for Production

```bash
# Create an optimized production build
pnpm build
# or
npm run build

# Start the production server
pnpm start
# or
npm start
```

## How It Works

The Big-O Analyzer uses a sophisticated multi-stage analysis pipeline:

1. **Parsing** - Converts source code into an Abstract Syntax Tree (AST)
2. **Normalization** - Transforms language-specific AST into a language-agnostic Intermediate Representation (IR)
3. **IR Building** - Constructs a minimal control flow graph with entry and exit nodes
4. **CFG Construction** - Enhances the graph with control flow edges for loops and conditionals
5. **Bounds Analysis** - Detects loops, recursion patterns, and nesting depth heuristically
6. **Complexity Evaluation** - Maps structural patterns to Big-O complexity classes

The system recognizes common patterns like:

- Native method calls (`.sort()`, `sorted()`, `Collections.sort()`)
- Binary search implementations
- Nested loops
- Recursive functions
- Divide-and-conquer algorithms
- Factorial and exponential patterns

For detailed technical documentation, see [docs/big-o-analyzer.md](docs/big-o-analyzer.md).

## Project Structure

```
big-O/
├── app/                          # Next.js app directory
│   ├── big-o-analyzer/          # Main analyzer page
│   ├── about/                   # About page
│   ├── complexity-types/        # Complexity types reference
│   ├── faq/                     # Frequently Asked Questions
│   ├── getting-started/         # Getting started guide
│   ├── how-it-works/           # How it works documentation
│   └── user-guide/             # User guide
├── lib/                         # Core analysis library
│   ├── analysis/               # Analysis pipeline
│   │   ├── parser/             # Language parsers (JS, Python, Java)
│   │   ├── normalizer/         # AST to IR normalization
│   │   ├── ir/                 # Intermediate Representation
│   │   ├── cfg/                # Control Flow Graph
│   │   ├── bounds/             # Loop and recursion detection
│   │   ├── evaluator/          # Complexity evaluation
│   │   └── pipeline.ts         # Main orchestration
│   ├── constants/              # Constants and mappings
│   ├── types/                  # TypeScript definitions
│   └── validation/             # Syntax validators
├── components/                 # React components
│   ├── ui/                     # Shadcn UI components
│   ├── app-sidebar.tsx        # Navigation sidebar
│   └── header.tsx             # Header component
├── docs/                       # Documentation
│   ├── big-o-analyzer.md      # Technical architecture
│   └── examples_to_use_in_analyzer.md  # Code examples
└── public/                     # Static assets
```

## Usage Examples

The application comes with built-in examples for all complexity classes. Check out [docs/examples_to_use_in_analyzer.md](docs/examples_to_use_in_analyzer.md) for sample code in JavaScript, Python, and Java.

### Quick Example - Binary Search (O(log n))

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

Paste this into the analyzer, select JavaScript, and get instant complexity analysis!

## Contributing

Contributions are welcome! Here are some ways you can contribute:

- Report bugs or request features via [GitHub Issues](https://github.com/giovannivicentin/big-O/issues)
- Submit pull requests with improvements
- Add support for new programming languages
- Improve documentation and examples
- Enhance the analysis heuristics

### Adding a New Language

1. Create a parser in `lib/analysis/parser/<language>-parser.ts`
2. Implement the parser interface to generate AST nodes
3. Register the parser in `lib/analysis/parser/index.ts`
4. Add language-specific keywords and patterns to `lib/constants/index.ts`
5. Update the UI language selector in `app/big-o-analyzer/page.tsx`

See [docs/big-o-analyzer.md](docs/big-o-analyzer.md) for detailed instructions.

## Limitations

- The analyzer uses heuristic-based analysis, not formal verification
- Results are best-effort worst-case estimates
- Edge cases and metaprogramming may not be fully understood
- Focused on pedagogical clarity rather than exhaustive correctness
- Does not analyze space complexity (memory usage)

## Documentation

- [Technical Architecture](docs/big-o-analyzer.md) - Detailed explanation of the analysis pipeline
- [Technical Architecture (PT-BR)](docs/big-o-analyzer-ptbr.md) - Portuguese version
- [Code Examples](docs/examples_to_use_in_analyzer.md) - Sample code for testing

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Editor powered by [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- UI components from [Shadcn UI](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
