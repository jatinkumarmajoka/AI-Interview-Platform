import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";
import { createFallbackSession } from "@/lib/demo-data";
import type { InterviewInput, InterviewSession } from "@/lib/types";

const questionSchema = z.object({
  category: z.string(),
  priority: z.enum(["High", "Medium", "Fundamental"]),
  question: z.string(),
  whyAsked: z.string(),
  idealAnswer: z.array(z.string()).min(3),
  commonMistake: z.string().optional()
});

const sessionSchema = z.object({
  readinessScore: z.number().min(0).max(100),
  likelyRounds: z.array(z.string()).min(3),
  weakAreas: z.array(z.string()).min(3),
  roadmap: z.array(z.string()).min(4),
  questions: z.array(questionSchema).min(8),
  coding: z.array(
    z.object({
      title: z.string(),
      difficulty: z.enum(["Easy", "Medium", "Hard"]),
      problemStatement: z.string(),
      examples: z.array(z.string()).min(1),
      constraints: z.array(z.string()).min(2),
      bruteForce: z.string(),
      optimized: z.string(),
      timeComplexity: z.string(),
      spaceComplexity: z.string(),
      edgeCases: z.array(z.string()).min(2),
      solutions: z.record(z.string(), z.string())
    })
  ).min(1),
  resources: z.array(
    z.object({
      title: z.string(),
      type: z.enum(["GitHub", "Docs", "Blog", "Video", "Guide"]),
      url: z.string(),
      reason: z.string()
    })
  ).min(3)
});

export async function generateInterviewSession(input: InterviewInput): Promise<InterviewSession> {
  if (!process.env.GEMINI_API_KEY) {
    return createFallbackSession(input);
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL ?? "gemini-1.5-flash" });

  const prompt = buildPrompt(input);
  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const json = extractJson(text);
  const parsed = sessionSchema.parse(JSON.parse(json));

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    input,
    readinessScore: parsed.readinessScore,
    likelyRounds: parsed.likelyRounds,
    weakAreas: parsed.weakAreas,
    roadmap: parsed.roadmap,
    questions: parsed.questions.map((question) => ({ ...question, id: crypto.randomUUID() })),
    coding: parsed.coding.map((challenge) => ({ ...challenge, id: crypto.randomUUID() })),
    resources: parsed.resources
  };
}

function buildPrompt(input: InterviewInput) {
  return `
You are Aether Intelligence, a senior interview-preparation engine.
Generate a production-quality, company-specific interview prep pack.

Return ONLY valid JSON. No markdown fences. No commentary.

Schema:
{
  "readinessScore": number,
  "likelyRounds": string[],
  "weakAreas": string[],
  "roadmap": string[],
  "questions": [{
    "category": string,
    "priority": "High" | "Medium" | "Fundamental",
    "question": string,
    "whyAsked": string,
    "idealAnswer": string[],
    "commonMistake"?: string
  }],
  "coding": [{
    "title": string,
    "difficulty": "Easy" | "Medium" | "Hard",
    "problemStatement": string,
    "examples": string[],
    "constraints": string[],
    "bruteForce": string,
    "optimized": string,
    "timeComplexity": string,
    "spaceComplexity": string,
    "edgeCases": string[],
    "solutions": { "JavaScript": string, "Python": string }
  }],
  "resources": [{
    "title": string,
    "type": "GitHub" | "Docs" | "Blog" | "Video" | "Guide",
    "url": string,
    "reason": string
  }]
}

Quality bar:
- 12 to 16 questions covering HR, behavioral, resume/project, technical theory, role-specific, company-specific, DSA, and system design when relevant.
- Coding questions must include examples, constraints, brute force, optimized solution, complexity, edge cases, and code.
- Avoid unsupported claims about private company interview data.
- Tailor the pack to the resume, JD, role level, and tech stack.

Input:
Company: ${input.company}
Job title: ${input.jobTitle}
Level: ${input.level}
Interview type: ${input.interviewType}
Target date: ${input.targetDate}
Tech stack: ${input.techStack}
JD: ${input.jobDescription}
Resume: ${input.resumeText}
`;
}

function extractJson(text: string) {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenced?.[1]) return fenced[1].trim();
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start >= 0 && end > start) return trimmed.slice(start, end + 1);
  return trimmed;
}
