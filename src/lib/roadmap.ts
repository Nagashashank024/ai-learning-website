import type { Topic } from "./types";

export const roadmap: Topic[] = [
  {
    slug: "computer-basics",
    title: "Computer Basics",
    order: 1,
    level: "Beginner",
    category: "Foundations",
    icon: "◉",
    tagline: "How machines actually think.",
    description:
      "Understand what a computer is at its core: hardware, the operating system, files, the terminal and how software runs. This is the ignition switch for everything else.",
    prerequisites: [],
    duration: "1 week",
    lessons: [
      {
        title: "Hardware vs. Software",
        body: "A computer is layers: hardware (CPU, RAM, storage) executes instructions, the operating system manages resources, and applications are programs you run. The CPU only understands binary; everything else is translation on top of that.",
        keyPoints: ["CPU executes instructions", "RAM is fast, temporary memory", "Storage is slow, permanent", "OS orchestrates it all"],
      },
      {
        title: "Files, Folders & Paths",
        body: "Everything on disk is a file organized in a tree of folders. Absolute paths start at the root; relative paths start from where you are. Understanding paths prevents 90% of beginner errors.",
        keyPoints: ["Absolute vs relative paths", "Extensions describe format not type", "Hidden files start with a dot"],
      },
      {
        title: "The Terminal",
        body: "The command line is a direct text conversation with your OS. Commands like cd, ls, mkdir and cat let you navigate and manipulate files faster than any GUI. Developers live here.",
        keyPoints: ["cd changes directory", "ls lists files", "Chaining commands with pipes"],
      },
    ],
    examples: [
      { title: "Navigate the filesystem", code: "cd ~/projects\nls -la\nmkdir apex && cd apex", language: "bash", note: "Move into a folder, list everything, create and enter a new one." },
      { title: "Inspect a file", code: "cat notes.txt\nwc -l notes.txt", language: "bash", note: "Print a file and count its lines." },
    ],
    practice: [
      "Create a folder structure for a project using only the terminal.",
      "Find the largest file in your Downloads folder using the command line.",
      "Explain the difference between RAM and storage in one sentence.",
    ],
    quiz: [
      { question: "Which component executes program instructions?", options: ["RAM", "CPU", "SSD", "GPU"], answer: 1, explanation: "The CPU is the processor that executes instructions." },
      { question: "What does a relative path depend on?", options: ["The root directory", "Your current directory", "The OS version", "The file size"], answer: 1, explanation: "Relative paths are resolved from your current working directory." },
      { question: "Which is temporary memory?", options: ["SSD", "Hard drive", "RAM", "USB stick"], answer: 2, explanation: "RAM is volatile and cleared when power is lost." },
    ],
    project: {
      title: "Terminal Field Guide",
      brief: "Document 15 terminal commands you use daily with examples.",
      steps: ["Explore 15 commands", "Write one real example for each", "Organize into a markdown cheat sheet", "Store it in a folder you made from the terminal"],
    },
  },
  {
    slug: "programming",
    title: "Programming",
    order: 2,
    level: "Beginner",
    category: "Foundations",
    icon: "❯",
    tagline: "Logic before language.",
    description:
      "Programming is the art of breaking problems into precise steps. Learn variables, conditionals, loops, functions and data structures — the timeless concepts under every language.",
    prerequisites: ["computer-basics"],
    duration: "2 weeks",
    lessons: [
      {
        title: "Variables & Data Types",
        body: "Variables are labeled boxes for values. Core types include numbers, strings, booleans, and collections like lists and maps. Naming things well is half of good programming.",
        keyPoints: ["Values have types", "Names should reveal intent", "Mutable vs immutable"],
      },
      {
        title: "Control Flow",
        body: "Programs make decisions with if/else and repeat work with loops. Combining conditions and iteration lets you express any algorithm.",
        keyPoints: ["if/else branches", "for and while loops", "Break and continue"],
      },
      {
        title: "Functions & Abstraction",
        body: "Functions package reusable logic behind a name. They take inputs, return outputs, and let you think at a higher level. Abstraction is how humans handle complexity.",
        keyPoints: ["Inputs (parameters) and outputs (return)", "DRY: don't repeat yourself", "Pure functions are easiest to reason about"],
      },
    ],
    examples: [
      { title: "A simple loop", code: "for i in range(5):\n    print(i * i)", language: "python", note: "Prints the squares 0, 1, 4, 9, 16." },
      { title: "A function", code: "def greet(name):\n    return f\"Hello, {name}!\"", language: "python", note: "Reusable logic behind a clear name." },
    ],
    practice: [
      "Write pseudocode for making a cup of tea as an algorithm.",
      "Create a function that returns whether a number is even.",
      "Loop over a list and sum only the positive numbers.",
    ],
    quiz: [
      { question: "What is a function's main benefit?", options: ["It runs faster", "Reusable, named logic", "It uses less memory", "It looks nicer"], answer: 1, explanation: "Functions package reusable logic behind a name." },
      { question: "Which repeats a block of code?", options: ["Variable", "Loop", "Comment", "Type"], answer: 1, explanation: "Loops iterate over a block." },
      { question: "DRY stands for?", options: ["Do Repeat Yourself", "Don't Repeat Yourself", "Data Ready Yield", "Deploy Rapidly Yourself"], answer: 1, explanation: "DRY = Don't Repeat Yourself." },
    ],
    project: {
      title: "Number Guessing Game",
      brief: "Build a CLI game that picks a random number and gives hints.",
      steps: ["Generate a random number", "Loop to read guesses", "Give higher/lower feedback", "Track number of attempts"],
    },
  },
  {
    slug: "python",
    title: "Python",
    order: 3,
    level: "Beginner",
    category: "Foundations",
    icon: "🐍",
    tagline: "The universal first language.",
    description:
      "Python's clean syntax makes it the best first real language and the lingua franca of AI. Master its data structures, modules, and the ecosystem that powers data science.",
    prerequisites: ["programming"],
    duration: "3 weeks",
    lessons: [
      {
        title: "Pythonic Data Structures",
        body: "Lists, dicts, sets and tuples cover most needs. Comprehensions give you expressive one-liners. Learn when to reach for each.",
        keyPoints: ["Lists are ordered & mutable", "Dicts map keys to values", "Comprehensions replace loops"],
      },
      {
        title: "Modules & Packages",
        body: "Code is organized into modules you import. pip installs third-party packages from PyPI. Virtual environments keep projects isolated.",
        keyPoints: ["import brings in code", "pip installs packages", "venv isolates dependencies"],
      },
      {
        title: "Files & Errors",
        body: "Read and write files with context managers. Handle failures gracefully with try/except so your program doesn't crash on bad input.",
        keyPoints: ["with open(...) auto-closes files", "try/except catches errors", "Raise your own exceptions"],
      },
    ],
    examples: [
      { title: "Dict comprehension", code: "squares = {n: n*n for n in range(5)}\nprint(squares)", language: "python", note: "Builds {0:0, 1:1, 2:4, 3:9, 4:16}." },
      { title: "Safe file read", code: "try:\n    with open('data.txt') as f:\n        print(f.read())\nexcept FileNotFoundError:\n    print('No file yet')", language: "python", note: "Reads a file without crashing if it's missing." },
    ],
    practice: [
      "Count word frequency in a paragraph using a dict.",
      "Read a CSV and print the average of one column.",
      "Write a function with a default argument and *args.",
    ],
    quiz: [
      { question: "Which is a key-value structure?", options: ["list", "tuple", "dict", "set"], answer: 2, explanation: "Dicts map keys to values." },
      { question: "What isolates project dependencies?", options: ["pip", "venv", "import", "print"], answer: 1, explanation: "Virtual environments isolate dependencies." },
      { question: "What auto-closes a file?", options: ["for loop", "with statement", "try", "def"], answer: 1, explanation: "The with context manager closes files automatically." },
    ],
    project: {
      title: "Personal Expense Tracker",
      brief: "A CLI tool that stores expenses in a file and reports totals.",
      steps: ["Add expenses with category and amount", "Save/load from JSON", "Report totals per category", "Handle bad input gracefully"],
    },
  },
  {
    slug: "git-github",
    title: "Git & GitHub",
    order: 4,
    level: "Beginner",
    category: "Foundations",
    icon: "⑃",
    tagline: "Version control, the developer's seatbelt.",
    description:
      "Git tracks every change to your code; GitHub hosts and shares it. Learn commits, branches, merges and pull requests — the workflow of every professional team.",
    prerequisites: ["computer-basics"],
    duration: "1 week",
    lessons: [
      {
        title: "Commits & History",
        body: "A commit is a snapshot of your project with a message. The history is a timeline you can travel through. Commit early, commit often, with meaningful messages.",
        keyPoints: ["git add stages changes", "git commit snapshots them", "git log shows history"],
      },
      {
        title: "Branches & Merging",
        body: "Branches let you work on features in isolation, then merge back. This keeps main stable while you experiment.",
        keyPoints: ["git branch creates a line", "git checkout/switch moves you", "git merge combines work"],
      },
      {
        title: "Remotes & Pull Requests",
        body: "GitHub is a remote copy of your repo. You push commits up and open pull requests so others can review before merging.",
        keyPoints: ["git push uploads", "git pull downloads", "PRs enable code review"],
      },
    ],
    examples: [
      { title: "Basic commit flow", code: "git add .\ngit commit -m \"Add login form\"\ngit push origin main", language: "bash", note: "Stage, snapshot, and upload changes." },
      { title: "Feature branch", code: "git switch -c feature/search\n# ...make changes...\ngit push -u origin feature/search", language: "bash", note: "Isolate a feature then push it for a PR." },
    ],
    practice: [
      "Initialize a repo and make three meaningful commits.",
      "Create a branch, change a file, and merge it back.",
      "Open a pull request on a GitHub repo.",
    ],
    quiz: [
      { question: "What does git commit do?", options: ["Uploads to GitHub", "Snapshots staged changes", "Deletes history", "Creates a branch"], answer: 1, explanation: "Commit records a snapshot of staged changes." },
      { question: "What isolates feature work?", options: ["Commits", "Branches", "Remotes", "Tags"], answer: 1, explanation: "Branches isolate parallel work." },
      { question: "A pull request is for?", options: ["Deleting code", "Reviewing before merge", "Deploying", "Backups"], answer: 1, explanation: "PRs enable review before merging." },
    ],
    project: {
      title: "Open-Source First Contribution",
      brief: "Fork a repo, fix a small issue, and open a pull request.",
      steps: ["Find a good-first-issue", "Fork and clone", "Make the fix on a branch", "Open a clear pull request"],
    },
  },
  {
    slug: "html",
    title: "HTML",
    order: 5,
    level: "Beginner",
    category: "Web Development",
    icon: "⟨⟩",
    tagline: "The skeleton of the web.",
    description:
      "HTML structures every web page with semantic elements. Learn the document model, accessibility, forms and how browsers interpret your markup.",
    prerequisites: ["computer-basics"],
    duration: "1 week",
    lessons: [
      {
        title: "Semantic Structure",
        body: "Use elements for meaning, not appearance: header, nav, main, article, footer. Semantics help accessibility, SEO and maintainability.",
        keyPoints: ["Tags describe meaning", "One <h1> per page", "Landmarks aid screen readers"],
      },
      {
        title: "The DOM Tree",
        body: "The browser parses HTML into a tree of nodes — the DOM. JavaScript later reads and edits this tree to make pages interactive.",
        keyPoints: ["Nested tags = nested nodes", "Attributes configure elements", "The DOM is live"],
      },
      {
        title: "Forms & Accessibility",
        body: "Forms collect input. Always pair inputs with labels and use proper types. Accessibility isn't optional — it's professionalism.",
        keyPoints: ["Label every input", "Use correct input types", "alt text on images"],
      },
    ],
    examples: [
      { title: "Semantic page", code: "<header>\n  <nav>...</nav>\n</header>\n<main>\n  <article>...</article>\n</main>\n<footer>...</footer>", language: "html", note: "Structure that communicates meaning." },
      { title: "Accessible input", code: "<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\" required>", language: "html", note: "Labels link to inputs for screen readers." },
    ],
    practice: [
      "Build a semantic blog post layout without any CSS.",
      "Create a contact form with proper labels and input types.",
      "Add alt text and ARIA where appropriate.",
    ],
    quiz: [
      { question: "How many <h1> per page ideally?", options: ["As many as you want", "One", "Three", "Zero"], answer: 1, explanation: "One primary heading communicates the page topic." },
      { question: "What is the DOM?", options: ["A CSS file", "A tree of nodes", "A server", "A database"], answer: 1, explanation: "The DOM is the parsed tree of the document." },
      { question: "Inputs should always have a?", options: ["Color", "Label", "Border", "Shadow"], answer: 1, explanation: "Labels are essential for accessibility." },
    ],
    project: {
      title: "Semantic Resume Page",
      brief: "A single-page resume using only semantic HTML.",
      steps: ["Outline sections semantically", "Add a contact form", "Ensure full accessibility", "Validate the markup"],
    },
  },
  {
    slug: "css",
    title: "CSS",
    order: 6,
    level: "Beginner",
    category: "Web Development",
    icon: "◈",
    tagline: "Where structure becomes beautiful.",
    description:
      "CSS controls layout, color, typography and motion. Master the box model, Flexbox, Grid, responsive design and modern techniques for premium interfaces.",
    prerequisites: ["html"],
    duration: "2 weeks",
    lessons: [
      {
        title: "The Box Model",
        body: "Every element is a box with content, padding, border and margin. Understanding box-sizing and stacking is the foundation of layout.",
        keyPoints: ["content-box vs border-box", "Margin collapse", "Everything is a box"],
      },
      {
        title: "Flexbox & Grid",
        body: "Flexbox lays out items in one dimension; Grid handles two. Together they solve nearly every layout problem elegantly.",
        keyPoints: ["Flex for rows/columns", "Grid for 2D layouts", "gap over margins"],
      },
      {
        title: "Responsive & Motion",
        body: "Media queries and fluid units adapt layouts to any screen. Transitions and transforms add tasteful motion that guides the eye.",
        keyPoints: ["Mobile-first breakpoints", "rem/em/clamp for scale", "transition & transform"],
      },
    ],
    examples: [
      { title: "Centering with Flexbox", code: ".center {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}", language: "css", note: "The classic perfect-center pattern." },
      { title: "Responsive grid", code: ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1.5rem;\n}", language: "css", note: "Cards that reflow automatically." },
    ],
    practice: [
      "Recreate a pricing card with the box model.",
      "Build a responsive navbar with Flexbox.",
      "Use CSS Grid to make a photo gallery.",
    ],
    quiz: [
      { question: "Flexbox is best for?", options: ["2D layouts", "One-dimensional layouts", "Databases", "Animations only"], answer: 1, explanation: "Flexbox handles one dimension at a time." },
      { question: "What adapts layouts to screens?", options: ["Media queries", "Comments", "IDs", "Classes"], answer: 0, explanation: "Media queries respond to viewport size." },
      { question: "The box model includes?", options: ["Only content", "Content, padding, border, margin", "Only margin", "Fonts"], answer: 1, explanation: "All four layers make the box." },
    ],
    project: {
      title: "Premium Landing Page",
      brief: "A responsive marketing page with Grid and smooth motion.",
      steps: ["Design a hero section", "Build a responsive feature grid", "Add tasteful hover transitions", "Test on mobile"],
    },
  },
  {
    slug: "javascript",
    title: "JavaScript",
    order: 7,
    level: "Intermediate",
    category: "Web Development",
    icon: "𝗝𝗦",
    tagline: "The language of the browser.",
    description:
      "JavaScript makes the web interactive. Learn the event loop, closures, async/await, the DOM API and the modern ES features that power every framework.",
    prerequisites: ["programming", "html", "css"],
    duration: "4 weeks",
    lessons: [
      {
        title: "Functions, Scope & Closures",
        body: "Functions are first-class values. Closures let inner functions remember their outer variables — the trick behind modules and state.",
        keyPoints: ["Functions are values", "Closures capture scope", "let/const block scoping"],
      },
      {
        title: "Async JavaScript",
        body: "JS is single-threaded but non-blocking. Promises and async/await let you handle network calls without freezing the UI. The event loop schedules it all.",
        keyPoints: ["Callbacks → Promises → async/await", "The event loop", "fetch for network calls"],
      },
      {
        title: "The DOM & Events",
        body: "Select elements, listen to events, and update the page dynamically. Event delegation keeps large apps efficient.",
        keyPoints: ["querySelector selects", "addEventListener listens", "Event delegation scales"],
      },
    ],
    examples: [
      { title: "Fetch data", code: "async function load() {\n  const res = await fetch('/api/data');\n  const json = await res.json();\n  console.log(json);\n}", language: "javascript", note: "Async/await makes network code read top-to-bottom." },
      { title: "Closure counter", code: "function counter() {\n  let n = 0;\n  return () => ++n;\n}\nconst next = counter();\nnext(); // 1", language: "javascript", note: "The inner function remembers n." },
    ],
    practice: [
      "Build a to-do list that updates the DOM.",
      "Fetch data from a public API and render it.",
      "Debounce a search input with setTimeout.",
    ],
    quiz: [
      { question: "async/await is built on?", options: ["Loops", "Promises", "Classes", "Arrays"], answer: 1, explanation: "async/await is syntax over Promises." },
      { question: "What captures outer variables?", options: ["Arrays", "Closures", "Objects", "Loops"], answer: 1, explanation: "Closures remember their lexical scope." },
      { question: "What selects a DOM element?", options: ["fetch", "querySelector", "map", "reduce"], answer: 1, explanation: "querySelector returns a matching element." },
    ],
    project: {
      title: "Weather Dashboard",
      brief: "Fetch a weather API and render a live dashboard.",
      steps: ["Fetch from a weather API", "Render current conditions", "Add a search by city", "Handle errors and loading"],
    },
  },
  {
    slug: "typescript",
    title: "TypeScript",
    order: 8,
    level: "Intermediate",
    category: "Web Development",
    icon: "𝗧𝗦",
    tagline: "JavaScript that scales.",
    description:
      "TypeScript adds static types to JavaScript, catching bugs before they run. Learn types, interfaces, generics and how types make large codebases maintainable.",
    prerequisites: ["javascript"],
    duration: "2 weeks",
    lessons: [
      {
        title: "Types & Interfaces",
        body: "Annotate variables, functions and objects with types. Interfaces describe the shape of data, giving you autocomplete and safety.",
        keyPoints: ["Primitive & union types", "interface vs type", "Optional & readonly"],
      },
      {
        title: "Generics",
        body: "Generics write code that works over any type while staying type-safe. They power reusable utilities like arrays and promises.",
        keyPoints: ["<T> is a type variable", "Constraints with extends", "Reusable & safe"],
      },
      {
        title: "Narrowing & Guards",
        body: "TypeScript narrows types through control flow. Type guards let you safely handle unions and unknown data from APIs.",
        keyPoints: ["typeof / in narrowing", "Discriminated unions", "unknown over any"],
      },
    ],
    examples: [
      { title: "Interface", code: "interface User {\n  id: string;\n  name: string;\n  admin?: boolean;\n}", language: "typescript", note: "Describes the shape of a user object." },
      { title: "Generic function", code: "function first<T>(arr: T[]): T | undefined {\n  return arr[0];\n}", language: "typescript", note: "Works with any element type, safely." },
    ],
    practice: [
      "Type a function that formats currency.",
      "Model an API response with an interface.",
      "Write a generic 'last' function for arrays.",
    ],
    quiz: [
      { question: "What do generics provide?", options: ["Faster code", "Reusable, type-safe code", "Smaller files", "Styling"], answer: 1, explanation: "Generics enable reuse while preserving types." },
      { question: "Prefer over 'any' for API data?", options: ["never", "unknown", "object", "void"], answer: 1, explanation: "unknown forces safe narrowing." },
      { question: "Interfaces describe?", options: ["Colors", "Shape of data", "Loops", "Files"], answer: 1, explanation: "Interfaces describe object shapes." },
    ],
    project: {
      title: "Typed API Client",
      brief: "Wrap a REST API in a fully typed client library.",
      steps: ["Model responses with interfaces", "Type a generic fetch wrapper", "Add error types", "Publish typings"],
    },
  },
  {
    slug: "react",
    title: "React",
    order: 9,
    level: "Intermediate",
    category: "Web Development",
    icon: "⚛",
    tagline: "Interfaces as components.",
    description:
      "React builds UIs from reusable components and state. Learn JSX, hooks, state management, effects and the mental model of declarative rendering.",
    prerequisites: ["javascript", "typescript"],
    duration: "4 weeks",
    lessons: [
      {
        title: "Components & JSX",
        body: "Components are functions returning JSX. Props flow down; you compose small components into whole apps. Think in reusable pieces.",
        keyPoints: ["Components return JSX", "Props are inputs", "Composition over inheritance"],
      },
      {
        title: "State & Hooks",
        body: "useState holds local state; useEffect runs side effects. State changes trigger re-renders. Hooks unlock logic reuse.",
        keyPoints: ["useState for state", "useEffect for side effects", "Custom hooks reuse logic"],
      },
      {
        title: "Rendering & Performance",
        body: "React re-renders on state change. Keys, memoization and lifting state up keep apps fast and predictable.",
        keyPoints: ["Keys identify list items", "useMemo/useCallback", "Lift state up"],
      },
    ],
    examples: [
      { title: "Counter component", code: "function Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}", language: "tsx", note: "State drives the rendered output." },
      { title: "Effect", code: "useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);", language: "tsx", note: "Set up and clean up a side effect." },
    ],
    practice: [
      "Build a controlled form with validation.",
      "Fetch and display a list with loading state.",
      "Write a custom hook for localStorage.",
    ],
    quiz: [
      { question: "What holds local component state?", options: ["useEffect", "useState", "useRef", "props"], answer: 1, explanation: "useState manages local state." },
      { question: "Props flow?", options: ["Up", "Down", "Sideways", "Randomly"], answer: 1, explanation: "Data flows down from parent to child." },
      { question: "Lists need a?", options: ["Style", "Key", "Ref", "Class"], answer: 1, explanation: "Keys help React identify list items." },
    ],
    project: {
      title: "Kanban Board",
      brief: "A drag-free Kanban with columns, cards and local persistence.",
      steps: ["Model board state", "Build column & card components", "Add/move/delete cards", "Persist to localStorage"],
    },
  },
  {
    slug: "backend",
    title: "Backend",
    order: 10,
    level: "Intermediate",
    category: "Engineering",
    icon: "⧉",
    tagline: "The engine behind the interface.",
    description:
      "Backends handle logic, data and security on the server. Learn HTTP, routing, middleware, authentication and how to design robust services with Node.js.",
    prerequisites: ["javascript", "typescript"],
    duration: "3 weeks",
    lessons: [
      {
        title: "HTTP & Routing",
        body: "The web runs on request/response over HTTP. Servers route requests by method and path to handlers that return responses.",
        keyPoints: ["Methods: GET/POST/PUT/DELETE", "Status codes matter", "Routes map to handlers"],
      },
      {
        title: "Middleware & Validation",
        body: "Middleware runs between request and handler for logging, auth and parsing. Always validate input at the boundary.",
        keyPoints: ["Middleware pipeline", "Validate all input", "Centralize error handling"],
      },
      {
        title: "Authentication",
        body: "Identify users with sessions or tokens (JWT). Hash passwords, never store them plain, and protect routes by role.",
        keyPoints: ["Hash passwords (bcrypt)", "Sessions vs JWT", "Authorize by role"],
      },
    ],
    examples: [
      { title: "A route handler", code: "app.get('/users/:id', async (req, res) => {\n  const user = await getUser(req.params.id);\n  res.json(user);\n});", language: "javascript", note: "Maps a GET request to a data lookup." },
      { title: "Auth middleware", code: "function requireAuth(req, res, next) {\n  if (!req.user) return res.status(401).end();\n  next();\n}", language: "javascript", note: "Blocks unauthenticated requests." },
    ],
    practice: [
      "Build a REST endpoint that returns JSON.",
      "Add validation middleware to reject bad input.",
      "Hash and verify a password with bcrypt.",
    ],
    quiz: [
      { question: "Which method creates a resource?", options: ["GET", "POST", "DELETE", "HEAD"], answer: 1, explanation: "POST is used to create resources." },
      { question: "Passwords should be?", options: ["Stored plain", "Hashed", "Emailed", "Ignored"], answer: 1, explanation: "Always hash passwords before storing." },
      { question: "Middleware runs?", options: ["After response", "Between request and handler", "Only on errors", "Never"], answer: 1, explanation: "Middleware sits in the request pipeline." },
    ],
    project: {
      title: "Auth-Protected API",
      brief: "A Node API with signup, login and protected routes.",
      steps: ["Design routes", "Add password hashing", "Issue JWT on login", "Protect private endpoints"],
    },
  },
  {
    slug: "databases",
    title: "Databases",
    order: 11,
    level: "Intermediate",
    category: "Engineering",
    icon: "⬡",
    tagline: "Where data lives forever.",
    description:
      "Databases store and query your application's data. Learn relational modeling, SQL, indexes, transactions and when to choose SQL vs NoSQL.",
    prerequisites: ["backend"],
    duration: "3 weeks",
    lessons: [
      {
        title: "Relational Modeling",
        body: "Data is organized into tables with rows and columns, linked by keys. Normalize to reduce duplication and keep data consistent.",
        keyPoints: ["Tables, rows, columns", "Primary & foreign keys", "Normalization"],
      },
      {
        title: "SQL Queries",
        body: "SQL is the language of relational data: SELECT, WHERE, JOIN, GROUP BY. Master joins to combine related tables.",
        keyPoints: ["SELECT ... WHERE", "JOIN combines tables", "GROUP BY aggregates"],
      },
      {
        title: "Indexes & Transactions",
        body: "Indexes speed up reads at the cost of writes. Transactions group operations so they all succeed or all fail (ACID).",
        keyPoints: ["Indexes speed lookups", "ACID guarantees", "Transactions are atomic"],
      },
    ],
    examples: [
      { title: "A JOIN", code: "SELECT u.name, o.total\nFROM users u\nJOIN orders o ON o.user_id = u.id;", language: "sql", note: "Combines users with their orders." },
      { title: "Aggregate", code: "SELECT category, COUNT(*)\nFROM products\nGROUP BY category;", language: "sql", note: "Counts products per category." },
    ],
    practice: [
      "Design tables for a blog with posts and comments.",
      "Write a JOIN across three related tables.",
      "Add an index and measure the query speedup.",
    ],
    quiz: [
      { question: "What links two tables?", options: ["Index", "Foreign key", "Column", "View"], answer: 1, explanation: "Foreign keys reference other tables." },
      { question: "ACID transactions are?", options: ["Fast only", "All-or-nothing", "Read-only", "Optional keys"], answer: 1, explanation: "Transactions are atomic — all or nothing." },
      { question: "Indexes primarily speed up?", options: ["Writes", "Reads", "Deletes", "Backups"], answer: 1, explanation: "Indexes accelerate lookups/reads." },
    ],
    project: {
      title: "Blog Database",
      brief: "Design and query a normalized blog schema.",
      steps: ["Model users, posts, comments", "Add foreign keys", "Write analytics queries", "Add indexes for performance"],
    },
  },
  {
    slug: "apis",
    title: "APIs",
    order: 12,
    level: "Intermediate",
    category: "Engineering",
    icon: "⇌",
    tagline: "How software talks to software.",
    description:
      "APIs are contracts between systems. Master REST design, status codes, versioning, pagination, webhooks and consuming third-party services securely.",
    prerequisites: ["backend"],
    duration: "2 weeks",
    lessons: [
      {
        title: "REST Design",
        body: "REST models resources with predictable URLs and HTTP verbs. Consistency and clear naming make APIs a joy to use.",
        keyPoints: ["Resources as nouns", "Verbs via HTTP methods", "Consistent responses"],
      },
      {
        title: "Status Codes & Errors",
        body: "Return the right status: 2xx success, 4xx client errors, 5xx server errors. Structured error bodies help clients recover.",
        keyPoints: ["2xx/4xx/5xx meaning", "Structured errors", "Idempotency"],
      },
      {
        title: "Auth, Rate Limits & Webhooks",
        body: "Protect APIs with keys/tokens, throttle abusers with rate limits, and push events to clients with webhooks.",
        keyPoints: ["API keys & OAuth", "Rate limiting", "Webhooks push events"],
      },
    ],
    examples: [
      { title: "REST resource", code: "GET    /articles\nPOST   /articles\nGET    /articles/:id\nDELETE /articles/:id", language: "http", note: "Predictable resource-based routes." },
      { title: "Consume an API", code: "const res = await fetch(url, {\n  headers: { Authorization: `Bearer ${key}` }\n});", language: "javascript", note: "Send an auth token with the request." },
    ],
    practice: [
      "Design REST routes for a bookstore.",
      "Return correct status codes for edge cases.",
      "Add pagination to a list endpoint.",
    ],
    quiz: [
      { question: "404 means?", options: ["Success", "Not found", "Server error", "Unauthorized"], answer: 1, explanation: "404 is a client 'not found' error." },
      { question: "Rate limiting prevents?", options: ["Slow reads", "Abuse/overload", "Bad joins", "Type errors"], answer: 1, explanation: "Rate limits throttle excessive requests." },
      { question: "Webhooks are for?", options: ["Polling", "Pushing events", "Storing data", "Styling"], answer: 1, explanation: "Webhooks push events to subscribers." },
    ],
    project: {
      title: "Public API Aggregator",
      brief: "Combine two public APIs into one clean endpoint.",
      steps: ["Pick two APIs", "Normalize their responses", "Add caching & rate limiting", "Document the contract"],
    },
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    order: 13,
    level: "Advanced",
    category: "Engineering",
    icon: "⛨",
    tagline: "Build like an attacker thinks.",
    description:
      "Security is a mindset. Learn the OWASP Top 10, XSS, injection, secrets management, least privilege and how to defend applications end-to-end.",
    prerequisites: ["backend", "apis"],
    duration: "3 weeks",
    lessons: [
      {
        title: "The Threat Model",
        body: "Never trust input. Every boundary — browser, API, database — is an attack surface. Assume attackers see everything on the client.",
        keyPoints: ["Never trust input", "Defense in depth", "Assume breach"],
      },
      {
        title: "Common Vulnerabilities",
        body: "XSS injects scripts, SQL injection tampers queries, CSRF forges requests. Understand OWASP Top 10 to defend systematically.",
        keyPoints: ["XSS, SQLi, CSRF", "Escape & parameterize", "OWASP Top 10"],
      },
      {
        title: "Secrets & Least Privilege",
        body: "Keep secrets in vaults/env vars, never in code. Grant the minimum access needed. Rotate keys regularly.",
        keyPoints: ["Secrets in env/vaults", "Least privilege", "Rotate credentials"],
      },
    ],
    examples: [
      { title: "Parameterized query", code: "db.query('SELECT * FROM users WHERE id = $1', [id]);", language: "javascript", note: "Prevents SQL injection by separating data from code." },
      { title: "Escaping output", code: "// Never inject raw user input into HTML\nel.textContent = userInput; // safe\n// el.innerHTML = userInput; // dangerous", language: "javascript", note: "Avoid XSS by not injecting raw HTML." },
    ],
    practice: [
      "Find and fix an XSS bug in sample code.",
      "Rewrite a vulnerable query to be parameterized.",
      "Audit a project for hardcoded secrets.",
    ],
    quiz: [
      { question: "XSS involves injecting?", options: ["SQL", "Scripts into pages", "Cookies only", "CSS"], answer: 1, explanation: "XSS injects malicious scripts into pages." },
      { question: "Secrets belong in?", options: ["Source code", "Env vars/vaults", "Comments", "The frontend"], answer: 1, explanation: "Keep secrets in env vars or a vault." },
      { question: "Least privilege means?", options: ["Max access", "Minimum needed access", "No access", "Shared access"], answer: 1, explanation: "Grant only the access that's required." },
    ],
    project: {
      title: "Security Audit",
      brief: "Audit and harden a small web app.",
      steps: ["Threat-model the app", "Find OWASP issues", "Fix injection & XSS", "Move secrets to env vars"],
    },
  },
  {
    slug: "ai-fundamentals",
    title: "AI Fundamentals",
    order: 14,
    level: "Intermediate",
    category: "AI & ML",
    icon: "✦",
    tagline: "The map of intelligence.",
    description:
      "Get the big picture: what AI is, the difference between AI/ML/DL, supervised vs unsupervised learning, and where modern systems fit.",
    prerequisites: ["python"],
    duration: "1 week",
    lessons: [
      {
        title: "AI vs ML vs DL",
        body: "AI is the goal of intelligent behavior; ML learns from data; deep learning uses neural networks. Each is a subset of the last.",
        keyPoints: ["AI ⊃ ML ⊃ DL", "Rules vs learning", "Data is the fuel"],
      },
      {
        title: "Types of Learning",
        body: "Supervised learning uses labeled data, unsupervised finds structure, reinforcement learns from rewards. Choose based on your data and goal.",
        keyPoints: ["Supervised = labels", "Unsupervised = structure", "Reinforcement = rewards"],
      },
      {
        title: "The ML Workflow",
        body: "Every project: collect data, clean it, train a model, evaluate, and deploy. Iterate. Garbage in, garbage out.",
        keyPoints: ["Data → model → eval", "Train/validation/test split", "Iterate relentlessly"],
      },
    ],
    examples: [
      { title: "Framing a problem", code: "# Spam detection = supervised classification\n# Input: email text\n# Label: spam / not spam", language: "python", note: "Identify the learning type before coding." },
      { title: "Train/test split", code: "from sklearn.model_selection import train_test_split\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2)", language: "python", note: "Hold out data to measure real performance." },
    ],
    practice: [
      "Classify five real problems by learning type.",
      "Explain why we split data into train/test.",
      "List three sources of biased data.",
    ],
    quiz: [
      { question: "Deep learning is a subset of?", options: ["Statistics only", "Machine learning", "Databases", "Frontend"], answer: 1, explanation: "DL ⊂ ML ⊂ AI." },
      { question: "Labeled data implies?", options: ["Unsupervised", "Supervised", "Reinforcement", "None"], answer: 1, explanation: "Labels mean supervised learning." },
      { question: "Why split data?", options: ["To save space", "Measure true performance", "Faster training", "Prettier plots"], answer: 1, explanation: "Held-out data reveals generalization." },
    ],
    project: {
      title: "AI Concept Map",
      brief: "Create a visual map of AI subfields with examples.",
      steps: ["Diagram AI/ML/DL", "Add learning types", "Map real products to each", "Note data requirements"],
    },
  },
  {
    slug: "mathematics",
    title: "Mathematics",
    order: 15,
    level: "Advanced",
    category: "AI & ML",
    icon: "∑",
    tagline: "The language of models.",
    description:
      "The math that powers ML: linear algebra, calculus, probability and statistics. Enough intuition to understand what models actually do.",
    prerequisites: ["ai-fundamentals"],
    duration: "4 weeks",
    lessons: [
      {
        title: "Linear Algebra",
        body: "Vectors and matrices represent data and transformations. Dot products measure similarity; matrix multiplication powers neural nets.",
        keyPoints: ["Vectors = data points", "Matrices transform", "Dot product = similarity"],
      },
      {
        title: "Calculus & Gradients",
        body: "Derivatives measure change. Gradient descent uses them to minimize error — the core of how models learn.",
        keyPoints: ["Derivatives = slope", "Gradients point uphill", "Descent minimizes loss"],
      },
      {
        title: "Probability & Statistics",
        body: "Models reason under uncertainty. Distributions, expectation and Bayes' rule underlie predictions and evaluation.",
        keyPoints: ["Distributions", "Expectation & variance", "Bayes' rule"],
      },
    ],
    examples: [
      { title: "Dot product", code: "import numpy as np\na = np.array([1,2,3])\nb = np.array([4,5,6])\nprint(a @ b)  # 32", language: "python", note: "Measures alignment between vectors." },
      { title: "Gradient step", code: "w = w - lr * grad  # move against the gradient", language: "python", note: "The heart of gradient descent." },
    ],
    practice: [
      "Compute a dot product by hand and in NumPy.",
      "Explain gradient descent in plain words.",
      "Apply Bayes' rule to a medical-test example.",
    ],
    quiz: [
      { question: "Gradient descent minimizes?", options: ["Data", "Loss/error", "Speed", "Vectors"], answer: 1, explanation: "It reduces the loss function." },
      { question: "A dot product measures?", options: ["Size only", "Similarity/alignment", "Color", "Time"], answer: 1, explanation: "Dot products relate to alignment." },
      { question: "Bayes' rule updates?", options: ["Speeds", "Beliefs with evidence", "Files", "Colors"], answer: 1, explanation: "It updates probabilities given evidence." },
    ],
    project: {
      title: "Gradient Descent from Scratch",
      brief: "Implement linear regression using only NumPy.",
      steps: ["Define the loss", "Compute gradients", "Loop the update rule", "Plot the fit converging"],
    },
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    order: 16,
    level: "Advanced",
    category: "AI & ML",
    icon: "◧",
    tagline: "Learning from data.",
    description:
      "Classic ML: regression, classification, decision trees, clustering and the crucial skills of feature engineering and model evaluation.",
    prerequisites: ["mathematics"],
    duration: "4 weeks",
    lessons: [
      {
        title: "Supervised Models",
        body: "Linear/logistic regression, trees and ensembles map inputs to outputs. Start simple; complexity rarely beats good features.",
        keyPoints: ["Regression vs classification", "Trees & random forests", "Simple baselines first"],
      },
      {
        title: "Evaluation & Overfitting",
        body: "Accuracy isn't enough. Use precision, recall, and cross-validation. Overfitting means memorizing, not learning.",
        keyPoints: ["Precision/recall/F1", "Cross-validation", "Bias-variance tradeoff"],
      },
      {
        title: "Feature Engineering",
        body: "Good features beat fancy models. Scale, encode and create features that expose the signal in your data.",
        keyPoints: ["Scaling & encoding", "Feature creation", "Leakage kills models"],
      },
    ],
    examples: [
      { title: "Train a model", code: "from sklearn.ensemble import RandomForestClassifier\nclf = RandomForestClassifier().fit(X_tr, y_tr)\nprint(clf.score(X_te, y_te))", language: "python", note: "Fit and evaluate in a few lines." },
      { title: "Cross-validation", code: "from sklearn.model_selection import cross_val_score\ncross_val_score(clf, X, y, cv=5).mean()", language: "python", note: "More reliable performance estimate." },
    ],
    practice: [
      "Train a classifier on a public dataset.",
      "Compare accuracy vs F1 on imbalanced data.",
      "Detect and fix data leakage.",
    ],
    quiz: [
      { question: "Overfitting means the model?", options: ["Generalizes well", "Memorizes training data", "Is too simple", "Runs slowly"], answer: 1, explanation: "It fits noise instead of signal." },
      { question: "Better for imbalanced data?", options: ["Accuracy", "Precision/recall", "Speed", "Loss only"], answer: 1, explanation: "Precision/recall reveal minority-class performance." },
      { question: "Data leakage causes?", options: ["Honest scores", "Overly optimistic scores", "Slower training", "Nothing"], answer: 1, explanation: "Leakage inflates evaluation unrealistically." },
    ],
    project: {
      title: "Churn Predictor",
      brief: "Predict customer churn end-to-end.",
      steps: ["Clean & engineer features", "Train several models", "Evaluate with cross-validation", "Interpret feature importance"],
    },
  },
  {
    slug: "neural-networks",
    title: "Neural Networks",
    order: 17,
    level: "Advanced",
    category: "AI & ML",
    icon: "◍",
    tagline: "Learning like a brain (sort of).",
    description:
      "Neural networks stack layers of neurons to learn complex patterns. Learn activations, forward/backward passes and backpropagation.",
    prerequisites: ["machine-learning"],
    duration: "3 weeks",
    lessons: [
      {
        title: "Neurons & Layers",
        body: "A neuron computes a weighted sum plus an activation. Stack them into layers and a network can approximate almost any function.",
        keyPoints: ["Weights & biases", "Activation functions", "Depth adds capacity"],
      },
      {
        title: "Forward & Backward Pass",
        body: "Forward pass computes predictions; backprop computes gradients of the loss w.r.t. every weight so they can be updated.",
        keyPoints: ["Forward = predict", "Backprop = gradients", "Chain rule everywhere"],
      },
      {
        title: "Training Dynamics",
        body: "Learning rate, batch size and initialization shape training. Watch for vanishing gradients and use normalization.",
        keyPoints: ["Learning rate matters", "Batching & epochs", "Vanishing/exploding gradients"],
      },
    ],
    examples: [
      { title: "A tiny net", code: "import torch.nn as nn\nnet = nn.Sequential(\n  nn.Linear(4, 16), nn.ReLU(),\n  nn.Linear(16, 3))", language: "python", note: "Two layers with a ReLU activation." },
      { title: "Training step", code: "loss = criterion(net(x), y)\nloss.backward()\noptim.step(); optim.zero_grad()", language: "python", note: "Backprop then update weights." },
    ],
    practice: [
      "Build a 2-layer net for a toy dataset.",
      "Experiment with learning rates and observe loss.",
      "Explain backprop using the chain rule.",
    ],
    quiz: [
      { question: "Backprop computes?", options: ["Predictions", "Gradients", "Data", "Labels"], answer: 1, explanation: "Backprop computes gradients for updates." },
      { question: "Activation functions add?", options: ["Non-linearity", "Speed", "Memory", "Labels"], answer: 0, explanation: "They introduce non-linearity." },
      { question: "Too-high learning rate causes?", options: ["Smooth training", "Divergence", "No effect", "Better accuracy"], answer: 1, explanation: "It can make training diverge." },
    ],
    project: {
      title: "Digit Classifier",
      brief: "Train a neural net to recognize handwritten digits.",
      steps: ["Load MNIST", "Define a small MLP", "Train & track loss", "Evaluate accuracy"],
    },
  },
  {
    slug: "deep-learning",
    title: "Deep Learning",
    order: 18,
    level: "Expert",
    category: "AI & ML",
    icon: "◈",
    tagline: "Depth unlocks power.",
    description:
      "Deep learning scales neural networks with CNNs for vision, RNNs for sequences, regularization and transfer learning.",
    prerequisites: ["neural-networks"],
    duration: "4 weeks",
    lessons: [
      {
        title: "CNNs for Vision",
        body: "Convolutions detect local patterns and share weights, making them ideal for images. Pooling reduces dimensions.",
        keyPoints: ["Convolutions detect features", "Weight sharing", "Pooling downsamples"],
      },
      {
        title: "Sequences: RNNs to Attention",
        body: "RNNs/LSTMs process sequences but struggle with long context. Attention overcame this, paving the way for Transformers.",
        keyPoints: ["RNN/LSTM memory", "Long-range struggles", "Attention as fix"],
      },
      {
        title: "Regularization & Transfer",
        body: "Dropout, augmentation and early stopping fight overfitting. Transfer learning reuses pretrained models for small datasets.",
        keyPoints: ["Dropout & augmentation", "Early stopping", "Fine-tuning pretrained nets"],
      },
    ],
    examples: [
      { title: "Conv layer", code: "nn.Conv2d(in_channels=3, out_channels=32, kernel_size=3)", language: "python", note: "Detects 32 kinds of local patterns." },
      { title: "Transfer learning", code: "model = resnet18(weights='IMAGENET1K_V1')\nmodel.fc = nn.Linear(512, num_classes)", language: "python", note: "Reuse a pretrained backbone." },
    ],
    practice: [
      "Train a CNN on an image dataset.",
      "Add dropout and compare overfitting.",
      "Fine-tune a pretrained model on new classes.",
    ],
    quiz: [
      { question: "CNNs are best for?", options: ["Tabular data", "Images", "Databases", "Text only"], answer: 1, explanation: "CNNs excel at spatial/image data." },
      { question: "Dropout helps with?", options: ["Speed", "Overfitting", "Loading data", "Plotting"], answer: 1, explanation: "Dropout regularizes the network." },
      { question: "Transfer learning reuses?", options: ["Data only", "Pretrained weights", "Nothing", "Labels"], answer: 1, explanation: "It reuses learned features." },
    ],
    project: {
      title: "Image Classifier with Transfer Learning",
      brief: "Fine-tune a pretrained model on a custom dataset.",
      steps: ["Collect a small dataset", "Load a pretrained backbone", "Fine-tune the head", "Evaluate & visualize errors"],
    },
  },
  {
    slug: "transformers",
    title: "Transformers",
    order: 19,
    level: "Expert",
    category: "AI & ML",
    icon: "⧗",
    tagline: "Attention is all you need.",
    description:
      "The architecture behind modern AI. Understand self-attention, positional encoding, multi-head attention and why Transformers scale.",
    prerequisites: ["deep-learning"],
    duration: "3 weeks",
    lessons: [
      {
        title: "Self-Attention",
        body: "Each token attends to every other token, weighting relevance. This captures context regardless of distance.",
        keyPoints: ["Query/Key/Value", "Attention weights", "Context, any distance"],
      },
      {
        title: "Multi-Head & Positional Encoding",
        body: "Multiple attention heads capture different relationships. Positional encodings inject order since attention is order-agnostic.",
        keyPoints: ["Heads = multiple views", "Positional encoding", "Parallelizable"],
      },
      {
        title: "Encoder, Decoder & Scale",
        body: "Encoders understand, decoders generate. Transformers parallelize well, so they scale to billions of parameters.",
        keyPoints: ["Encoder vs decoder", "Residuals & layernorm", "Scales beautifully"],
      },
    ],
    examples: [
      { title: "Attention formula", code: "Attention(Q,K,V) = softmax(QKᵀ / √d) · V", language: "text", note: "Scaled dot-product attention in one line." },
      { title: "Using a model", code: "from transformers import pipeline\npipe = pipeline('sentiment-analysis')\npipe('I love this!')", language: "python", note: "Run a pretrained Transformer instantly." },
    ],
    practice: [
      "Explain Q, K, V in your own words.",
      "Draw the attention matrix for a short sentence.",
      "Run a HuggingFace pipeline on custom text.",
    ],
    quiz: [
      { question: "Self-attention lets tokens?", options: ["Ignore context", "Attend to each other", "Sort themselves", "Compress"], answer: 1, explanation: "Tokens weigh each other's relevance." },
      { question: "Positional encoding adds?", options: ["Color", "Order information", "Speed", "Labels"], answer: 1, explanation: "It injects sequence order." },
      { question: "Transformers scale well because they?", options: ["Use RNNs", "Parallelize", "Are small", "Avoid math"], answer: 1, explanation: "Attention is highly parallelizable." },
    ],
    project: {
      title: "Mini Attention Visualizer",
      brief: "Visualize attention weights for a sentence.",
      steps: ["Load a small model", "Extract attention weights", "Render a heatmap", "Interpret the patterns"],
    },
  },
  {
    slug: "llms",
    title: "LLMs",
    order: 20,
    level: "Expert",
    category: "Applied AI",
    icon: "◐",
    tagline: "Language, at scale.",
    description:
      "Large Language Models generate and understand text. Learn tokens, context windows, temperature, pretraining vs fine-tuning and their limits.",
    prerequisites: ["transformers"],
    duration: "2 weeks",
    lessons: [
      {
        title: "How LLMs Work",
        body: "LLMs predict the next token from context. Trained on vast text, they encode broad knowledge but can hallucinate.",
        keyPoints: ["Next-token prediction", "Tokens ≠ words", "Hallucination risk"],
      },
      {
        title: "Context, Temperature & Sampling",
        body: "The context window limits what a model sees at once. Temperature and top-p control randomness of outputs.",
        keyPoints: ["Context window limits", "Temperature = creativity", "top-p / top-k sampling"],
      },
      {
        title: "Pretraining vs Fine-tuning",
        body: "Pretraining builds general ability; fine-tuning and instruction tuning specialize behavior. RLHF aligns to human preference.",
        keyPoints: ["Pretrain → fine-tune", "Instruction tuning", "RLHF alignment"],
      },
    ],
    examples: [
      { title: "Chat API call", code: "const res = await client.chat.completions.create({\n  model: 'gpt-4o-mini',\n  messages: [{ role: 'user', content: 'Explain LLMs' }]\n});", language: "javascript", note: "The standard chat completion pattern." },
      { title: "Temperature effect", code: "// temperature 0 → deterministic\n// temperature 1 → creative/varied", language: "text", note: "Tune randomness for the task." },
    ],
    practice: [
      "Estimate token count for a paragraph.",
      "Compare outputs at temperature 0 vs 1.",
      "List three tasks LLMs are unreliable at.",
    ],
    quiz: [
      { question: "LLMs fundamentally predict?", options: ["Images", "The next token", "Prices", "Colors"], answer: 1, explanation: "They predict the next token." },
      { question: "Higher temperature yields?", options: ["More deterministic", "More varied output", "Faster output", "Shorter output"], answer: 1, explanation: "Temperature raises randomness." },
      { question: "Hallucination means?", options: ["Correct facts", "Confident wrong output", "Slow output", "No output"], answer: 1, explanation: "The model states false info confidently." },
    ],
    project: {
      title: "LLM Playground",
      brief: "Build a UI to compare models and parameters.",
      steps: ["Call an LLM API", "Expose temperature/top-p", "Show token usage", "Compare two models side by side"],
    },
  },
  {
    slug: "prompt-engineering",
    title: "Prompt Engineering",
    order: 21,
    level: "Advanced",
    category: "Applied AI",
    icon: "✎",
    tagline: "Programming in natural language.",
    description:
      "Crafting prompts that reliably produce great results. Learn roles, few-shot examples, chain-of-thought, structured output and prompt injection defense.",
    prerequisites: ["llms"],
    duration: "1 week",
    lessons: [
      {
        title: "Anatomy of a Great Prompt",
        body: "Set a role, give context, be specific about the task and desired format. Constraints reduce ambiguity.",
        keyPoints: ["Role + context + task", "Be specific", "Specify output format"],
      },
      {
        title: "Few-shot & Chain-of-Thought",
        body: "Show examples to steer style. Asking the model to reason step by step improves accuracy on hard tasks.",
        keyPoints: ["Few-shot examples", "Step-by-step reasoning", "Self-check outputs"],
      },
      {
        title: "Structured Output & Safety",
        body: "Request JSON for machine use. Defend against prompt injection by isolating and never trusting user text as instructions.",
        keyPoints: ["Ask for JSON schema", "Prompt injection defense", "Validate outputs"],
      },
    ],
    examples: [
      { title: "Role + format", code: "You are a senior editor.\nRewrite the text below in 3 bullet points.\nReturn only JSON: {\"bullets\": string[]}", language: "text", note: "Role, task, and explicit output format." },
      { title: "Few-shot", code: "Input: happy → Output: 😀\nInput: sad → Output: 😢\nInput: angry → Output:", language: "text", note: "Examples steer the pattern." },
    ],
    practice: [
      "Rewrite a vague prompt to be specific.",
      "Design a few-shot prompt for classification.",
      "Add a defense against prompt injection.",
    ],
    quiz: [
      { question: "Chain-of-thought improves?", options: ["Speed", "Reasoning accuracy", "Token cost", "Colors"], answer: 1, explanation: "Step-by-step reasoning helps hard tasks." },
      { question: "For machine use, request?", options: ["Poetry", "Structured JSON", "Long essays", "Emojis"], answer: 1, explanation: "Structured output is parseable." },
      { question: "Prompt injection exploits?", options: ["Fast models", "Trusting user text as instructions", "Small prompts", "JSON"], answer: 1, explanation: "It hijacks the model via untrusted input." },
    ],
    project: {
      title: "Prompt Library",
      brief: "Build a reusable, tested prompt template collection.",
      steps: ["Write role-based templates", "Add few-shot variants", "Test on edge cases", "Document best practices"],
    },
  },
  {
    slug: "rag",
    title: "RAG",
    order: 22,
    level: "Expert",
    category: "Applied AI",
    icon: "⌕",
    tagline: "Give your AI a memory.",
    description:
      "Retrieval-Augmented Generation grounds LLMs in your own data. Learn embeddings, vector search, chunking and building accurate, cited answers.",
    prerequisites: ["prompt-engineering"],
    duration: "2 weeks",
    lessons: [
      {
        title: "Why RAG",
        body: "LLMs don't know your private docs and can hallucinate. RAG retrieves relevant text and feeds it as context for grounded answers.",
        keyPoints: ["Grounds answers in data", "Reduces hallucination", "Enables citations"],
      },
      {
        title: "Embeddings & Vector Search",
        body: "Embeddings turn text into vectors where similar meaning is nearby. Vector databases find the closest chunks to a query.",
        keyPoints: ["Embeddings = meaning vectors", "Cosine similarity", "Vector DBs"],
      },
      {
        title: "Chunking & Retrieval Quality",
        body: "How you split documents affects retrieval. Overlap, metadata and re-ranking improve which chunks the model sees.",
        keyPoints: ["Chunk size & overlap", "Metadata filtering", "Re-ranking"],
      },
    ],
    examples: [
      { title: "Embed & search", code: "const q = await embed(query);\nconst hits = await index.query(q, { topK: 5 });", language: "javascript", note: "Find the 5 most similar chunks." },
      { title: "Grounded prompt", code: "Answer using ONLY the context below.\nContext:\n{{chunks}}\nQuestion: {{query}}", language: "text", note: "Constrain the model to retrieved context." },
    ],
    practice: [
      "Chunk a document with overlap.",
      "Embed and query a small vector store.",
      "Add citations to generated answers.",
    ],
    quiz: [
      { question: "RAG mainly reduces?", options: ["Speed", "Hallucination", "Cost", "Tokens"], answer: 1, explanation: "Grounding reduces made-up answers." },
      { question: "Embeddings represent?", options: ["Colors", "Meaning as vectors", "File sizes", "Dates"], answer: 1, explanation: "They encode semantic meaning." },
      { question: "Vector search finds?", options: ["Exact matches", "Semantically similar text", "Random text", "Newest text"], answer: 1, explanation: "It finds nearest vectors by meaning." },
    ],
    project: {
      title: "Chat with Your Docs",
      brief: "Build a RAG assistant over your own documents.",
      steps: ["Chunk & embed documents", "Store in a vector index", "Retrieve top chunks", "Generate cited answers"],
    },
  },
  {
    slug: "ai-agents",
    title: "AI Agents",
    order: 23,
    level: "Expert",
    category: "Applied AI",
    icon: "⬦",
    tagline: "AI that takes action.",
    description:
      "Agents plan, use tools and act toward goals. Learn tool calling, the ReAct loop, memory, multi-step planning and safety guardrails.",
    prerequisites: ["rag"],
    duration: "3 weeks",
    lessons: [
      {
        title: "Tools & Function Calling",
        body: "Agents extend LLMs with tools — search, code, APIs. The model chooses which tool to call and with what arguments.",
        keyPoints: ["Tools = capabilities", "Function/tool calling", "Structured arguments"],
      },
      {
        title: "The ReAct Loop",
        body: "Reason → Act → Observe → repeat. The agent thinks, calls a tool, reads the result, and iterates until done.",
        keyPoints: ["Reason then act", "Observe results", "Loop to goal"],
      },
      {
        title: "Memory & Guardrails",
        body: "Agents need memory to stay coherent and guardrails to stay safe: limit tools, validate actions, and cap steps.",
        keyPoints: ["Short/long-term memory", "Action validation", "Step & cost limits"],
      },
    ],
    examples: [
      { title: "Tool definition", code: "{ name: 'search', parameters: { query: 'string' } }", language: "json", note: "Describe a tool the model can call." },
      { title: "ReAct step", code: "Thought: I need current weather\nAction: search('weather NYC')\nObservation: 12°C, rain", language: "text", note: "One cycle of reason-act-observe." },
    ],
    practice: [
      "Define two tools for an agent.",
      "Trace a ReAct loop by hand.",
      "Add a step limit and validation guardrail.",
    ],
    quiz: [
      { question: "The ReAct loop is?", options: ["Read-Act", "Reason-Act-Observe", "Run-Await", "Retry-Ack"], answer: 1, explanation: "Reason, Act, Observe, repeat." },
      { question: "Tools give agents?", options: ["Memory only", "Capabilities/actions", "Speed", "Colors"], answer: 1, explanation: "Tools let agents act on the world." },
      { question: "Guardrails provide?", options: ["Creativity", "Safety limits", "More tokens", "Faster loops"], answer: 1, explanation: "They constrain unsafe actions." },
    ],
    project: {
      title: "Research Agent",
      brief: "Build an agent that researches a topic with tools.",
      steps: ["Define search & summarize tools", "Implement a ReAct loop", "Add memory & step limits", "Produce a cited report"],
    },
  },
  {
    slug: "ai-applications",
    title: "AI Applications",
    order: 24,
    level: "Expert",
    category: "Applied AI",
    icon: "◆",
    tagline: "From model to product.",
    description:
      "Turn AI into real products. Learn UX for AI, streaming responses, cost/latency tradeoffs, evaluation and handling failure gracefully.",
    prerequisites: ["ai-agents", "react", "apis"],
    duration: "3 weeks",
    lessons: [
      {
        title: "AI Product UX",
        body: "Great AI UX sets expectations, streams output, shows sources and lets users correct mistakes. Design for the model's fallibility.",
        keyPoints: ["Stream responses", "Show confidence & sources", "Easy correction"],
      },
      {
        title: "Cost, Latency & Caching",
        body: "Balance quality vs speed vs price. Cache results, pick the right model per task, and batch where possible.",
        keyPoints: ["Model selection per task", "Caching", "Latency budgets"],
      },
      {
        title: "Evaluation & Reliability",
        body: "Measure quality with evals and user feedback. Add fallbacks and retries so failures degrade gracefully.",
        keyPoints: ["Automated evals", "Human feedback loops", "Graceful fallbacks"],
      },
    ],
    examples: [
      { title: "Streaming response", code: "for await (const chunk of stream) {\n  render(chunk.delta);\n}", language: "javascript", note: "Show tokens as they arrive." },
      { title: "Model routing", code: "const model = simple ? 'mini' : 'pro';", language: "javascript", note: "Cheaper model for easy tasks." },
    ],
    practice: [
      "Add streaming to an AI chat UI.",
      "Design a fallback when the API fails.",
      "Write three evals for an AI feature.",
    ],
    quiz: [
      { question: "Streaming improves?", options: ["Accuracy", "Perceived latency", "Cost", "Security"], answer: 1, explanation: "Users see progress immediately." },
      { question: "Model routing optimizes?", options: ["Only quality", "Cost vs quality", "Colors", "Fonts"], answer: 1, explanation: "Use cheaper models where possible." },
      { question: "Evals measure?", options: ["Server uptime", "Output quality", "Disk space", "Fonts"], answer: 1, explanation: "Evals quantify AI quality." },
    ],
    project: {
      title: "AI Feature in a Real App",
      brief: "Ship a production-quality AI feature.",
      steps: ["Design the UX", "Add streaming & sources", "Implement caching & fallbacks", "Write evals"],
    },
  },
  {
    slug: "deployment",
    title: "Deployment",
    order: 25,
    level: "Advanced",
    category: "Career",
    icon: "▲",
    tagline: "Ship it to the world.",
    description:
      "Get code into production reliably. Learn environments, CI/CD, containers, monitoring, secrets and scaling for real traffic.",
    prerequisites: ["backend", "cybersecurity"],
    duration: "2 weeks",
    lessons: [
      {
        title: "Environments & CI/CD",
        body: "Separate dev, staging and prod. CI/CD automates testing and deployment so every change ships safely and fast.",
        keyPoints: ["dev/staging/prod", "Automated tests in CI", "Continuous deployment"],
      },
      {
        title: "Containers & Config",
        body: "Containers package your app with its dependencies for consistent runs everywhere. Config and secrets come from the environment.",
        keyPoints: ["Docker images", "Config via env vars", "Immutable builds"],
      },
      {
        title: "Monitoring & Scaling",
        body: "You can't fix what you can't see. Add logs, metrics and alerts. Scale horizontally and use CDNs and caching.",
        keyPoints: ["Logs, metrics, alerts", "Horizontal scaling", "CDN & caching"],
      },
    ],
    examples: [
      { title: "Env-based config", code: "const key = process.env.API_KEY; // never hardcode", language: "javascript", note: "Secrets come from the environment." },
      { title: "Simple CI step", code: "- run: npm ci\n- run: npm test\n- run: npm run build", language: "yaml", note: "Install, test, build on every push." },
    ],
    practice: [
      "Deploy a static frontend to a host.",
      "Add a CI pipeline that runs tests.",
      "Add logging and a health check endpoint.",
    ],
    quiz: [
      { question: "CI/CD automates?", options: ["Design", "Test & deploy", "Marketing", "Databases"], answer: 1, explanation: "It automates testing and deployment." },
      { question: "Secrets should come from?", options: ["Source code", "Environment", "Comments", "The client"], answer: 1, explanation: "Load secrets from the environment." },
      { question: "Monitoring provides?", options: ["Colors", "Visibility into production", "More features", "Faster code"], answer: 1, explanation: "Logs/metrics/alerts give visibility." },
    ],
    project: {
      title: "Production Deploy Pipeline",
      brief: "Deploy a full-stack app with CI/CD and monitoring.",
      steps: ["Containerize the app", "Set up CI/CD", "Configure env secrets", "Add health checks & logging"],
    },
  },
  {
    slug: "real-projects",
    title: "Real Projects",
    order: 26,
    level: "Expert",
    category: "Career",
    icon: "★",
    tagline: "Prove it. Build for real.",
    description:
      "Consolidate everything by shipping portfolio-worthy projects: a full-stack AI product, a RAG assistant and an autonomous agent — deployed and documented.",
    prerequisites: ["ai-applications", "deployment"],
    duration: "Ongoing",
    lessons: [
      {
        title: "Choosing the Right Project",
        body: "Pick projects that solve a real problem and showcase range. Depth beats quantity — one polished product beats ten demos.",
        keyPoints: ["Solve a real problem", "Show range", "Polish over quantity"],
      },
      {
        title: "Building in Public",
        body: "Document your process, write a great README, and share progress. This builds credibility and a network.",
        keyPoints: ["Great README", "Share progress", "Write about learnings"],
      },
      {
        title: "The Capstone",
        body: "Combine full-stack, AI, security and deployment into one flagship product with tests, monitoring and docs.",
        keyPoints: ["End-to-end integration", "Tests & monitoring", "Clear documentation"],
      },
    ],
    examples: [
      { title: "Project README skeleton", code: "# Project\n## Demo\n## Features\n## Architecture\n## Setup\n## Learnings", language: "markdown", note: "A recruiter-friendly structure." },
      { title: "Ship checklist", code: "[] Tests\n[] Deployed\n[] README\n[] Monitoring", language: "text", note: "Definition of 'done'." },
    ],
    practice: [
      "Draft specs for a capstone product.",
      "Write a compelling project README.",
      "Deploy one project publicly and share it.",
    ],
    quiz: [
      { question: "Portfolios should favor?", options: ["Many demos", "Few polished products", "No projects", "Only tutorials"], answer: 1, explanation: "Depth and polish stand out." },
      { question: "A great README improves?", options: ["Speed", "Credibility & clarity", "Cost", "Security"], answer: 1, explanation: "It communicates your work clearly." },
      { question: "A capstone should be?", options: ["A single script", "End-to-end integrated", "Undeployed", "Undocumented"], answer: 1, explanation: "It integrates everything you've learned." },
    ],
    project: {
      title: "Flagship Capstone",
      brief: "Design, build, deploy and document a flagship AI product.",
      steps: ["Scope a real product", "Build full-stack + AI", "Secure & deploy it", "Document and share publicly"],
    },
  },
];

export const topicsBySlug: Record<string, Topic> = Object.fromEntries(
  roadmap.map((t) => [t.slug, t]),
);

export function getTopic(slug: string): Topic | undefined {
  return topicsBySlug[slug];
}

export function nextTopic(slug: string): Topic | undefined {
  const t = topicsBySlug[slug];
  if (!t) return undefined;
  return roadmap.find((r) => r.order === t.order + 1);
}

export function prevTopic(slug: string): Topic | undefined {
  const t = topicsBySlug[slug];
  if (!t) return undefined;
  return roadmap.find((r) => r.order === t.order - 1);
}

export const categories: { name: string; blurb: string }[] = [
  { name: "Foundations", blurb: "Computers, logic, Python & version control." },
  { name: "Web Development", blurb: "HTML, CSS, JavaScript, TypeScript & React." },
  { name: "Engineering", blurb: "Backends, databases, APIs & security." },
  { name: "AI & ML", blurb: "Fundamentals, math, neural nets & deep learning." },
  { name: "Applied AI", blurb: "LLMs, prompting, RAG, agents & apps." },
  { name: "Career", blurb: "Deployment & portfolio-grade real projects." },
];
