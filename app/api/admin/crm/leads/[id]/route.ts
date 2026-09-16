import dbConnect from "@/utils/lib/dbConnect";
import Lead from "@/models/Lead";
import Business from "@/models/Business";
import Activity from "@/models/Activity";
import Task from "@/models/Task";
import Email from "@/models/Email";
import LeadAnalysis from "@/models/LeadAnalysis";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await params;

    // Ensure models are registered
    await Business.findOne();
    await Activity.findOne();
    await Task.findOne();
    await Email.findOne();
    await LeadAnalysis.findOne();

    const lead = await Lead.findById(id).populate("business");
    if (!lead) {
      return NextResponse.json({ success: false, error: "Lead not found" }, { status: 404 });
    }

    const [activities, tasks, emails, analysis] = await Promise.all([
      Activity.find({ lead: id }).sort({ createdAt: -1 }),
      Task.find({ lead: id }).sort({ dueDate: 1 }),
      Email.find({ lead: id }).sort({ createdAt: -1 }),
      LeadAnalysis.findOne({ lead: id }),
    ]);

    return NextResponse.json({ 
      success: true, 
      data: { lead, activities, tasks, emails, analysis } 
    }, { status: 200 });
  } catch (error: any) {
    console.error("GET LEAD BY ID ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch lead details" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await req.json();

    const lead = await Lead.findByIdAndUpdate(id, body, { new: true });
    
    if (!lead) {
      return NextResponse.json({ success: false, error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: lead }, { status: 200 });
  } catch (error: any) {
    console.error("UPDATE LEAD ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to update lead" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await params;

    const lead = await Lead.findById(id);
    if (!lead) {
      return NextResponse.json({ success: false, error: "Lead not found" }, { status: 404 });
    }

    // Cascade delete related records
    await Promise.all([
      Business.findByIdAndDelete(lead.business),
      Activity.deleteMany({ lead: id }),
      Task.deleteMany({ lead: id }),
      Email.deleteMany({ lead: id }),
      LeadAnalysis.deleteMany({ lead: id }),
      Lead.findByIdAndDelete(id)
    ]);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("DELETE LEAD ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to delete lead" }, { status: 500 });
  }
}
