import { sendEmail } from "@/app/api/utils/send-email";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, course, message } = body;

    // Send email notification to Kunal
    await sendEmail({
      from: "Campaign Website <onboarding@resend.dev>",
      to: "adtanikunal010@gmail.com",
      subject: `New Campaign Visitor: ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #e0ff00; background: #0a0a0a; padding: 20px; text-align: center;">
            New Visitor Submission
          </h2>
          <div style="padding: 20px; background: #f5f5f5;">
            <p style="font-size: 16px; margin-bottom: 20px;">
              You have a new visitor who filled out your campaign form!
            </p>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="background: white;">
                <td style="padding: 12px; border: 1px solid #ddd; font-weight: bold;">Name:</td>
                <td style="padding: 12px; border: 1px solid #ddd;">${name}</td>
              </tr>
              <tr style="background: #fafafa;">
                <td style="padding: 12px; border: 1px solid #ddd; font-weight: bold;">Email:</td>
                <td style="padding: 12px; border: 1px solid #ddd;">${email}</td>
              </tr>
              ${
                phone
                  ? `
              <tr style="background: white;">
                <td style="padding: 12px; border: 1px solid #ddd; font-weight: bold;">Phone:</td>
                <td style="padding: 12px; border: 1px solid #ddd;">${phone}</td>
              </tr>
              `
                  : ""
              }
              ${
                course
                  ? `
              <tr style="background: #fafafa;">
                <td style="padding: 12px; border: 1px solid #ddd; font-weight: bold;">Course:</td>
                <td style="padding: 12px; border: 1px solid #ddd;">${course}</td>
              </tr>
              `
                  : ""
              }
              ${
                message
                  ? `
              <tr style="background: white;">
                <td style="padding: 12px; border: 1px solid #ddd; font-weight: bold;">Message:</td>
                <td style="padding: 12px; border: 1px solid #ddd;">${message}</td>
              </tr>
              `
                  : ""
              }
            </table>
            
            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              This email was sent from your campaign website contact form.
            </p>
          </div>
        </div>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    return Response.json(
      { error: "Failed to send email notification" },
      { status: 500 },
    );
  }
}
