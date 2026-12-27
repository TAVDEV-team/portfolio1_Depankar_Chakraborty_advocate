import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { name, email, message,subject } = await req.json();

  if (!name || !email || !message || !subject) {
    return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
  }

  const port = Number(process.env.SMTP_PORT);
  if (
    !process.env.SMTP_HOST ||
    !port ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASS ||
    !process.env.CONTACT_EMAIL
  ) {
    return NextResponse.json(
      { error: 'Email delivery is not configured. Please contact us by WhatsApp.' },
      { status: 500 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: `New message: ${subject} | From ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    return NextResponse.json({ message: 'Email sent successfully!' });
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json({ error: 'Email could not be sent. Please call us instead.' }, { status: 500 });
  }
}