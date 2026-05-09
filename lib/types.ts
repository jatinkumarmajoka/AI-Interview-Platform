export type InterviewType = "Frontend" | "Backend" | "Full Stack" | "Mobile" | "DevOps";

export type InterviewInput = {
  company: string;
  jobTitle: string;
  level: string;
  jobDescription: string;
  resumeText: string;
  targetDate: string;
  techStack: string;
  interviewType: InterviewType;
};

export type PrepQuestion = {
  id: string;
  category: string;
  priority: "High" | "Medium" | "Fundamental";
  question: string;
  whyAsked: string;
  idealAnswer: string[];
  commonMistake?: string;
};

export type CodingChallenge = {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  problemStatement: string;
  examples: string[];
  constraints: string[];
  bruteForce: string;
  optimized: string;
  timeComplexity: string;
  spaceComplexity: string;
  edgeCases: string[];
  solutions: Record<string, string>;
};

export type ResourceRecommendation = {
  title: string;
  type: "GitHub" | "Docs" | "Blog" | "Video" | "Guide";
  url: string;
  reason: string;
};

export type InterviewSession = {
  id: string;
  createdAt: string;
  input: InterviewInput;
  readinessScore: number;
  likelyRounds: string[];
  weakAreas: string[];
  questions: PrepQuestion[];
  coding: CodingChallenge[];
  resources: ResourceRecommendation[];
  roadmap: string[];
};
