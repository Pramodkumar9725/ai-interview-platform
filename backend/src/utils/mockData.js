/**
 * High fidelity mock data generator for offline simulation and fallback
 */

const ROLE_QUESTION_BANKS = {
  'Frontend Developer': [
    {
      questionText: 'Can you explain the difference between the Virtual DOM and Shadow DOM in modern web development, and how React optimizes rendering via reconciliation?',
      category: 'Technical',
      topic: 'Virtual DOM & React Internals',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'Virtual DOM is an in-memory JS representation of the real DOM tree',
        'Shadow DOM is a browser-native standard for encapsulation in Web Components',
        'Diffing algorithm and Fiber architecture optimize updates (O(n) heuristic)',
        'Keys in lists help React identify which items changed, were added, or were removed'
      ],
    },
    {
      questionText: 'Describe how you optimize Core Web Vitals (LCP, FID/INP, CLS) in a React single-page application handling large asset bundles.',
      category: 'Technical',
      topic: 'Web Performance & Core Web Vitals',
      difficulty: 'Hard',
      expectedKeyPoints: [
        'Code splitting via React.lazy and dynamic imports to reduce initial bundle size',
        'Image optimization: next-gen formats (WebP/AVIF), responsive srcset, lazy loading',
        'Minimizing layout shifts by reserving aspect-ratio boxes for media & ads',
        'Tree-shaking and analyzing bundle with webpack-bundle-analyzer or Vite rollup visualizer'
      ],
    },
    {
      questionText: 'Tell me about a time when you disagreed with a UX designer or product manager regarding the feasibility or performance impact of a UI feature. How did you resolve it?',
      category: 'HR/Behavioral',
      topic: 'Cross-functional Collaboration',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'STAR method structured explanation (Situation, Task, Action, Result)',
        'Demonstrated empathy for user experience while articulating technical constraints',
        'Offered compromise alternatives or prototype to measure actual metrics',
        'Positive outcome focused on customer benefit and engineering health'
      ],
    },
    {
      questionText: 'How does JavaScript handle asynchronous execution under the hood? Explain the Event Loop, Call Stack, Microtask Queue (Promises), and Macrotask Queue (setTimeout).',
      category: 'Technical',
      topic: 'JavaScript Event Loop & Concurrency',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'Single-threaded JavaScript execution on main call stack',
        'Web APIs offload I/O, timers, and network requests',
        'Microtask queue has priority over macrotask queue (Promise.then vs setTimeout)',
        'Render steps execute after microtasks are cleared before the next task'
      ],
    },
    {
      questionText: 'Explain how you would architect a scalable state management strategy in a large-scale React application. When would you use Context API vs Redux Toolkit vs Zustand or Server State (TanStack Query)?',
      category: 'System Design',
      topic: 'Frontend Architecture & State Management',
      difficulty: 'Hard',
      expectedKeyPoints: [
        'Distinction between server state (caching, invalidation) and client/UI state',
        'Context API for low-frequency global values (theme, auth user) to avoid unnecessary re-renders',
        'Zustand or Redux Toolkit for complex, high-frequency client-side workflow state',
        'TanStack Query/RTK Query for declarative server cache and optimistic updates'
      ],
    }
  ],

  'Full Stack Developer': [
    {
      questionText: 'How do you design a secure authentication and authorization architecture using JWTs with access and refresh tokens, and protect against XSS and CSRF attacks?',
      category: 'System Design',
      topic: 'Authentication & Security',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'Short-lived access tokens (e.g. 15 mins) and long-lived refresh tokens (e.g. 7-30 days)',
        'Storing refresh token in httpOnly, SameSite=Strict, Secure cookies to mitigate XSS',
        'Access token kept in memory or authorization headers',
        'Token rotation and revocation mechanisms upon suspicious logout or reuse'
      ],
    },
    {
      questionText: 'Describe how you would architect a real-time notification system handling 50,000 concurrent active users. Compare WebSockets, Server-Sent Events (SSE), and Short/Long Polling.',
      category: 'System Design',
      topic: 'Real-time Systems Architecture',
      difficulty: 'Hard',
      expectedKeyPoints: [
        'WebSockets for bidirectional low-latency communication vs SSE for server-to-client unidirectional data',
        'Pub/Sub message broker (Redis Pub/Sub or Apache Kafka) for scaling across multiple Node.js instances',
        'Connection state management, heartbeat ping-pong, and graceful reconnection',
        'Load balancer configuration supporting sticky sessions or socket adapter scaling'
      ],
    },
    {
      questionText: 'Walk me through how database indexing works in MongoDB / PostgreSQL. When should you create a compound index, and what are the trade-offs on write operations?',
      category: 'Technical',
      topic: 'Database Optimization & Indexing',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'B-tree indexing structure enabling O(log N) lookup time',
        'Compound index field order matters (Equality, Sort, Range - ESR rule)',
        'Trade-off: faster queries vs slower INSERT/UPDATE operations and higher memory footprint',
        'Using explain() / query plan analysis to prevent full collection scans'
      ],
    },
    {
      questionText: 'Tell me about a high-pressure production outage or severe bug you encountered. How did you diagnose, mitigate, and conduct post-mortem analysis?',
      category: 'HR/Behavioral',
      topic: 'Incident Management & Resilience',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'Structured STAR framework narrative',
        'Calm triage: logs (Datadog/CloudWatch), rollback strategy, or quick hotfix deployment',
        'Communication with stakeholders and affected users during downtime',
        'Blameless post-mortem and automated prevention measures (tests, alerts, circuit breakers)'
      ],
    },
    {
      questionText: 'Explain how Node.js achieves high concurrency despite having a single main execution thread. What is libuv, and how does the thread pool handle CPU-intensive vs I/O tasks?',
      category: 'Technical',
      topic: 'Node.js Internals & Libuv',
      difficulty: 'Hard',
      expectedKeyPoints: [
        'Non-blocking event-driven architecture powered by V8 engine and libuv',
        'Libuv thread pool (default 4 threads) for heavy operations like crypto, fs, and DNS lookup',
        'Non-blocking OS async syscalls (epoll/kqueue) for network I/O',
        'Worker threads or cluster module for CPU-intensive parallel processing'
      ],
    }
  ],

  'Backend Developer': [
    {
      questionText: 'How would you implement rate limiting in a public REST API in Node.js? Compare the Token Bucket and Leaky Bucket algorithms, and explain how to use Redis for distributed instances.',
      category: 'System Design',
      topic: 'API Rate Limiting & Distributed Systems',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'Token Bucket allows bursts, Leaky Bucket enforces smooth egress rate',
        'Sliding window log vs sliding window counter in Redis',
        'Atomic Redis Lua scripts to avoid race conditions across concurrent requests',
        'HTTP 429 Too Many Requests status code with Retry-After headers'
      ],
    },
    {
      questionText: 'Explain the CAP Theorem and ACID vs BASE properties in distributed database architecture. When would you choose MongoDB over PostgreSQL?',
      category: 'System Design',
      topic: 'Distributed Databases & Storage Engine',
      difficulty: 'Hard',
      expectedKeyPoints: [
        'Consistency, Availability, Partition Tolerance trade-offs',
        'ACID transactions (Atomicity, Consistency, Isolation, Durability) for relational integrity',
        'BASE (Basically Available, Soft state, Eventual consistency) for scalable NoSQL systems',
        'Document schema flexibility vs strict relational constraints and join performance'
      ],
    },
    {
      questionText: 'How do you handle asynchronous background processing and job queues in Express/Node.js using Redis (e.g. BullMQ)? How do you manage retries, dead letter queues, and idempotency?',
      category: 'Technical',
      topic: 'Message Queues & Background Processing',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'Decoupling API request lifecycle from long-running work (emails, reports, video processing)',
        'Exponential backoff retry policy and Dead Letter Queue (DLQ) for failed jobs',
        'Idempotency keys to guarantee at-least-once or exactly-once semantic safety',
        'Monitoring queue backlog and worker concurrency scaling'
      ],
    },
    {
      questionText: 'Describe your approach to API versioning, deprecation policies, and backward compatibility in microservices architectures.',
      category: 'Technical',
      topic: 'API Design & Microservices',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'URI versioning (/api/v1/...) vs Header-based versioning',
        'Contract-first OpenAPI/Swagger specifications',
        'Deprecation warnings via HTTP Sunset header and clear migration periods',
        'Backward-compatible additive schema changes to avoid breaking mobile/web clients'
      ],
    },
    {
      questionText: 'Can you describe a situation where you had to push back on unrealistic deadlines set by leadership? How did you communicate technical debt and risks?',
      category: 'HR/Behavioral',
      topic: 'Communication & Stakeholder Management',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'Data-driven communication showing scope, velocity, and technical risk',
        'Negotiated MVP vs phase 2 features without sacrificing system reliability',
        'Constructive transparency on trade-offs between speed and maintainability',
        'Delivered on-time baseline with zero critical security/stability flaws'
      ],
    }
  ],

  'Data Analyst': [
    {
      questionText: 'Explain the difference between WHERE and HAVING clauses in SQL, and walk through how Window Functions (like ROW_NUMBER, RANK, DENSE_RANK, and LAG/LEAD) work with practical examples.',
      category: 'Technical',
      topic: 'Advanced SQL & Window Functions',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'WHERE filters individual rows before aggregation; HAVING filters grouped results after GROUP BY',
        'Window functions calculate across rows without collapsing the result set',
        'Difference between RANK (skips ranks on ties) and DENSE_RANK (no skipped ranks)',
        'LAG/LEAD for calculating period-over-period growth or comparative metrics'
      ],
    },
    {
      questionText: 'How do you identify, handle, and impute missing data or outliers in a large dataset before presenting insights to business stakeholders?',
      category: 'Technical',
      topic: 'Data Cleaning & Statistical Methods',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'Distinguishing MCAR, MAR, and MNAR (Missing Completely at Random, etc.)',
        'Imputation strategies: mean/median for normal/skewed distributions, forward-fill for time-series',
        'Outlier detection: Z-scores, IQR (Interquartile Range), and box plots',
        'Documenting data quality caveats in stakeholder presentation'
      ],
    },
    {
      questionText: 'Describe a project where your data analysis directly drove a critical product or business decision. How did you communicate technical statistical findings to non-technical executives?',
      category: 'HR/Behavioral',
      topic: 'Business Impact & Data Storytelling',
      difficulty: 'Medium',
      expectedKeyPoints: [
        'STAR format focusing on the business problem and measurable ROI',
        'Data storytelling: charts, executive summaries, actionable next steps instead of raw tables',
        'Addressed executive questions and sensitivity analysis',
        'Demonstrated measurable revenue gain, churn reduction, or cost savings'
      ],
    }
  ]
};

const getMockQuestions = (role, experienceLevel, interviewType, count = 5) => {
  const normalizedRole = Object.keys(ROLE_QUESTION_BANKS).find(r => 
    role.toLowerCase().includes(r.toLowerCase()) || r.toLowerCase().includes(role.toLowerCase())
  ) || 'Full Stack Developer';

  const baseQuestions = ROLE_QUESTION_BANKS[normalizedRole] || ROLE_QUESTION_BANKS['Full Stack Developer'];
  
  let filtered = baseQuestions;
  if (interviewType === 'Technical') {
    filtered = baseQuestions.filter(q => q.category === 'Technical' || q.category === 'System Design');
  } else if (interviewType === 'HR/Behavioral') {
    filtered = baseQuestions.filter(q => q.category === 'HR/Behavioral' || q.category === 'Situational');
  }

  // If filtered is empty or smaller, fallback to base
  if (filtered.length === 0) filtered = baseQuestions;

  // Clone and ensure count
  const results = [];
  for (let i = 0; i < count; i++) {
    const item = filtered[i % filtered.length];
    results.push({
      ...item,
      difficulty: experienceLevel === 'Fresher' ? 'Easy' : (experienceLevel === '5+ years' ? 'Hard' : 'Medium'),
    });
  }
  return results;
};

const getMockAnswerEvaluation = (question, userAnswer) => {
  const answerLength = userAnswer ? userAnswer.trim().length : 0;
  
  if (answerLength < 10) {
    return {
      score: 2.0,
      summary: 'The answer was brief and lacked necessary technical depth and key conceptual components.',
      scoreBreakdown: {
        technicalAccuracy: 2,
        clarity: 3,
        depth: 1,
        structure: 2,
      },
      strengths: ['Attempted to address the question prompt.'],
      weaknesses: [
        'Did not elaborate on key architectural principles or industry trade-offs.',
        'Lacked concrete examples or practical implementation details.'
      ],
      idealAnswer: `An ideal response for "${question.questionText}" should thoroughly cover: ` + 
        (question.expectedKeyPoints?.join('; ') || 'core principles, architectural trade-offs, and practical examples.'),
      actionableTips: [
        'Use the STAR method for behavioral questions or the PREP method (Point, Reason, Example, Point) for technical concepts.',
        'Always mention real-world trade-offs (e.g. latency vs consistency, memory vs CPU).'
      ]
    };
  }

  const calculatedScore = Math.min(9.4, Math.max(5.5, 6.0 + Math.min(answerLength / 120, 2.5) + (Math.random() * 0.8)));
  const roundedScore = Math.round(calculatedScore * 10) / 10;

  return {
    score: roundedScore,
    summary: `Strong grasp of foundational principles with good conceptual articulation. Well-structured response for a ${question.difficulty} difficulty question.`,
    scoreBreakdown: {
      technicalAccuracy: Math.min(10, Math.round((roundedScore + 0.3) * 10) / 10),
      clarity: Math.min(10, Math.round(roundedScore * 10) / 10),
      depth: Math.min(10, Math.round((roundedScore - 0.4) * 10) / 10),
      structure: Math.min(10, Math.round((roundedScore + 0.1) * 10) / 10),
    },
    strengths: [
      'Accurately addressed the core mechanics asked in the question.',
      'Clear, logical flow of thought with good technical vocabulary.',
      'Demonstrated practical awareness of system constraints and best practices.'
    ],
    weaknesses: [
      'Could provide deeper insight into edge cases and failure mode handling.',
      'Could explicitly mention monitoring, observability, or metric-driven verification.'
    ],
    idealAnswer: `Top-tier candidate response: ${question.questionText}\n\nKey pillars to cover:\n1. Direct Definition & Core Principle: Clearly state the underlying mechanism.\n2. Architecture & Execution: ${question.expectedKeyPoints?.[0] || 'Explain the step-by-step lifecycle.'}\n3. Trade-offs & Edge Cases: ${question.expectedKeyPoints?.[1] || 'Address performance, memory, and scalability implications.'}\n4. Practical Example: Cite a scenario where you applied this in production.`,
    actionableTips: [
      'Structure technical answers with: High-level overview -> Deep dive -> Trade-offs & Production example.',
      'Quantify your impact or benchmarks (e.g., "reduced latency by 35%", "scaled to 10k RPS").'
    ]
  };
};

const getMockSessionSummary = (role, experienceLevel, averageScore) => {
  const score = averageScore || 7.8;
  let verdict = 'Hire';
  if (score >= 8.5) verdict = 'Strong Hire';
  else if (score >= 7.0) verdict = 'Hire';
  else if (score >= 6.0) verdict = 'Leaning Hire';
  else verdict = 'Needs Improvement';

  return {
    overallScore: Math.round(score * 10) / 10,
    verdict,
    executiveSummary: `The candidate demonstrated strong foundational knowledge for the ${role} (${experienceLevel}) position. Communication was structured and answers showed good technical competency, with minor opportunities to deepen discussions around edge-case mitigation and distributed resilience.`,
    strengths: [
      'Solid command over core role-specific design patterns and fundamental concepts.',
      'Clear, professional communication style and logical problem breakdown.',
      'Good awareness of modern industry standards and performance practices.'
    ],
    areasForImprovement: [
      'Delve deeper into operational resilience, disaster recovery, and production edge cases.',
      'Strengthen quantitative justification when comparing architectural trade-offs.'
    ],
    keyRecommendations: [
      'Practice whiteboarding distributed system patterns (caching strategies, rate limiters, message queues).',
      'Refine the STAR behavioral answering framework with specific metrics and measurable business outcomes.',
      'Review latest performance profiling tools and observability frameworks.'
    ],
    categoryScores: {
      technical: Math.min(10, Math.round((score + 0.2) * 10) / 10),
      hr: Math.min(10, Math.round((score + 0.4) * 10) / 10),
      systemDesign: Math.min(10, Math.round((score - 0.3) * 10) / 10),
      problemSolving: Math.min(10, Math.round(score * 10) / 10),
    }
  };
};

module.exports = {
  getMockQuestions,
  getMockAnswerEvaluation,
  getMockSessionSummary,
};
