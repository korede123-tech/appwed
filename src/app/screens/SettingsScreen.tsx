import { MobileContainer } from "../components/MobileContainer";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Switch } from "../components/ui/switch";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Bell, BellRing, Calendar, Sparkles, CheckCircle2, XCircle } from "lucide-react";
import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { notificationService } from "../services/notificationService";

export function SettingsScreen() {
  const navigate = useNavigate();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [wednesdayReminders, setWednesdayReminders] = useState(true);
  const [deadlineReminders, setDeadlineReminders] = useState(true);
  const [autoDiscovery, setAutoDiscovery] = useState(true);
  const [permissionGranted, setPermissionGranted] = useState(false);

  useEffect(() => {
    // Check notification permission on mount
    const checkPermission = () => {
      if ("Notification" in window) {
        setPermissionGranted(Notification.permission === "granted");
        setNotificationsEnabled(Notification.permission === "granted");
      }
    };
    
    checkPermission();
    
    // Load settings from localStorage
    const settings = localStorage.getItem("app-settings");
    if (settings) {
      const parsed = JSON.parse(settings);
      setWednesdayReminders(parsed.wednesdayReminders ?? true);
      setDeadlineReminders(parsed.deadlineReminders ?? true);
      setAutoDiscovery(parsed.autoDiscovery ?? true);
    }
  }, []);

  const handleRequestPermission = async () => {
    const result = await notificationService.requestPermission();
    setPermissionGranted(result.granted);
    setNotificationsEnabled(result.granted);
    
    if (result.granted) {
      notificationService.sendTestNotification();
    }
  };

  const handleToggleNotifications = async () => {
    if (!permissionGranted) {
      await handleRequestPermission();
    } else {
      setNotificationsEnabled(!notificationsEnabled);
    }
  };

  const saveSettings = () => {
    const settings = {
      wednesdayReminders,
      deadlineReminders,
      autoDiscovery,
    };
    localStorage.setItem("app-settings", JSON.stringify(settings));
  };

  useEffect(() => {
    saveSettings();
  }, [wednesdayReminders, deadlineReminders, autoDiscovery]);

  return (
    <MobileContainer>
      <div className="h-full flex flex-col bg-background">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary to-accent text-white px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-2xl mb-1">Settings</h2>
              <p className="text-sm text-white/80">Manage notifications & preferences</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-6 pb-20">
          {/* Notification Permission */}
          <Card className="p-6 mb-6 bg-card">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${permissionGranted ? 'bg-accent/20' : 'bg-muted'}`}>
                {permissionGranted ? (
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                ) : (
                  <XCircle className="w-6 h-6 text-muted-foreground" />
                )}
              </div>
              
              <div className="flex-1">
                <h3 className="font-medium mb-1">Notification Permission</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {permissionGranted 
                    ? "Notifications are enabled. You'll receive deadline reminders and weekly updates."
                    : "Enable notifications to get deadline reminders and weekly Wednesday alerts."}
                </p>
                
                {!permissionGranted && (
                  <Button
                    onClick={handleRequestPermission}
                    className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
                  >
                    <Bell className="w-4 h-4 mr-2" />
                    Enable Notifications
                  </Button>
                )}

                {permissionGranted && (
                  <Badge variant="secondary" className="bg-accent/20 text-accent border-0">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Enabled
                  </Badge>
                )}
              </div>
            </div>
          </Card>

          {/* Wednesday Reminders */}
          <Card className="p-6 mb-4 bg-card">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="p-3 rounded-xl bg-accent/20">
                  <Calendar className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium mb-1">Wednesday Reminders</h3>
                  <p className="text-sm text-muted-foreground">
                    Get notified every Wednesday at 9 AM with top 3 recommended opportunities
                  </p>
                </div>
              </div>
              <Switch
                checked={wednesdayReminders && permissionGranted}
                onCheckedChange={setWednesdayReminders}
                disabled={!permissionGranted}
              />
            </div>
          </Card>

          {/* Deadline Reminders */}
          <Card className="p-6 mb-4 bg-card">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="p-3 rounded-xl bg-accent/20">
                  <BellRing className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium mb-1">Deadline Reminders</h3>
                  <p className="text-sm text-muted-foreground">
                    Receive notifications 1 day before application deadlines
                  </p>
                </div>
              </div>
              <Switch
                checked={deadlineReminders && permissionGranted}
                onCheckedChange={setDeadlineReminders}
                disabled={!permissionGranted}
              />
            </div>
          </Card>

          {/* Auto-Discovery */}
          <Card className="p-6 mb-4 bg-card">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="p-3 rounded-xl bg-accent/20">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium mb-1">AI Auto-Discovery</h3>
                  <p className="text-sm text-muted-foreground">
                    Automatically search the internet for relevant opportunities based on your profile
                  </p>
                </div>
              </div>
              <Switch
                checked={autoDiscovery}
                onCheckedChange={setAutoDiscovery}
              />
            </div>
          </Card>

          {/* Info Card */}
          <Card className="p-6 bg-gradient-to-br from-accent/10 to-primary/10 border-accent/20">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-accent mb-2">How It Works</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>AI searches for tech-art residencies, XR fellowships, and creative technology grants</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Notifications sent 1 day before deadlines for saved opportunities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Weekly Wednesday notifications with top 3 matches for that week</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Reminders continue until you mark applications as submitted</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Test Notification Button */}
          {permissionGranted && (
            <div className="mt-6">
              <Button
                onClick={() => notificationService.sendTestNotification()}
                variant="outline"
                className="w-full"
              >
                <Bell className="w-4 h-4 mr-2" />
                Send Test Notification
              </Button>
            </div>
          )}
        </div>

        <BottomNav />
      </div>
    </MobileContainer>
  );
}
