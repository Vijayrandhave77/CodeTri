import { NextRequest, NextResponse } from "next/server";
import { processAllDueReminders } from "@/utils/lib/blogReminderService";

// Helper to verify authorization
function isAuthorized(req: NextRequest): boolean {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    // If no CRON_SECRET is configured in env, allow execution (useful for local dev or simple setups)
    return true;
  }

  const authHeader = req.headers.get("authorization");
  if (authHeader === `Bearer ${cronSecret}`) return true;

  const keyParam = req.nextUrl.searchParams.get("key");
  if (keyParam === cronSecret) return true;

  return false;
}

// GET /api/cron/blog-reminder (Standard Vercel Cron invocation)
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { success: false, message: "Unauthorized cron invocation" },
      { status: 401 }
    );
  }

  try {
    const ignoreTime =
      req.nextUrl.searchParams.get("ignoreTime") === "true" ||
      req.nextUrl.searchParams.get("force") === "true";

    const summary = await processAllDueReminders({ ignoreTime });
    return NextResponse.json({
      success: true,
      message: `Processed ${summary.dueCount} due reminders. Sent: ${summary.sentCount}.`,
      summary,
    });
  } catch (error: any) {
    console.error("Cron processing error:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to process reminders" },
      { status: 500 }
    );
  }
}

// POST /api/cron/blog-reminder
export async function POST(req: NextRequest) {
  return GET(req);
}
