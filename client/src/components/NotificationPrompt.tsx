import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, X } from "lucide-react";
import { requestNotificationPermission } from "@/lib/offlineCache";

export function NotificationPrompt() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if ("Notification" in window) {
      const dismissed = localStorage.getItem("notification_prompt_dismissed");
      if (!dismissed && Notification.permission === "default") {
        setTimeout(() => setShow(true), 5000);
      }
    }
  }, []);

  const handleEnable = () => {
    requestNotificationPermission();
    setShow(false);
    localStorage.setItem("notification_prompt_dismissed", "true");
  };

  const handleDismiss = () => {
    setShow(false);
    localStorage.setItem("notification_prompt_dismissed", "true");
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                <Bell className="h-4 w-4 text-primary" />
              </div>
              <CardTitle className="text-base">Enable Notifications</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 -mr-2 -mt-1"
              onClick={handleDismiss}
              data-testid="button-dismiss-notification"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <CardDescription>
            Stay updated on your tasks and deadlines with push notifications.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Button onClick={handleEnable} className="flex-1" data-testid="button-enable-notifications">
            Enable
          </Button>
          <Button variant="outline" onClick={handleDismiss} className="flex-1">
            Maybe Later
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
