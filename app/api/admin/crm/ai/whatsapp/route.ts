import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dbConnect from "@/utils/lib/dbConnect";
import Lead from "@/models/Lead";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const { leadId, type, customPoints } = await req.json();

    const lead = await Lead.findById(leadId).populate('business');
    if (!lead || !lead.business) {
      return NextResponse.json({ success: false, error: "Lead or Business not found" }, { status: 404 });
    }

    const b = lead.business as any;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ success: false, error: "AI not configured" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

    let prompt = `You are a friendly, concise sales consultant reaching out via WhatsApp.\n`;
    prompt += `Target Business: ${b.name} (${b.industry} in ${b.city})\n`;
    prompt += `Message Type: ${type === 'intro' ? 'Cold Introduction' : type}\n`;
    
    if (customPoints) {
      prompt += `Important points to include: ${customPoints}\n`;
    }

    prompt += `\nWrite a short, engaging, and professional WhatsApp message. Keep it under 4 sentences. Do NOT include placeholders like [Your Name]. Just write the message itself ready to send. Use line breaks and an emoji or two.`;

    const result = await model.generateContent(prompt);
    const message = result.response.text().trim();

    return NextResponse.json({ success: true, data: { message } }, { status: 200 });

  } catch (error: any) {
    console.error("AI WHATSAPP ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to generate WhatsApp message" }, { status: 500 });
  }
}
