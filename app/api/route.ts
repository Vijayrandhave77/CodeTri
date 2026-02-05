import dbConnect from "@/utils/lib/dbConnect";
import Blog from "@/models/Blog";

export async function GET(request: Request) {
  try {
    await dbConnect();

    const blog = await Blog.find();
    console.log("Blog data", blog);

    

    return new Response("server is running", { status: 200 });
  } catch (error: any) {
    return new Response(error, { status: 500 });
  }
}
