import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const ALLOWED_SUBJECTS = new Set([
  "Correction or Fact Update",
  "Store Review Suggestion",
  "Partnership or Press",
  "Copyright or Takedown Request",
  "General Feedback",
]);

// Simple in-memory per-IP rate limit (max 5 submissions per 15 minutes).
const rateBucket = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = (rateBucket.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  if (prev.length >= MAX_REQUESTS) {
    rateBucket.set(ip, prev);
    return true;
  }
  prev.push(now);
  rateBucket.set(ip, prev);
  return false;
}

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return NextResponse.json({ messages });
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages sent recently. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const website = typeof body.website === "string" ? body.website.trim() : "";

    // Honeypot check: silently accept bots without storing anything.
    if (website) {
      return NextResponse.json({ success: true });
    }

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter your name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!ALLOWED_SUBJECTS.has(subject)) {
      return NextResponse.json(
        { error: "Please select a valid inquiry topic." },
        { status: 400 }
      );
    }

    if (message.length < 15 || message.length > 3000) {
      return NextResponse.json(
        { error: "Message must be between 15 and 3000 characters." },
        { status: 400 }
      );
    }

    await prisma.contactMessage.create({
      data: {
        name,
        email,
        subject,
        message,
        ipAddress: ip === "unknown" ? null : ip,
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Could not submit your message. Please email help@zunoclothing.com directly." },
      { status: 500 }
    );
  }
}
