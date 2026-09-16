import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI, FunctionDeclaration, SchemaType } from "@google/generative-ai";
import dbConnect from "@/utils/lib/dbConnect";
import Chat from "@/models/Chat";
import Message from "@/models/Message";
import Business from "@/models/Business";
import Lead from "@/models/Lead";

const apiKey = process.env.GEMINI_API_KEY;

export async function POST(req: NextRequest) {
  try {
    if (!apiKey) {
      return NextResponse.json({ success: false, error: "GEMINI_API_KEY is not configured" }, { status: 500 });
    }

    await dbConnect();
    const { chatId, message } = await req.json();

    let currentChatId = chatId;
    if (!currentChatId) {
      const chat = await Chat.create({ title: message.substring(0, 30) + '...' });
      currentChatId = chat._id;
    }

    // Save user message
    await Message.create({
      chat: currentChatId,
      role: 'user',
      content: message
    });

    const genAI = new GoogleGenerativeAI(apiKey);

    // Define the createLead function declaration for Gemini
    const createLeadDeclaration: FunctionDeclaration = {
      name: "createLead",
      description: "Generates and saves a new business lead into the CRM database. Use this ONLY when the user explicitly asks you to find, create, or generate a new lead and save it.",
      parameters: {
        type: SchemaType.OBJECT,
        properties: {
          name: { type: SchemaType.STRING, description: "The name of the business" },
          industry: { type: SchemaType.STRING, description: "The industry (e.g. Restaurants, Tech, Dental)" },
          city: { type: SchemaType.STRING, description: "The city the business is located in" },
          website: { type: SchemaType.STRING, description: "The website URL, if available, otherwise empty string" },
          phone: { type: SchemaType.STRING, description: "The business phone number, if available, otherwise empty string" },
          rating: { type: SchemaType.NUMBER, description: "The estimated Google rating out of 5.0" }
        },
        required: ["name", "industry", "city", "rating"],
      },
    };

    const model = genAI.getGenerativeModel({ 
      model: "gemini-3.5-flash",
      tools: [{ functionDeclarations: [createLeadDeclaration] }]
    });

    // Fetch history
    const history = await Message.find({ chat: currentChatId }).sort({ createdAt: 1 }).limit(20);
    const formattedHistory = history.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const chatSession = model.startChat({ 
      history: formattedHistory.slice(0, -1) // excluding last which is current
    }); 
    
    const result = await chatSession.sendMessage(message);
    
    // Check if Gemini invoked a function call
    let finalAiText = "";
    
    const calls = result.response.functionCalls();
    if (calls && calls.length > 0) {
      const call = calls[0]; // Process the first call
      if (call.name === "createLead") {
        const { name, industry, city, website, phone, rating } = call.args as any;
        
        try {
          // Execute the tool locally: Insert into MongoDB
          const newBusiness = await Business.create({
            name,
            industry,
            city,
            website: website || "",
            phone: phone || "",
            rating: rating || 4.0,
            source: "AI Generated"
          });

          const newLead = await Lead.create({
            business: newBusiness._id,
            status: 'new',
            source: 'AI Generated',
            opportunityScore: Math.floor(Math.random() * 40) + 60
          });

          // Send the result back to Gemini so it can answer the user
          const toolResponse = await chatSession.sendMessage([{
            functionResponse: {
              name: "createLead",
              response: { success: true, leadId: newLead._id, message: `Successfully inserted ${name} into CRM.` }
            }
          }]);
          
          finalAiText = toolResponse.response.text();
        } catch (dbError) {
          console.error("Tool execution DB error:", dbError);
          const toolErrorResponse = await chatSession.sendMessage([{
            functionResponse: {
              name: "createLead",
              response: { success: false, error: "Database insertion failed." }
            }
          }]);
          finalAiText = toolErrorResponse.response.text();
        }
      }
    } else {
      // Normal text response
      finalAiText = result.response.text();
    }

    // Save assistant message
    const aiMessage = await Message.create({
      chat: currentChatId,
      role: 'assistant',
      content: finalAiText
    });

    return NextResponse.json({ 
      success: true, 
      data: { chatId: currentChatId, message: aiMessage } 
    }, { status: 200 });

  } catch (error: any) {
    console.error("AI CHAT ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to process chat" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(req.url);
    const chatId = searchParams.get('chatId');

    if (chatId) {
      // Fetch messages for specific chat
      const chat = await Chat.findById(chatId);
      if (!chat) return NextResponse.json({ success: false, error: "Chat not found" }, { status: 404 });
      
      const messages = await Message.find({ chat: chatId }).sort({ createdAt: 1 });
      return NextResponse.json({ success: true, data: { chat, messages } }, { status: 200 });
    }

    // Otherwise, fetch all chat sessions for the sidebar
    const chats = await Chat.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: chats }, { status: 200 });

  } catch (error: any) {
    console.error("AI CHAT GET ERROR:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch chat history" }, { status: 500 });
  }
}
