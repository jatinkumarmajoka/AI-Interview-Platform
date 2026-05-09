import { NextResponse } from "next/server";
import { z } from "zod";
import { generateInterviewSession } from "@/lib/gemini";

const inputSchema = z.object({
  company: z.string().min(1).max(80),
  jobTitle: z.string().min(1).max(120),
  level: z.string().min(1).max(40),
  jobDescription: z.string().min(20).max(12000),
  resumeText: z.string().min(20).max(12000),
  targetDate: z.string().min(1).max(40),
  techStack: z.string().min(1).max(300),
  interviewType: z.enum(["Frontend", "Backend", "Full Stack", "Mobile", "DevOps"])
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = inputSchema.parse(body);
    const session = await generateInterviewSession(input);

    return NextResponse.json(session);
  } catch (error) {
    console.error(error);
    return new NextResponse("Unable to generate interview pack. Check inputs and Gemini configuration.", { status: 400 });
  }
}
