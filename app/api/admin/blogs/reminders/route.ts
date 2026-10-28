import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/utils/lib/dbConnect";
import BlogReminder from "@/models/BlogReminder";

// GET /api/admin/blogs/reminders - List all blog reminders
export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "all"; // all, active, inactive, expired

    const query: any = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { subject: { $regex: search, $options: "i" } },
        { notes: { $regex: search, $options: "i" } },
        { recipients: { $regex: search, $options: "i" } },
      ];
    }

    const now = new Date();

    if (status === "active") {
      query.isActive = true;
      query.endDate = { $gte: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0) };
    } else if (status === "inactive") {
      query.isActive = false;
    } else if (status === "expired") {
      query.endDate = { $lt: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0) };
    }

    const reminders = await BlogReminder.find(query).sort({ createdAt: -1 });

    // Compute metrics
    const totalCount = await BlogReminder.countDocuments({});
    const activeCount = await BlogReminder.countDocuments({
      isActive: true,
      endDate: { $gte: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0) },
    });
    const inactiveCount = await BlogReminder.countDocuments({ isActive: false });

    return NextResponse.json({
      success: true,
      data: reminders,
      metrics: {
        total: totalCount,
        active: activeCount,
        inactive: inactiveCount,
      },
    });
  } catch (error: any) {
    console.error("Error fetching blog reminders:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to fetch reminders" },
      { status: 500 }
    );
  }
}

// POST /api/admin/blogs/reminders - Create a new blog reminder
export async function POST(req: NextRequest) {
  try {
    await dbConnect();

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

    // Validation
    if (!title || !title.trim()) {
      return NextResponse.json(
        { success: false, message: "Reminder title is required" },
        { status: 400 }
      );
    }

    if (!startDate || !endDate) {
      return NextResponse.json(
        { success: false, message: "Start date and End date are required" },
        { status: 400 }
      );
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return NextResponse.json(
        { success: false, message: "Invalid start or end date format" },
        { status: 400 }
      );
    }

    if (end < start) {
      return NextResponse.json(
        { success: false, message: "End date must be greater than or equal to start date" },
        { status: 400 }
      );
    }

    // Parse recipients
    let recipientArray: string[] = [];
    if (Array.isArray(recipients)) {
      recipientArray = recipients.map((r) => String(r).trim()).filter(Boolean);
    } else if (typeof recipients === "string") {
      recipientArray = recipients
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean);
    }

    // Default to admin email if no recipients provided
    if (recipientArray.length === 0 && process.env.USER_MAIL) {
      recipientArray = [process.env.USER_MAIL];
    }

    const newReminder = await BlogReminder.create({
      title: title.trim(),
      startDate: start,
      endDate: end,
      reminderTime: reminderTime || "09:00",
      frequency: frequency || "daily",
      selectedDays: Array.isArray(selectedDays) ? selectedDays : [1],
      recipients: recipientArray,
      subject: subject?.trim() || "Reminder: Time to publish a new blog post! ✍️",
      notes: notes?.trim() || "",
      isActive: typeof isActive === "boolean" ? isActive : true,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Blog reminder schedule created successfully",
        data: newReminder,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error creating blog reminder:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to create reminder" },
      { status: 500 }
    );
  }
}
