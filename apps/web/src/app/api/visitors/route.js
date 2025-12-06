import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, course, message } = body;

    if (!name || !email) {
      return Response.json(
        { error: "Name and email are required" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO visitors (name, email, phone, course, message)
      VALUES (${name}, ${email}, ${phone}, ${course}, ${message})
      RETURNING *
    `;

    // Send email notification
    try {
      await fetch(`${process.env.APP_URL}/api/send-visitor-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, course, message }),
      });
    } catch (emailError) {
      // Log but don't fail the request if email fails
      console.error("Email notification failed:", emailError);
    }

    return Response.json({ success: true, visitor: result[0] });
  } catch (error) {
    console.error("Error saving visitor:", error);
    return Response.json(
      { error: "Failed to save visitor information" },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const visitors = await sql`
      SELECT * FROM visitors
      ORDER BY created_at DESC
    `;

    return Response.json({ visitors });
  } catch (error) {
    console.error("Error fetching visitors:", error);
    return Response.json(
      { error: "Failed to fetch visitors" },
      { status: 500 },
    );
  }
}
