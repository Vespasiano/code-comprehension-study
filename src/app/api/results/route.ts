import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { participantProfile, results, timestamp } = body;

    if (!results || !Array.isArray(results)) {
      return NextResponse.json(
        { error: "Missing or invalid results." },
        { status: 400 }
      );
    }

    const experience = participantProfile?.experience ?? null;
    const comments = participantProfile?.comments ?? null;
    const trials = typeof results === 'string' ? results : JSON.stringify(results);
    const submittedAt = timestamp ? new Date(timestamp).toISOString() : new Date().toISOString();

    await pool.query(
      `INSERT INTO results (experience, comments, trials, submitted_at)
       VALUES ($1, $2, $3, $4)`,
      [experience, comments, trials, submittedAt]
    );

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("Database submission error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}