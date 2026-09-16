import dbConnect from "@/utils/lib/dbConnect";
import Task from "@/models/Task";
import Activity from "@/models/Activity";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await req.json();
    
    const task = await Task.findByIdAndUpdate(id, body, { new: true });
    if (!task) return NextResponse.json({ success: false, error: "Task not found" }, { status: 404 });

    if (body.status === 'completed') {
      await Activity.create({
        lead: task.lead,
        type: 'task_completed',
        description: `Completed task: ${task.title}`
      });
    }

    return NextResponse.json({ success: true, data: task }, { status: 200 });
  } catch (error: any) {
    console.error("UPDATE TASK ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to update task" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await params;
    
    await Task.findByIdAndDelete(id);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("DELETE TASK ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to delete task" }, { status: 500 });
  }
}
