export async function POST(request) {
  const body = await request.json();

  if (body.name.length > 0 && body.email.includes("@") && body.frequency) {
    return Response.json({ success: true });
  }
  return Response.json({ success: false });
}
