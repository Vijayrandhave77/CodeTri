import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/utils/lib/dbConnect";
import Activity from "@/models/Activity";
import Lead from "@/models/Lead";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const { leadId, message } = await req.json();

    const lead = await Lead.findById(leadId);
    if (!lead) {
      return NextResponse.json({ success: false, error: "Lead not found" }, { status: 404 });
    }

    // Log Activity
    await Activity.create({
      lead: lead._id,
      type: 'whatsapp_sent',
      description: `Sent WhatsApp message: "${message.substring(0, 100)}${message.length > 100 ? '...' : ''}"`
    });

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (error: any) {
    console.error("WHATSAPP LOG ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to log WhatsApp activity" }, { status: 500 });
  }
}
