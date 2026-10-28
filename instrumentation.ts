export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { initBlogReminderCron } = await import("@/utils/lib/nodeCronRunner");
      // Runs every 10 minutes in Node.js runtime to evaluate scheduled blog reminders
      initBlogReminderCron("*/10 * * * *");
    } catch (err) {
      console.error("Failed to initialize background cron in instrumentation:", err);
    }
  }
}
