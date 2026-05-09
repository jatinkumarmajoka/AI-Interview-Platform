import type { InterviewInput, InterviewSession } from "@/lib/types";

export const quotaLimit = 4;

export const sampleInput: InterviewInput = {
  company: "Google",
  jobTitle: "Backend Engineer",
  level: "SDE 1",
  jobDescription:
    "Build scalable backend systems, APIs, data pipelines, and reliable distributed services. Strong DSA, databases, and system design fundamentals required.",
  resumeText:
    "Full-stack developer with React, Next.js, Node.js, PostgreSQL, Prisma, Redis basics, and projects involving auth, dashboards, and API integrations.",
  targetDate: "2026-06-10",
  techStack: "Next.js, Node.js, PostgreSQL, Redis, Docker",
  interviewType: "Backend"
};

export function createFallbackSession(input: InterviewInput = sampleInput): InterviewSession {
  const id = crypto.randomUUID();
  const role = `${input.company} ${input.level} ${input.jobTitle}`;

  return {
    id,
    createdAt: new Date().toISOString(),
    input,
    readinessScore: 74,
    likelyRounds: [
      "Recruiter screen focused on motivation, availability, and role fit",
      "DSA round with arrays, hashing, recursion, trees, or graphs",
      "Backend/API design round around reliability, data modeling, and scaling",
      "Resume/project deep dive with tradeoff and ownership questions",
      "Behavioral round using collaboration, ambiguity, and conflict scenarios"
    ],
    weakAreas: ["System design depth", "Distributed caching", "Database indexing", "Behavioral story structure"],
    roadmap: [
      `Day 1: Review ${input.company} engineering values and prepare a crisp self-introduction.`,
      "Day 2: Solve 8 hashing, two-pointer, and tree problems under time pressure.",
      "Day 3: Prepare 4 STAR stories from resume projects with metrics.",
      "Day 4: Practice API design, schema design, rate limiting, and cache invalidation.",
      "Day 5: Run a mock interview and tighten weak areas."
    ],
    questions: [
      {
        id: crypto.randomUUID(),
        category: "Distributed Systems",
        priority: "High",
        question: `Explain CAP theorem using a ${role} backend scenario.`,
        whyAsked: "Backend interviews test whether you can reason about failure modes, not just happy-path APIs.",
        idealAnswer: [
          "Define consistency, availability, and partition tolerance clearly.",
          "Explain that network partitions are unavoidable in distributed systems.",
          "Use a concrete product example such as payments, feeds, or search indexing.",
          "Discuss business impact when choosing consistency or availability."
        ],
        commonMistake: "Saying a system can fully guarantee all three during a partition."
      },
      {
        id: crypto.randomUUID(),
        category: "API Design",
        priority: "High",
        question: "Design a rate limiter for a public API used by millions of users.",
        whyAsked: "This tests reliability, abuse prevention, Redis usage, and operational thinking.",
        idealAnswer: [
          "Compare fixed window, sliding window, leaky bucket, and token bucket.",
          "Use Redis atomic operations for distributed enforcement.",
          "Define per-user, per-IP, and per-route limits.",
          "Return clear 429 responses and expose retry-after metadata."
        ],
        commonMistake: "Only storing counters in memory, which breaks across multiple app instances."
      },
      {
        id: crypto.randomUUID(),
        category: "Resume Deep Dive",
        priority: "Medium",
        question: "Pick your strongest project and explain one technical decision you would change now.",
        whyAsked: "Interviewers look for ownership, maturity, and the ability to learn from tradeoffs.",
        idealAnswer: [
          "State the project goal and users clearly.",
          "Explain the original decision and constraints.",
          "Describe the downside discovered later.",
          "Propose a better design and explain migration risk."
        ]
      },
      {
        id: crypto.randomUUID(),
        category: "Database",
        priority: "Fundamental",
        question: "How would you choose indexes for a high-traffic interview session table?",
        whyAsked: "Database fundamentals are expected for backend and full-stack roles.",
        idealAnswer: [
          "Start from query patterns, not random columns.",
          "Index foreign keys and common filters such as userId and createdAt.",
          "Use composite indexes when filters are commonly combined.",
          "Measure with query plans and avoid over-indexing high-write tables."
        ],
        commonMistake: "Adding indexes everywhere without considering write amplification."
      },
      {
        id: crypto.randomUUID(),
        category: "Behavioral",
        priority: "Medium",
        question: "Tell me about a time you handled ambiguous requirements.",
        whyAsked: "Company interviews often test execution in unclear product or engineering situations.",
        idealAnswer: [
          "Use STAR: situation, task, action, result.",
          "Show how you clarified priorities with stakeholders.",
          "Mention explicit tradeoffs and risks.",
          "Close with measurable impact or learning."
        ]
      },
      {
        id: crypto.randomUUID(),
        category: "Company Specific",
        priority: "High",
        question: `Why ${input.company}, and why this ${input.jobTitle} role now?`,
        whyAsked: "This separates generic candidates from prepared candidates.",
        idealAnswer: [
          "Connect company mission to your work and interests.",
          "Map your skills to the role requirements.",
          "Show evidence from projects, not vague enthusiasm.",
          "Ask a thoughtful follow-up about team priorities."
        ]
      }
    ],
    coding: [
      {
        id: crypto.randomUUID(),
        title: "Session Pairing",
        difficulty: "Medium",
        problemStatement:
          "Given an array of candidate skill scores and a target collaboration score, return two indices whose scores sum to the target.",
        examples: ["scores = [2, 7, 11, 15], target = 9 -> [0, 1]", "scores = [3, 2, 4], target = 6 -> [1, 2]"],
        constraints: ["2 <= scores.length <= 10^4", "-10^9 <= scores[i] <= 10^9", "Exactly one valid answer exists"],
        bruteForce: "Check every pair with nested loops. This is simple but O(n^2).",
        optimized: "Use a hash map from score to index. For each score, check whether target - score already exists.",
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        edgeCases: ["Duplicate values", "Negative numbers", "Target zero", "Large arrays"],
        solutions: {
          JavaScript:
            "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}",
          Python:
            "def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        need = target - n\n        if need in seen:\n            return [seen[need], i]\n        seen[n] = i\n    return []"
        }
      }
    ],
    resources: [
      {
        title: "System Design Primer",
        type: "GitHub",
        url: "https://github.com/donnemartin/system-design-primer",
        reason: "Best free system design foundation for backend interviews."
      },
      {
        title: "Tech Interview Handbook",
        type: "Guide",
        url: "https://www.techinterviewhandbook.org/",
        reason: "Strong DSA and behavioral preparation structure."
      },
      {
        title: "Google Engineering Practices",
        type: "Docs",
        url: "https://google.github.io/eng-practices/",
        reason: "Useful for understanding code quality expectations."
      }
    ]
  };
}
