export type Language =
  | 'JavaScript' |'Python' |'TypeScript' |'HTML' |'CSS' |'Java' |'C++' |'Go' |'Rust' |'SQL';

export type SnippetStatus = 'active' | 'flagged' | 'removed';

export interface Snippet {
  id: string;
  title: string;
  author: string;
  language: Language;
  code: string;
  votes: number;
  status: SnippetStatus;
  createdAt: string; // ISO string
  flagReason?: string;
}

export const LANGUAGE_COLORS: Record<Language, { variant: 'emerald' | 'blue' | 'amber' | 'red' | 'purple' | 'cyan' | 'zinc' | 'orange' | 'pink' | 'indigo'; dot: string }> = {
  JavaScript: { variant: 'amber', dot: '#f59e0b' },
  Python: { variant: 'blue', dot: '#3b82f6' },
  TypeScript: { variant: 'indigo', dot: '#6366f1' },
  HTML: { variant: 'orange', dot: '#f97316' },
  CSS: { variant: 'purple', dot: '#a855f7' },
  Java: { variant: 'red', dot: '#ef4444' },
  'C++': { variant: 'cyan', dot: '#06b6d4' },
  Go: { variant: 'cyan', dot: '#22d3ee' },
  Rust: { variant: 'orange', dot: '#fb923c' },
  SQL: { variant: 'emerald', dot: '#10b981' },
};

export const LANGUAGES: Language[] = [
  'JavaScript',
  'Python',
  'TypeScript',
  'HTML',
  'CSS',
  'Java',
  'C++',
  'Go',
  'Rust',
  'SQL',
];

export const INITIAL_SNIPPETS: Snippet[] = [
  {
    id: 'snip-001',
    title: 'Debounce function in vanilla JS',
    author: 'Lena Kowalski',
    language: 'JavaScript',
    code: `function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Usage
const onSearch = debounce((query) => {
  console.log('Searching:', query);
}, 300);`,
    votes: 47,
    status: 'active',
    createdAt: '2026-04-22T14:30:00.000Z',
  },
  {
    id: 'snip-002',
    title: 'Async retry with exponential backoff',
    author: 'Marcus Osei',
    language: 'TypeScript',
    code: `async function retry<T>(
  fn: () => Promise<T>,
  retries = 3,
  delay = 500
): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    if (retries === 0) throw err;
    await new Promise((r) => setTimeout(r, delay));
    return retry(fn, retries - 1, delay * 2);
  }
}`,
    votes: 38,
    status: 'active',
    createdAt: '2026-04-23T09:15:00.000Z',
  },
  {
    id: 'snip-003',
    title: 'Flatten nested list recursively',
    author: 'Priya Nair',
    language: 'Python',
    code: `def flatten(lst):
    result = []
    for item in lst:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result

# Example
nested = [1, [2, [3, 4], 5], [6, 7]]
print(flatten(nested))  # [1, 2, 3, 4, 5, 6, 7]`,
    votes: 29,
    status: 'active',
    createdAt: '2026-04-23T16:45:00.000Z',
  },
  {
    id: 'snip-004',
    title: 'CSS glassmorphism card',
    author: 'Tobias Müller',
    language: 'CSS',
    code: `.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  padding: 24px;
}`,
    votes: 22,
    status: 'active',
    createdAt: '2026-04-24T08:00:00.000Z',
  },
  {
    id: 'snip-005',
    title: 'Paginate query with offset in PostgreSQL',
    author: 'Sofia Reyes',
    language: 'SQL',
    code: `-- Paginate users, 20 per page
SELECT
  id,
  username,
  email,
  created_at
FROM users
WHERE deleted_at IS NULL
ORDER BY created_at DESC
LIMIT 20
OFFSET ($1 - 1) * 20;

-- $1 = page number (1-indexed)`,
    votes: 18,
    status: 'active',
    createdAt: '2026-04-24T11:20:00.000Z',
  },
  {
    id: 'snip-006',
    title: 'Channel-based worker pool in Go',
    author: 'Hiroshi Tanaka',
    language: 'Go',
    code: `func workerPool(jobs <-chan int, results chan<- int, workers int) {
  var wg sync.WaitGroup
  for i := 0; i < workers; i++ {
    wg.Add(1)
    go func() {
      defer wg.Done()
      for j := range jobs {
        results <- j * j
      }
    }()
  }
  go func() {
    wg.Wait()
    close(results)
  }()
}`,
    votes: 15,
    status: 'flagged',
    flagReason: 'Possible unsafe goroutine usage — under review',
    createdAt: '2026-04-24T13:55:00.000Z',
  },
  {
    id: 'snip-007',
    title: 'Responsive navbar with flexbox',
    author: 'Amara Diallo',
    language: 'HTML',
    code: `<nav class="navbar">
  <a href="/" class="brand">MyApp</a>
  <button class="hamburger" aria-label="Toggle menu">&#9776;</button>
  <ul class="nav-links">
    <li><a href="/about">About</a></li>
    <li><a href="/docs">Docs</a></li>
    <li><a href="/blog">Blog</a></li>
  </ul>
</nav>`,
    votes: 11,
    status: 'active',
    createdAt: '2026-04-25T07:30:00.000Z',
  },
  {
    id: 'snip-008',
    title: 'Generic Result type in Rust',
    author: 'Dmitri Volkov',
    language: 'Rust',
    code: `use std::fmt;

#[derive(Debug)]
enum AppError {
    NotFound(String),
    ParseError(String),
}

impl fmt::Display for AppError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            AppError::NotFound(msg) => write!(f, "Not found: {}", msg),
            AppError::ParseError(msg) => write!(f, "Parse error: {}", msg),
        }
    }
}

type Result<T> = std::result::Result<T, AppError>;`,
    votes: 9,
    status: 'removed',
    flagReason: 'Duplicate of snip-003 pattern',
    createdAt: '2026-04-25T08:10:00.000Z',
  },
];