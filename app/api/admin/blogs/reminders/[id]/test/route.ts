import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/utils/lib/dbConnect";
import BlogReminder from "@/models/BlogReminder";
import { sendSingleReminder } from "@/utils/lib/blogReminderService";

// POST /api/admin/blogs/reminders/[id]/test
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;

    const reminder = await BlogReminder.findById(id);
    if (!reminder) {
      return NextResponse.json(
        { success: false, message: "Reminder schedule not found" },
        { status: 404 }
      );
    }

    const result = await sendSingleReminder(reminder, true);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: result.error || "Failed to dispatch test reminder email",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Test reminder email sent successfully to ${reminder.recipients?.join(", ") || process.env.USER_MAIL}!`,
      messageId: result.messageId,
    });
  } catch (error: any) {
    console.error("Error triggering test blog reminder:", error);
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Internal server error triggering test email",
      },
      { status: 500 }
    );
  }
}
