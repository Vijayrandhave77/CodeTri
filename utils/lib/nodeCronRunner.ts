import cron from "node-cron";
import { processAllDueReminders } from "./blogReminderService";

let isSchedulerRunning = false;

/**
 * Initializes an in-process cron scheduler for environments running a persistent Node.js process.
 * Runs every minute or every 5 minutes to evaluate due blog reminders.
 */
export function initBlogReminderCron(cronExpression = "*/5 * * * *") {
  if (isSchedulerRunning) {
    console.log("Blog reminder cron scheduler is already initialized.");
    return;
  }

  console.log(`Starting Blog Reminder Cron Scheduler [${cronExpression}]...`);

  cron.schedule(cronExpression, async () => {
    try {
      console.log(`[${new Date().toISOString()}] Checking for due blog reminders...`);
      const result = await processAllDueReminders();
      if (result.dueCount > 0) {
        console.log(
          `[Blog Reminder Cron] Sent ${result.sentCount} of ${result.dueCount} due reminder emails.`
        );
      }
    } catch (err) {
      console.error("[Blog Reminder Cron Error]:", err);
    }
  });

  isSchedulerRunning = true;
  console.log("Blog reminder cron scheduler initialized successfully ✅");
}
