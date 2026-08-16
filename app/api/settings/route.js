import { validateSettings } from "../../../lib/validate.js";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ errors: { form: "Invalid request body." } }, { status: 400 });
  }

  const { valid, errors, cleaned } = validateSettings(body || {});

  if (!valid) {
    return Response.json({ errors }, { status: 400 });
  }

  // In a real app this would write to a database.
  console.log("Saved settings:", cleaned);
  return Response.json({ saved: cleaned }, { status: 200 });
}
