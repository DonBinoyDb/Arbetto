import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const organization = String(body?.organization ?? "").trim();
    const locations = String(body?.locations ?? "1").trim();
    const productName = String(body?.productName ?? "Arbetto Restaurant OS").trim();

    if (!name || !email || !organization) {
      return NextResponse.json(
        { error: "Please fill in your name, work email, and restaurant/group name." },
        { status: 400 }
      );
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    await transporter.sendMail({
      from: `"Arbetto Demo Requests" <${emailUser}>`,
      to: emailUser,
      replyTo: email,
      subject: `New Demo Request: ${organization} (${locations} location${locations === "1" ? "" : "s"})`,
      text: [
        `New Arbetto Demo Request`,
        `-------------------------`,
        `Product: ${productName}`,
        `Name: ${name}`,
        `Work Email: ${email}`,
        `Restaurant / Group: ${organization}`,
        `Locations: ${locations}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; border: 1px solid #ede9fe; border-radius: 16px; background: #faf9ff;">
          <h2 style="color: #5b21b6; margin-top: 0;">New Arbetto Demo Request</h2>
          <table style="width: 100%; border-collapse: collapse; background: #ffffff; border-radius: 12px; overflow: hidden;">
            <tr>
              <td style="padding: 12px 16px; border-bottom: 1px solid #f3f0ff; font-weight: bold; color: #4b5563;">Product</td>
              <td style="padding: 12px 16px; border-bottom: 1px solid #f3f0ff; color: #111827;">${productName}</td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; border-bottom: 1px solid #f3f0ff; font-weight: bold; color: #4b5563;">Full Name</td>
              <td style="padding: 12px 16px; border-bottom: 1px solid #f3f0ff; color: #111827;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; border-bottom: 1px solid #f3f0ff; font-weight: bold; color: #4b5563;">Work Email</td>
              <td style="padding: 12px 16px; border-bottom: 1px solid #f3f0ff; color: #6d28d9;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; border-bottom: 1px solid #f3f0ff; font-weight: bold; color: #4b5563;">Restaurant / Group</td>
              <td style="padding: 12px 16px; border-bottom: 1px solid #f3f0ff; color: #111827;">${organization}</td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; font-weight: bold; color: #4b5563;">Locations</td>
              <td style="padding: 12px 16px; color: #111827;">${locations}</td>
            </tr>
          </table>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Book demo email error:", error);
    return NextResponse.json(
      { error: "Failed to send demo request. Please try again." },
      { status: 500 }
    );
  }
}

