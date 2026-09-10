import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = formData.get("name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const job = formData.get("job");
    const experience = formData.get("experience");
    const details = formData.get("details");
    const file = formData.get("resume") as File;

    // Convert file to buffer (if exists)
    let attachment = null;
    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      attachment = {
        filename: file.name,
        content: Buffer.from(bytes),
      };
    }

    // ✅ SMTP CONFIG (CONSISTENT VARIABLES)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // ✅ SEND MAIL
    await transporter.sendMail({
      from: `"Careers Form" <${process.env.EMAIL_USER}>`, // ✅ MUST be your domain email
      to: process.env.EMAIL_USER, // send to yourself
      replyTo: email as string, // so you can reply to candidate
      subject: `New Job Application - ${job}`,

      html: `
        <h2>New Job Application</h2>

        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Job Role:</b> ${job}</p>
        <p><b>Experience:</b> ${experience}</p>

        <p><b>Details:</b><br/>${details}</p>
      `,

      attachments: attachment ? [attachment] : [],
    });

    return Response.json({ success: true });

  } catch (error) {
    console.error("MAIL ERROR:", error);
    return Response.json({ success: false }, { status: 500 });
  }
}