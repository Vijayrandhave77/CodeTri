import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dbConnect from "@/utils/lib/dbConnect";
import Lead from "@/models/Lead";
import LeadAnalysis from "@/models/LeadAnalysis";
import Activity from "@/models/Activity";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const { leadId } = await req.json();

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
    // Explicitly use gemini-3.5-flash to match original reference project
    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

    const prompt = `Perform an AI audit on the following business based on its publicly available information or standard assumptions for its industry.
Business Name: ${b.name}
Industry: ${b.industry}
Location: ${b.city}, ${b.address}
Website: ${b.website || 'None provided'}
Rating: ${b.rating}
    
Return ONLY a valid JSON object strictly adhering to this exact schema (no markdown formatting, no comments, just raw JSON).
Schema:
{
  "websiteExists": boolean, // false if none provided, true if exists
  "mobileResponsive": boolean, // true/false assumption
  "loadingSpeed": string, // e.g. 'Fast', 'Average', 'Slow'
  "sslCertificate": boolean,
  "seoScore": number, // 0-100
  "accessibilityScore": number, // 0-100
  "performanceScore": number, // 0-100
  "brokenLinksCount": number, 
  "uiDesignQuality": string, // e.g. 'Poor', 'Average', 'Good', 'Excellent'
  "contactFormExists": boolean,
  "bookingSystemExists": boolean,
  "socialLinksExists": boolean,
  "googleMapsLinked": boolean, // likely true based on rating
  "technologyUsed": string[], // array of 2-4 assumed web technologies e.g. ["WordPress", "React"]
  "websiteAge": string, // e.g. "Unknown", "2 years"
  "opportunityScore": number, // 0-100. Higher if they have no website, low SEO, or poor UI (because we can sell them web services)
  "reasons": string[], // 3-5 specific reasons why this lead needs our services (e.g. "Website is missing", "No booking system")
  "suggestions": string // 1 short paragraph of strategy
}`;

    const result = await model.generateContent(prompt);
    let aiResponseText = result.response.text();
    
    // Clean markdown blocks if present
    aiResponseText = aiResponseText.replace(/```json/g, '').replace(/```/g, '').trim();
    
    let analysisData;
    try {
      analysisData = JSON.parse(aiResponseText);
    } catch (parseError) {
      console.error("AI JSON Parse Error:", parseError);
      return NextResponse.json({ success: false, error: "Failed to parse AI response" }, { status: 500 });
    }

    // Upsert LeadAnalysis
    let analysis = await LeadAnalysis.findOne({ lead: lead._id });
    if (analysis) {
      Object.assign(analysis, analysisData);
      analysis.analyzedAt = new Date();
      await analysis.save();
    } else {
      analysis = await LeadAnalysis.create({
        lead: lead._id,
        ...analysisData,
        analyzedAt: new Date()
      });
    }

    // Log Activity
    await Activity.create({
      lead: lead._id,
      type: 'status_changed',
      description: `Executed AI Website Audit. Opportunity Score: ${analysis.opportunityScore}/100`
    });

    // Update Lead opportunity score for the Kanban board
    lead.opportunityScore = analysis.opportunityScore;
    await lead.save();

    return NextResponse.json({ success: true, data: analysis }, { status: 200 });

  } catch (error: any) {
    console.error("AI AUDIT ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to run AI audit" }, { status: 500 });
  }
}
