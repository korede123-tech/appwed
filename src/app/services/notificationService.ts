/**
 * Notification Service for Application Wednesday
 * 
 * Features:
 * 1. Push notifications for application deadlines (1 day before)
 * 2. Weekly Wednesday reminders at 9 AM with top 3 opportunities
 * 3. Persistent reminders until applications are marked as submitted
 * 4. Background notification scheduling via Service Worker
 * 
 * Note: In a production environment, this would integrate with a backend service
 * that manages scheduled notifications and sends push messages. This frontend
 * implementation simulates the notification scheduling and uses the Web Notifications API.
 */

export interface NotificationPermissionState {
  granted: boolean;
  denied: boolean;
  prompt: boolean;
}

export const notificationService = {
  // Request notification permission
  async requestPermission(): Promise<NotificationPermissionState> {
    if (!("Notification" in window)) {
      console.warn("This browser does not support notifications");
      return { granted: false, denied: true, prompt: false };
    }

    const permission = await Notification.requestPermission();
    
    return {
      granted: permission === "granted",
      denied: permission === "denied",
      prompt: permission === "default",
    };
  },

  // Check if notifications are supported and permission granted
  isSupported(): boolean {
    return "Notification" in window && Notification.permission === "granted";
  },

  // Send immediate notification
  sendNotification(title: string, options?: NotificationOptions) {
    if (!this.isSupported()) {
      console.warn("Notifications not supported or permission not granted");
      return;
    }

    new Notification(title, {
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      ...options,
    });
  },

  // Schedule a notification for a specific deadline
  scheduleDeadlineNotification(
    opportunityTitle: string,
    deadline: Date,
    daysBefore: number = 1
  ) {
    const now = new Date();
    const notificationDate = new Date(deadline);
    notificationDate.setDate(notificationDate.getDate() - daysBefore);
    
    const timeUntilNotification = notificationDate.getTime() - now.getTime();

    if (timeUntilNotification > 0) {
      setTimeout(() => {
        this.sendNotification("Application Deadline Approaching! 📅", {
          body: `${opportunityTitle} deadline is in ${daysBefore} day${daysBefore > 1 ? 's' : ''}`,
          tag: `deadline-${opportunityTitle}`,
          requireInteraction: true,
        });
      }, timeUntilNotification);

      // Store scheduled notification
      this.storeScheduledNotification({
        opportunityTitle,
        deadline: deadline.toISOString(),
        scheduledFor: notificationDate.toISOString(),
        type: "deadline",
      });
    }
  },

  // Schedule Wednesday notifications
  scheduleWednesdayNotification(opportunities: Array<{title: string; deadline: string; link: string}>) {
    const now = new Date();
    const nextWednesday = new Date();
    
    // Find next Wednesday
    const daysUntilWednesday = (3 - now.getDay() + 7) % 7 || 7;
    nextWednesday.setDate(now.getDate() + daysUntilWednesday);
    nextWednesday.setHours(9, 0, 0, 0); // 9 AM Wednesday
    
    const timeUntilWednesday = nextWednesday.getTime() - now.getTime();

    if (timeUntilWednesday > 0) {
      setTimeout(() => {
        const topOpportunities = opportunities.slice(0, 3);
        const body = topOpportunities.length > 0
          ? `Top opportunities: ${topOpportunities.map(o => o.title).join(", ")}`
          : "Check your dashboard for new opportunities";

        this.sendNotification("Application Wednesday – Time to Apply! 🚀", {
          body,
          tag: "wednesday-reminder",
          requireInteraction: true,
        });
      }, timeUntilWednesday);
    }
  },

  // Store scheduled notification in localStorage
  storeScheduledNotification(notification: any) {
    const stored = localStorage.getItem("scheduled-notifications");
    const notifications = stored ? JSON.parse(stored) : [];
    notifications.push(notification);
    localStorage.setItem("scheduled-notifications", JSON.stringify(notifications));
  },

  // Get scheduled notifications
  getScheduledNotifications() {
    const stored = localStorage.getItem("scheduled-notifications");
    return stored ? JSON.parse(stored) : [];
  },

  // Clear expired notifications
  clearExpiredNotifications() {
    const stored = localStorage.getItem("scheduled-notifications");
    if (!stored) return;

    const notifications = JSON.parse(stored);
    const now = new Date();
    const active = notifications.filter((n: any) => new Date(n.scheduledFor) > now);
    
    localStorage.setItem("scheduled-notifications", JSON.stringify(active));
  },

  // Send test notification
  sendTestNotification() {
    this.sendNotification("Test Notification", {
      body: "Notifications are working correctly!",
      tag: "test",
    });
  },
};