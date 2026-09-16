import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dbConnect from "@/utils/lib/dbConnect";
import Email from "@/models/Email";
import Activity from "@/models/Activity";

// Check for API key
const apiKey = process.env.GEMINI_API_KEY;

export async function POST(req: NextRequest) {
  try {
    if (!apiKey) {
      return NextResponse.json({ success: false, error: "GEMINI_API_KEY is not configured" }, { status: 500 });
    }

    await dbConnect();
    const { leadId, businessName, industry, type, customPrompt } = await req.json();

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

    let prompt = `You are an expert sales representative. Write a highly converting cold email to a potential client.\n`;
    prompt += `Business Name: ${businessName}\n`;
    prompt += `Industry: ${industry}\n`;
    prompt += `Email Type: ${type}\n`;
    if (customPrompt) {
      prompt += `Additional Instructions: ${customPrompt}\n`;
    }
    prompt += `Provide the output in a JSON format exactly like this: {"subject": "Email Subject", "body": "Email body content"}. Do not include markdown formatting or backticks around the JSON.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().trim().replace(/```json/g, "").replace(/```/g, "");
    
    const emailData = JSON.parse(text);

    // Draft the email in DB
    const email = await Email.create({
      lead: leadId,
      recipientEmail: "client@example.com", // This would be fetched from business
      subject: emailData.subject,
      body: emailData.body,
      type: type || 'cold_email',
      status: 'draft'
    });

    await Activity.create({
      lead: leadId,
      type: 'email_sent', // using as draft placeholder
      description: `Drafted a ${type} email via AI`
    });

    return NextResponse.json({ success: true, data: email }, { status: 200 });
  } catch (error: any) {
    console.error("GENERATE EMAIL ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to generate email" }, { status: 500 });
  }
}
