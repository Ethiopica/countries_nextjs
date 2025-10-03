export async function GET(request) {
  return new Response(`${Object.keys(request.toString())}`, { status: 200 });
}
