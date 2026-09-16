import dbConnect from "@/utils/lib/dbConnect";
import Lead from "@/models/Lead";
import Business from "@/models/Business";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const skip = (page - 1) * limit;

    const search = searchParams.get("search");
    const city = searchParams.get("city");
    const industry = searchParams.get("industry");
    const status = searchParams.get("status");
    const isBookmarked = searchParams.get("isBookmarked");
    const minRating = searchParams.get("minRating");
    const minOpportunityScore = searchParams.get("minOpportunityScore");

    // Ensure Business model is registered
    await Business.findOne(); 

    // Build Business Match Query
    const businessMatch: any = {};
    if (search) {
      businessMatch.$or = [
        { name: { $regex: search, $options: 'i' } },
        { industry: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } }
      ];
    }
    if (city) businessMatch.city = { $regex: `^${city}$`, $options: 'i' };
    if (industry) businessMatch.industry = { $regex: `^${industry}$`, $options: 'i' };
    if (minRating) businessMatch.rating = { $gte: parseFloat(minRating) };

    // Build Lead Query
    const leadQuery: any = {};
    if (status) leadQuery.status = status;
    if (isBookmarked === 'true') leadQuery.isBookmarked = true;
    if (minOpportunityScore) leadQuery.opportunityScore = { $gte: parseFloat(minOpportunityScore) };
    
    // Add filtering for lead source if provided
    const source = searchParams.get("source");
    if (source === 'Manual') {
      leadQuery.$or = [{ source: 'Manual' }, { source: { $exists: false } }];
    } else if (source) {
      leadQuery.source = source;
    }

    // If there are business filters, we need to find matching businesses first
    if (Object.keys(businessMatch).length > 0) {
      const matchingBusinesses = await Business.find(businessMatch).select('_id');
      const businessIds = matchingBusinesses.map(b => b._id);
      leadQuery.business = { $in: businessIds };
    }

    const total = await Lead.countDocuments(leadQuery);
    const leads = await Lead.find(leadQuery)
      .populate("business")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    return NextResponse.json({ 
      success: true, 
      data: { 
        leads,
        total,
        page,
        totalPages: Math.ceil(total / limit)
      } 
    }, { status: 200 });
  } catch (error: any) {
    console.error("GET LEADS ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch leads" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const data = await req.json();

    // Create Business first
    const newBusiness = await Business.create({
      name: data.name,
      website: data.website || "",
      email: data.email || "",
      phone: data.phone || "",
      address: data.address || "",
      city: data.city,
      industry: data.industry,
      rating: parseFloat(data.rating || "0"),
      googleMapsUrl: data.googleMapsUrl || "",
      source: "Manual"
    });

    // Create associated Lead
    const newLead = await Lead.create({
      business: newBusiness._id,
      status: 'new',
      source: 'Manual',
      isBookmarked: false,
      opportunityScore: Math.floor(Math.random() * 50) + 50 // Generate random score if none provided
    });

    // Populate business for response
    const populatedLead = await Lead.findById(newLead._id).populate('business');

    return NextResponse.json({ success: true, data: populatedLead }, { status: 201 });
  } catch (error: any) {
    console.error("CREATE LEAD ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to create lead" }, { status: 500 });
  }
}
