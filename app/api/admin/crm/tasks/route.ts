import dbConnect from "@/utils/lib/dbConnect";
import Task from "@/models/Task";
import Activity from "@/models/Activity";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    
    const task = await Task.create(body);

    // Create activity
    await Activity.create({
      lead: task.lead,
      type: 'task_added',
      description: `Added task: ${task.title}`
    });

    return NextResponse.json({ success: true, data: task }, { status: 201 });
  } catch (error: any) {
    console.error("CREATE TASK ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to create task" }, { status: 500 });
  }
}
