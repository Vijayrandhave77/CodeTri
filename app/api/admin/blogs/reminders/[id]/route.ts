import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/utils/lib/dbConnect";
import BlogReminder from "@/models/BlogReminder";

// GET /api/admin/blogs/reminders/[id]
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;

    const reminder = await BlogReminder.findById(id);
    if (!reminder) {
      return NextResponse.json(
        { success: false, message: "Reminder not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: reminder });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to fetch reminder" },
      { status: 500 }
    );
  }
}

// PUT /api/admin/blogs/reminders/[id]
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;

    const reminder = await BlogReminder.findById(id);
    if (!reminder) {
      return NextResponse.json(
        { success: false, message: "Reminder not found" },
        { status: 404 }
      );
    }

    const body = await req.json();
    const {
      title,
      startDate,
      endDate,
      reminderTime,
      frequency,
      selectedDays,
      recipients,
      subject,
      notes,
      isActive,
    } = body;

    if (title !== undefined) reminder.title = title.trim();
    if (startDate !== undefined) reminder.startDate = new Date(startDate);
    if (endDate !== undefined) reminder.endDate = new Date(endDate);
    if (reminderTime !== undefined) reminder.reminderTime = reminderTime;
    if (frequency !== undefined) reminder.frequency = frequency;
    if (selectedDays !== undefined) reminder.selectedDays = selectedDays;
    if (subject !== undefined) reminder.subject = subject.trim();
    if (notes !== undefined) reminder.notes = notes.trim();
    if (typeof isActive === "boolean") reminder.isActive = isActive;

    if (recipients !== undefined) {
      if (Array.isArray(recipients)) {
        reminder.recipients = recipients.map((r: any) => String(r).trim()).filter(Boolean);
      } else if (typeof recipients === "string") {
        reminder.recipients = recipients
          .split(",")
          .map((r: string) => r.trim())
          .filter(Boolean);
      }
    }

    // Validate dates if both are set
    if (reminder.endDate < reminder.startDate) {
      return NextResponse.json(
        { success: false, message: "End date must be greater than or equal to start date" },
        { status: 400 }
      );
    }

    await reminder.save();

    return NextResponse.json({
      success: true,
      message: "Reminder updated successfully",
      data: reminder,
    });
  } catch (error: any) {
    console.error("Error updating blog reminder:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to update reminder" },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/blogs/reminders/[id]
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;

    const reminder = await BlogReminder.findByIdAndDelete(id);
    if (!reminder) {
      return NextResponse.json(
        { success: false, message: "Reminder not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Reminder deleted successfully",
    });
  } catch (error: any) {
    console.error("Error deleting blog reminder:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to delete reminder" },
      { status: 500 }
    );
  }
}
