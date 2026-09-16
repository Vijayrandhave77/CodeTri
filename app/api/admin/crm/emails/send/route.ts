import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/utils/lib/dbConnect";
import Email from "@/models/Email";
import Activity from "@/models/Activity";
import { sendEmail } from "@/utils/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const { emailId } = await req.json();

    const emailRecord = await Email.findById(emailId);
    if (!emailRecord) {
      return NextResponse.json({ success: false, error: "Email draft not found" }, { status: 404 });
    }

    // Attempt to send
    await sendEmail({
      to: emailRecord.recipientEmail,
      subject: emailRecord.subject,
      text: emailRecord.body
    });

    // Update status
    emailRecord.status = 'sent';
    emailRecord.sentAt = new Date();
    await emailRecord.save();

    // Log activity
    await Activity.create({
      lead: emailRecord.lead,
      type: 'email_sent',
      description: `Sent cold email: "${emailRecord.subject}"`
    });

    return NextResponse.json({ success: true, data: emailRecord }, { status: 200 });

  } catch (error: any) {
    console.error("SEND EMAIL ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to send email" }, { status: 500 });
  }
}
