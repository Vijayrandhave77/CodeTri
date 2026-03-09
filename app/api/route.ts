export async function GET(request: Request) {
  try {
    return new Response("server is running", { status: 200 });
  } catch (error: any) {
    return new Response(error, { status: 500 });
  }
}
