"use client";

import { createFallbackSession, quotaLimit } from "@/lib/demo-data";
import type { InterviewInput, InterviewSession } from "@/lib/types";

const sessionsKey = "aether.sessions";
const usageKey = "aether.usage";

export function getUsage(): number {
  if (typeof window === "undefined") return 0;
  return Number(window.localStorage.getItem(usageKey) ?? "0");
}

export function incrementUsage() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(usageKey, String(getUsage() + 1));
}

export function canGenerate() {
  return getUsage() < quotaLimit;
}

export function getSessions(): InterviewSession[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(sessionsKey);
  if (!raw) {
    const seeded = createFallbackSession();
    saveSession(seeded, false);
    return [seeded];
  }

  try {
    return JSON.parse(raw) as InterviewSession[];
  } catch {
    return [];
  }
}

export function getSession(id: string): InterviewSession | undefined {
  return getSessions().find((session) => session.id === id);
}

export function saveSession(session: InterviewSession, countUsage = true) {
  const sessions = getSessions().filter((item) => item.id !== session.id);
  window.localStorage.setItem(sessionsKey, JSON.stringify([session, ...sessions].slice(0, 20)));
  if (countUsage) incrementUsage();
}

export async function generateSession(input: InterviewInput): Promise<InterviewSession> {
  const response = await fetch("/api/interview/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}
