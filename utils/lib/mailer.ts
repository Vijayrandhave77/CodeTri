import nodemailer from 'nodemailer';

export const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.MAIL_PORT || '587'),
  secure: process.env.MAIL_SECURITY === 'true', // true for 465, false for other ports
  auth: {
    user: process.env.USER_MAIL,
    pass: process.env.USER_PASS,
  },
});

export const sendEmail = async ({ to, subject, html, text }: { to: string; subject: string; html?: string; text?: string }) => {
  try {
    const info = await transporter.sendMail({
      from: `"Kodetritechnologies CRM" <${process.env.USER_MAIL}>`,
      to,
      subject,
      text,
      html,
    });
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Email Sending Error:", error);
    throw error;
  }
};
