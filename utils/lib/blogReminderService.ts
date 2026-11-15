import dbConnect from "@/utils/lib/dbConnect";
import BlogReminder, { IBlogReminder } from "@/models/BlogReminder";
import { sendEmail } from "@/utils/lib/mailer";
import path from "path";
import fs from "fs";

/**
 * Generates responsive, branded HTML email for the blog upload reminder.
 */
export function generateBlogReminderHtml(
  reminder: IBlogReminder,
  logoExists: boolean
): string {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
  const createBlogUrl = `${baseUrl.replace(/\/$/, "")}/admin/blogs/create`;
  const viewRemindersUrl = `${baseUrl.replace(/\/$/, "")}/admin/blogs/reminders`;

  const formattedStart = new Date(reminder.startDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const formattedEnd = new Date(reminder.endDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${reminder.subject}</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #f3f6f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f3f6f9; padding: 30px 15px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01); border: 1px solid #e2e8f0;">
            
            <!-- Header with Logo -->
            <tr>
              <td style="padding: 28px 32px 24px 32px; text-align: center; background-color: #ffffff; border-bottom: 1px solid #f1f5f9;">
                ${
                  logoExists
                    ? `<img src="cid:websitelogo" alt="Kodetri Technologies" style="max-height: 52px; max-width: 200px; height: auto; width: auto; display: block; margin: 0 auto;" />`
                    : `<h2 style="margin: 0; font-size: 22px; color: #064268; font-weight: 700; letter-spacing: -0.5px;">Kodetri Technologies</h2>`
                }
              </td>
            </tr>

            <!-- Banner Accent -->
            <tr>
              <td style="background: #064268; padding: 32px 32px 36px 32px; text-align: center; color: #ffffff;">
                <div style="display: inline-block; background-color: rgba(255, 255, 255, 0.18); border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 30px; padding: 6px 16px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 14px;">
                  Scheduled Upload Reminder
                </div>
                <h1 style="margin: 0 0 10px 0; font-size: 24px; font-weight: 800; line-height: 1.3; color: #ffffff;">
                  Time to Upload a New Blog Post! ✍️
                </h1>
                <p style="margin: 0; font-size: 15px; color: #e2f0fb; line-height: 1.5;">
                  ${reminder.title}
                </p>
              </td>
            </tr>

            <!-- Content Area -->
            <tr>
              <td style="padding: 32px;">
                <p style="margin: 0 0 20px 0; font-size: 15px; line-height: 1.6; color: #334155;">
                  Hello Content Team,
                </p>
                <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 1.6; color: #334155;">
                  This is your scheduled notification to write, review, and publish your latest blog post to keep the website content fresh, engaging, and search-engine optimized.
                </p>

                <!-- Schedule Details Box -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin-bottom: 24px;">
                  <tr>
                    <td>
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="6">
                        <tr>
                          <td width="35%" style="font-size: 13px; color: #64748b; font-weight: 600;">Schedule Period:</td>
                          <td style="font-size: 13px; color: #0f172a; font-weight: 500;">${formattedStart} &ndash; ${formattedEnd}</td>
                        </tr>
                        <tr>
                          <td style="font-size: 13px; color: #64748b; font-weight: 600;">Scheduled Time:</td>
                          <td style="font-size: 13px; color: #0f172a; font-weight: 500;">${reminder.reminderTime} (Daily Frequency: ${reminder.frequency})</td>
                        </tr>
                        ${
                          reminder.notes
                            ? `
                        <tr>
                          <td valign="top" style="font-size: 13px; color: #64748b; font-weight: 600;">Notes & Topics:</td>
                          <td style="font-size: 13px; color: #0f172a; font-weight: 500; line-height: 1.5; white-space: pre-line;">${reminder.notes}</td>
                        </tr>`
                            : ""
                        }
                      </table>
                    </td>
                  </tr>
                </table>

                <!-- Call to Action Button -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin: 30px 0 25px 0;">
                  <tr>
                    <td align="center">
                      <a href="${createBlogUrl}" target="_blank" style="display: inline-block; background: #064268; color: #ffffff; text-decoration: none; padding: 14px 34px; font-size: 15px; font-weight: 700; border-radius: 10px; box-shadow: 0 4px 14px rgba(6, 66, 104, 0.35); text-transform: uppercase; letter-spacing: 0.5px;">
                        Upload Blog Now &rarr;
                      </a>
                    </td>
                  </tr>
                </table>

                <p style="margin: 0; font-size: 13px; text-align: center; color: #94a3b8;">
                  Button not working? Copy and paste this link in your browser:<br />
                  <a href="${createBlogUrl}" style="color: #0d5c8f; word-break: break-all;">${createBlogUrl}</a>
                </p>
              </td>
            </tr>

            <!-- Quick Tips Footer Section -->
            <tr>
              <td style="background-color: #f8fafc; border-top: 1px solid #e2e8f0; padding: 22px 32px;">
                <p style="margin: 0 0 8px 0; font-size: 13px; font-weight: 700; color: #064268;">
                  💡 Quick Publishing Checklist:
                </p>
                <ul style="margin: 0; padding-left: 20px; font-size: 12px; color: #64748b; line-height: 1.6;">
                  <li>Include high-quality featured images and alt tags.</li>
                  <li>Write compelling meta titles & descriptions for high SEO click-throughs.</li>
                  <li>Link to related case studies or services to boost internal traffic.</li>
                </ul>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding: 24px 32px; text-align: center; background-color: #ffffff; border-top: 1px solid #f1f5f9;">
                <p style="margin: 0 0 6px 0; font-size: 12px; color: #94a3b8;">
                  This is an automated notification from your Kodetri Technologies admin panel.
                </p>
                <p style="margin: 0; font-size: 12px; color: #94a3b8;">
                  <a href="${viewRemindersUrl}" style="color: #064268; text-decoration: underline;">Manage Reminder Schedules</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
}

/**
 * Extracts date, time, and day-of-week components in the target timezone (default: Asia/Kolkata).
 */
export function getZonedTimeDetails(
  date: Date,
  timeZone: string = process.env.APP_TIMEZONE || "Asia/Kolkata"
) {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const parts = formatter.formatToParts(date);
    const get = (type: string) => parts.find((p) => p.type === type)?.value || "0";

    const year = parseInt(get("year"), 10);
    const month = parseInt(get("month"), 10);
    const day = parseInt(get("day"), 10);
    const hour = parseInt(get("hour"), 10);
    const minute = parseInt(get("minute"), 10);

    const weekdayFormatter = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "short" });
    const weekdayStr = weekdayFormatter.format(date);
    const dayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const dayOfWeek = dayMap[weekdayStr] !== undefined ? dayMap[weekdayStr] : date.getDay();

    const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    return { year, month, day, hour, minute, dayOfWeek, dateKey };
  } catch {
    return {
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      day: date.getDate(),
      hour: date.getHours(),
      minute: date.getMinutes(),
      dayOfWeek: date.getDay(),
      dateKey: date.toISOString().split("T")[0],
    };
  }
}

/**
 * Evaluates whether a given reminder is due to run right now.
 */
export function isReminderDue(
  reminder: IBlogReminder,
  currentDate = new Date(),
  ignoreTime = false
): boolean {
  if (!reminder.isActive) return false;

  const now = new Date(currentDate);
  const nowZoned = getZonedTimeDetails(now);

  const startZoned = getZonedTimeDetails(new Date(reminder.startDate));
  const endZoned = getZonedTimeDetails(new Date(reminder.endDate));

  // Check date range (dateKey: "YYYY-MM-DD")
  if (nowZoned.dateKey < startZoned.dateKey || nowZoned.dateKey > endZoned.dateKey) {
    return false;
  }

  // Check if already sent today
  if (reminder.lastSentAt) {
    const lastSentZoned = getZonedTimeDetails(new Date(reminder.lastSentAt));
    if (lastSentZoned.dateKey === nowZoned.dateKey) {
      return false;
    }
  }

  // Check frequency & day of week
  const dayOfWeek = nowZoned.dayOfWeek;

  if (reminder.frequency === "weekdays") {
    // Only Mon-Fri (1 to 5)
    if (dayOfWeek === 0 || dayOfWeek === 6) return false;
  } else if (reminder.frequency === "weekly" || reminder.frequency === "custom_days") {
    if (
      !Array.isArray(reminder.selectedDays) ||
      !reminder.selectedDays.includes(dayOfWeek)
    ) {
      return false;
    }
  }

  // If time check is not bypassed, verify target hour and minute
  if (!ignoreTime) {
    const [targetHourStr, targetMinuteStr] = (reminder.reminderTime || "09:00").split(":");
    const targetHour = parseInt(targetHourStr, 10) || 0;
    const targetMinute = parseInt(targetMinuteStr, 10) || 0;

    // If current time is earlier than scheduled time, wait
    if (
      nowZoned.hour < targetHour ||
      (nowZoned.hour === targetHour && nowZoned.minute < targetMinute)
    ) {
      return false;
    }
  }

  return true;
}

/**
 * Sends a reminder email for a specific reminder schedule.
 */
export async function sendSingleReminder(
  reminder: IBlogReminder,
  isTest = false
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    // Resolve recipients
    let recipientList = Array.isArray(reminder.recipients)
      ? reminder.recipients.filter((r) => r && r.trim().length > 0)
      : [];

    if (recipientList.length === 0) {
      const defaultAdmin = process.env.USER_MAIL || "kodetritechnologies@gmail.com";
      recipientList = [defaultAdmin];
    }

    // Attach logo if exists
    const logoPngPath = path.join(process.cwd(), "public", "sublogo.png");
    const logoWebpPath = path.join(process.cwd(), "public", "sublogo.webp");
    const logoPath = fs.existsSync(logoPngPath) ? logoPngPath : logoWebpPath;
    const logoExists = fs.existsSync(logoPath);

    const attachments = logoExists
      ? [
          {
            filename: path.basename(logoPath),
            path: logoPath,
            cid: "websitelogo",
            contentType: logoPath.endsWith(".png") ? "image/png" : "image/webp",
          },
        ]
      : [];

    const subject = isTest
      ? `[TEST] ${reminder.subject || "Reminder: Time to publish a new blog post! ✍️"}`
      : reminder.subject || "Reminder: Time to publish a new blog post! ✍️";

    const html = generateBlogReminderHtml(reminder, logoExists);

    const result = await sendEmail({
      to: recipientList.join(", "),
      subject,
      html,
      attachments,
    });

    // Record history
    reminder.history.unshift({
      sentAt: new Date(),
      status: "success",
      recipients: recipientList,
      messageId: result.messageId,
    });

    if (!isTest) {
      reminder.lastSentAt = new Date();
    }

    // Keep history capped at 50 records
    if (reminder.history.length > 50) {
      reminder.history = reminder.history.slice(0, 50);
    }

    await reminder.save();

    return { success: true, messageId: result.messageId };
  } catch (error: any) {
    console.error(`Failed to send blog reminder [${reminder._id}]:`, error);

    reminder.history.unshift({
      sentAt: new Date(),
      status: "failed",
      recipients: reminder.recipients || [],
      error: error?.message || "Unknown error",
    });

    if (reminder.history.length > 50) {
      reminder.history = reminder.history.slice(0, 50);
    }

    await reminder.save().catch(() => {});

    return {
      success: false,
      error: error?.message || "Failed to send reminder email",
    };
  }
}

/**
 * Checks all active reminders and triggers due emails.
 */
export async function processAllDueReminders(options: { ignoreTime?: boolean } = {}) {
  await dbConnect();

  const now = new Date();

  // Find potentially active reminders
  const activeReminders = await BlogReminder.find({
    isActive: true,
  });

  const dueReminders: IBlogReminder[] = [];
  for (const reminder of activeReminders) {
    if (isReminderDue(reminder, now, options.ignoreTime)) {
      dueReminders.push(reminder);
    }
  }

  const results: Array<{ id: string; title: string; success: boolean; error?: string }> = [];

  for (const reminder of dueReminders) {
    const sendResult = await sendSingleReminder(reminder, false);
    results.push({
      id: reminder._id.toString(),
      title: reminder.title,
      success: sendResult.success,
      error: sendResult.error,
    });
  }

  return {
    timestamp: now.toISOString(),
    checkedCount: activeReminders.length,
    dueCount: dueReminders.length,
    sentCount: results.filter((r) => r.success).length,
    results,
  };
}
