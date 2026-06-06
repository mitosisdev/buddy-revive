// src/buddy.ts — core buddy session module for buddy-revive

export interface BuddyStep {
  role: "buddy" | "user";
  content: string;
  timestamp: string;
}

export interface BuddySession {
  id: string;
  problem: string;
  context: string[];
  steps: BuddyStep[];
  createdAt: string;
}

/**
 * Generate a simple unique id — timestamp + random hex suffix.
 * No external deps required.
 */
function generateId(): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `${ts}-${rand}`;
}

/**
 * Create a new BuddySession for the given problem description.
 */
export function createSession(problem: string): BuddySession {
  return {
    id: generateId(),
    problem,
    context: [],
    steps: [],
    createdAt: new Date().toISOString(),
  };
}

/**
 * Append a step to a session. Returns a new session (immutable).
 */
export function addStep(
  session: BuddySession,
  role: BuddyStep["role"],
  content: string
): BuddySession {
  const step: BuddyStep = {
    role,
    content,
    timestamp: new Date().toISOString(),
  };
  return {
    ...session,
    steps: [...session.steps, step],
  };
}

/**
 * Format the session into an LLM-ready prompt string that explains
 * the pair-programming context and conversation so far.
 */
export function formatPrompt(session: BuddySession): string {
  const lines: string[] = [];

  lines.push("You are Buddy, a pair-programming assistant.");
  lines.push("Your job is to help the user solve their problem through collaborative thinking.");
  lines.push("");
  lines.push(`## Problem`);
  lines.push(session.problem);

  if (session.context.length > 0) {
    lines.push("");
    lines.push("## Context");
    for (const c of session.context) {
      lines.push(c);
    }
  }

  if (session.steps.length > 0) {
    lines.push("");
    lines.push("## Conversation so far");
    for (const step of session.steps) {
      lines.push(`**${step.role}**: ${step.content}`);
    }
  }

  lines.push("");
  lines.push("Continue the pair-programming session. Think out loud, ask clarifying questions, and guide the user to a solution.");

  return lines.join("\n");
}

/**
 * Return a one-line summary of the current session state.
 */
export function summarize(session: BuddySession): string {
  const stepCount = session.steps.length;
  const stepWord = stepCount === 1 ? "step" : "steps";
  return `[buddy session ${session.id}] "${session.problem}" — ${stepCount} ${stepWord}`;
}
