import { RouterProvider } from "react-router";
import { router } from "./routes";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // Register service worker for push notifications
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/service-worker.js')
        .then((registration) => {
          console.log('Service Worker registered:', registration);
        })
        .catch((error) => {
          console.log('Service Worker registration failed:', error);
        });
    }

    // Schedule Wednesday notifications
    const scheduleWednesdayNotifications = () => {
      const settings = localStorage.getItem("app-settings");
      const wednesdayReminders = settings ? JSON.parse(settings).wednesdayReminders : true;
      
      if (wednesdayReminders && "Notification" in window && Notification.permission === "granted") {
        console.log("Wednesday notifications enabled");
      }
    };

    scheduleWednesdayNotifications();
  }, []);

  return <RouterProvider router={router} />;
}
