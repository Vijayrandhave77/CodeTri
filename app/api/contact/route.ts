import dbConnect from "@/utils/lib/dbConnect";
import Contact from "@/models/Contact";
import { NextRequest, NextResponse } from "next/server";
import generateOptions from "@/utils/helpers/generateOptions";
import generateSearchQuery from "@/utils/helpers/generateSearchQuery";
import { sendEmail } from "@/utils/lib/mailer";
import path from "path";
import fs from "fs";

export async function POST(req: Request) {
  try {
    await dbConnect();

    const body = await req.json();
    const { name, email, phone, subject, message, recaptchaToken } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Required fields missing" },
        { status: 400 },
      );
    }

    // Google reCAPTCHA v3 verification
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
    if (recaptchaSecret) {
      if (!recaptchaToken) {
        return NextResponse.json(
          { success: false, message: "Security verification token missing. Please refresh and try again." },
          { status: 400 },
        );
      }

      try {
        const verifyRes = await fetch("https://www.google.com/recaptcha/api/siteverify", {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            secret: recaptchaSecret,
            response: recaptchaToken,
          }),
        });

        const verifyData = await verifyRes.json();
        if (!verifyData.success || (typeof verifyData.score === "number" && verifyData.score < 0.3)) {
          console.warn("reCAPTCHA v3 verification rejected:", verifyData);
          return NextResponse.json(
            { success: false, message: "reCAPTCHA verification failed. Please try again." },
            { status: 403 },
          );
        }
      } catch (captchaErr) {
        console.error("Error communicating with reCAPTCHA service:", captchaErr);
        return NextResponse.json(
          { success: false, message: "Could not verify security token. Please try again later." },
          { status: 500 },
        );
      }
    }

    const inquiry = await Contact.create({
      name,
      email,
      phone,
      subject: subject || "Contact Inquiry",
      message,
    });

    const adminEmail = process.env.USER_MAIL || "kodetritechnologies@gmail.com";
    const inquirySubject = subject ? `${subject}` : `New message from ${name}`;

    const logoPngPath = path.join(process.cwd(), "public", "sublogo.png");
    const logoWebpPath = path.join(process.cwd(), "public", "sublogo.webp");
    const logoPath = fs.existsSync(logoPngPath) ? logoPngPath : logoWebpPath;
    const logoExists = fs.existsSync(logoPath);
    const logoAttachments = logoExists
      ? [
          {
            filename: path.basename(logoPath),
            path: logoPath,
            cid: "websitelogo",
            contentType: logoPath.endsWith(".png") ? "image/png" : "image/webp",
          },
        ]
      : [];

    // Admin Notification Email HTML (Original template with only centered logo in white header)
    const adminHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 12px; background-color: #ffffff;">
        <div style="background-color: #ffffff; padding: 16px 0; text-align: center; border-bottom: 1px solid #e0e0e0;">
          ${
            logoExists
              ? `<img src="cid:websitelogo" alt="Kodetri Technologies" style="max-height: 68px; max-width: 240px; width: auto; height: auto; display: block; margin: 0 auto; background-color: #ffffff;" />`
              : `<h2 style="color: #064268; margin: 0;">Kodetri Technologies</h2>`
          }
        </div>
        <div style="padding: 24px;">
          <p style="font-size: 15px; color: #333333; margin-top: 0;">You have received a new inquiry from your website contact form:</p>
          <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #064268; width: 120px; border-bottom: 1px solid #f0f0f0;">Name:</td>
              <td style="padding: 10px; color: #444444; border-bottom: 1px solid #f0f0f0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #064268; border-bottom: 1px solid #f0f0f0;">Email:</td>
              <td style="padding: 10px; color: #444444; border-bottom: 1px solid #f0f0f0;">
                <a href="mailto:${email}" style="color: #4DB7FF; text-decoration: none;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #064268; border-bottom: 1px solid #f0f0f0;">Phone:</td>
              <td style="padding: 10px; color: #444444; border-bottom: 1px solid #f0f0f0;">${phone || "Not provided"}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #064268; border-bottom: 1px solid #f0f0f0;">Subject:</td>
              <td style="padding: 10px; color: #444444; border-bottom: 1px solid #f0f0f0;">${subject || "General Inquiry"}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #064268; vertical-align: top;">Message:</td>
              <td style="padding: 10px; color: #444444; line-height: 1.6; white-space: pre-wrap; background-color: #f9fbfd; border-radius: 6px;">${message}</td>
            </tr>
          </table>
          <div style="margin-top: 30px; text-align: center;">
            <a href="mailto:${email}?subject=Re: ${encodeURIComponent(inquirySubject)}" style="background-color: #064268; color: #ffffff; padding: 12px 25px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
              Reply to ${name}
            </a>
          </div>
        </div>
        <div style="border-top: 1px solid #e0e0e0; padding: 15px; text-align: center; font-size: 12px; color: #888888;">
          Sent from Kodetri Technologies Contact Form &bull; ${new Date().toLocaleString()}
        </div>
      </div>
    `;

    // Customer Auto-reply Email HTML (Original template with only centered logo in white header)
    const userHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 12px; background-color: #ffffff;">
        <div style="background-color: #ffffff; padding: 16px 0; text-align: center; border-bottom: 1px solid #e0e0e0;">
          ${
            logoExists
              ? `<img src="cid:websitelogo" alt="Kodetri Technologies" style="max-height: 68px; max-width: 240px; width: auto; height: auto; display: block; margin: 0 auto; background-color: #ffffff;" />`
              : `<h2 style="color: #064268; margin: 0;">Kodetri Technologies</h2>`
          }
        </div>
        <div style="padding: 24px; color: #333333; line-height: 1.6;">
          <p style="font-size: 16px;">Dear <strong>${name}</strong>,</p>
          <p>Thank you for contacting <strong>Kodetri Technologies</strong>. We have received your inquiry regarding "<strong>${subject || "your project"}</strong>".</p>
          <p>Our team is reviewing your message and will get back to you within 24 business hours.</p>
          <div style="background-color: #f8fafc; border-left: 4px solid #4DB7FF; padding: 16px; margin: 20px 0; border-radius: 4px;">
            <p style="margin: 0 0 6px 0; font-size: 13px; font-weight: bold; color: #064268; text-transform: uppercase;">Your Message:</p>
            <p style="margin: 0; font-style: italic; color: #555555; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="margin-top: 30px;">Best regards,<br/><strong>Team Kodetri Technologies</strong><br/><span style="color: #777777; font-size: 13px;">Indore, Madhya Pradesh, India</span></p>
        </div>
        <div style="border-top: 1px solid #e0e0e0; padding: 15px; text-align: center; font-size: 12px; color: #888888;">
          &copy; ${new Date().getFullYear()} Kodetri Technologies. All rights reserved.
        </div>
      </div>
    `;

    // Send emails (both admin notification and user confirmation)
    try {
      await Promise.allSettled([
        sendEmail({
          to: adminEmail,
          subject: `New Contact Inquiry: ${inquirySubject}`,
          html: adminHtml,
          text: `New contact form submission from ${name} (${email}, ${phone || "N/A"}):\n\nSubject: ${subject || "N/A"}\nMessage: ${message}`,
          replyTo: email,
          attachments: logoAttachments,
        }),
        sendEmail({
          to: email,
          subject: `Thank you for contacting Kodetri Technologies!`,
          html: userHtml,
          text: `Hi ${name},\n\nThank you for reaching out to Kodetri Technologies. We have received your inquiry and our team will get back to you shortly.\n\nBest regards,\nKodetri Technologies`,
          attachments: logoAttachments,
        }),
      ]);
    } catch (mailError) {
      console.error("Contact Form Email Sending Error:", mailError);
    }

    return NextResponse.json(
      { success: true, message: "Your message has been sent successfully!", data: inquiry },
      { status: 201 },
    );
  } catch (error) {
    console.error("Contact Form Submission Error:", error);
    return NextResponse.json(
      { success: false, message: "Inquiry submission failed" },
      { status: 500 },
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const options = generateOptions(req);
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");

    const query: any = { deletedAt: null };

    // Add search conditions using the helper
    const searchConditions = generateSearchQuery(search, ["name", "email", "phone", "subject", "message"]);
    Object.assign(query, searchConditions);

    const inquiries = await (Contact as any).paginate(
      query,
      options,
    );

    return NextResponse.json({
      success: true,
      data: inquiries,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch inquiries" },
      { status: 500 },
    );
  }
}
