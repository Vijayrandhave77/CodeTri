import nodemailer from 'nodemailer';

const port = parseInt(process.env.MAIL_PORT || '465');
const isSecure = port === 465 || (process.env.MAIL_SECURITY === 'true' && port !== 587);

export const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST || 'smtp.gmail.com',
  port,
  secure: isSecure,
  auth: {
    user: process.env.USER_MAIL,
    pass: process.env.USER_PASS ? process.env.USER_PASS.replace(/\s+/g, '') : '',
  },
});

export const sendEmail = async ({
  to,
  subject,
  html,
  text,
  replyTo,
  from,
  attachments,
}: {
  to: string;
  subject: string;
  html?: string;
  text?: string;
  replyTo?: string;
  from?: string;
  attachments?: any[];
}) => {
  try {
    const info = await transporter.sendMail({
      from: from || `"Kodetri Technologies" <${process.env.USER_MAIL}>`,
      to,
      replyTo: replyTo || process.env.USER_MAIL,
      subject,
      text,
      html,
      attachments,
    });
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Email Sending Error:", error);
    throw error;
  }
};
