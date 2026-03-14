import { MobileContainer } from "../components/MobileContainer";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Plus, Calendar, MapPin, TrendingUp, Sparkles, Bell, Settings, Zap, Clock } from "lucide-react";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { notificationService } from "../services/notificationService";

export function HomeScreen() {
  const navigate = useNavigate();
  const [daysUntilWednesday, setDaysUntilWednesday] = useState(0);
  const [autoDiscovering, setAutoDiscovering] = useState(false);

  useEffect(() => {
    // Calculate days until next Wednesday
    const calculateDaysUntilWednesday = () => {
      const today = new Date();
      const dayOfWeek = today.getDay();
      const daysUntil = dayOfWeek === 3 ? 0 : (3 - dayOfWeek + 7) % 7;
      setDaysUntilWednesday(daysUntil);
    };

    calculateDaysUntilWednesday();
    const interval = setInterval(calculateDaysUntilWednesday, 3600000); // Update every hour

    // Request notification permission if not already granted
    if ("Notification" in window && Notification.permission === "default") {
      setTimeout(() => {
        notificationService.requestPermission();
      }, 3000);
    }

    // Simulate auto-discovery
    const settings = localStorage.getItem("app-settings");
    const autoDiscovery = settings ? JSON.parse(settings).autoDiscovery : true;
    
    if (autoDiscovery) {
      setAutoDiscovering(true);
      setTimeout(() => setAutoDiscovering(false), 2000);
    }

    return () => clearInterval(interval);
  }, []);

  const upcomingDeadlines = [
    {
      id: 1,
      title: "NEW INC Arts & Tech Residency",
      organization: "NEW INC",
      deadline: "2026-03-28",
      daysLeft: 14,
      location: "New York, NY",
      matchScore: 95,
      submitted: false,
    },
    {
      id: 2,
      title: "Eyebeam XR Fellowship",
      organization: "Eyebeam",
      deadline: "2026-04-05",
      daysLeft: 22,
      location: "Brooklyn, NY",
      matchScore: 92,
      submitted: false,
    },
    {
      id: 3,
      title: "Mozilla Creative Media Award",
      organization: "Mozilla Foundation",
      deadline: "2026-03-21",
      daysLeft: 7,
      location: "Remote",
      matchScore: 88,
      submitted: true,
    },
  ];

  const recommendedOpportunities = [
    {
      id: 4,
      title: "Meta Reality Labs Research Fellowship",
      organization: "Meta Reality Labs",
      deadline: "2026-05-15",
      location: "Remote / Menlo Park, CA",
      matchScore: 97,
      isNew: true,
    },
    {
      id: 5,
      title: "Pioneer Works Tech Residency",
      organization: "Pioneer Works",
      deadline: "2026-04-30",
      location: "Brooklyn, NY",
      matchScore: 94,
      isNew: true,
    },
  ];

  const handleMarkAsSubmitted = (opportunityId: number) => {
    // In a real app, this would update the backend
    console.log(`Marked opportunity ${opportunityId} as submitted`);
  };

  return (
    <MobileContainer>
      <div className="h-full flex flex-col bg-background">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary to-accent text-white px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl mb-1">Application Wednesday</h2>
              <p className="text-sm text-white/80">Your AI opportunity tracker</p>
            </div>
            <button
              onClick={() => navigate("/settings")}
              className="p-2.5 hover:bg-white/10 rounded-xl transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>

          {/* Wednesday Countdown */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-white/20">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/80 mb-1">Next Application Wednesday</p>
                  <p className="text-2xl font-bold">
                    {daysUntilWednesday === 0 
                      ? "Today!" 
                      : `${daysUntilWednesday} day${daysUntilWednesday > 1 ? 's' : ''}`}
                  </p>
                </div>
              </div>
              <Bell className="w-6 h-6 text-white/60" />
            </div>
          </Card>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-6 pb-24">
          {/* Auto-Discovery Status */}
          {autoDiscovering && (
            <Card className="p-4 mb-6 bg-gradient-to-br from-accent/20 to-primary/20 border-accent/30">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-accent animate-pulse" />
                <div>
                  <h4 className="font-medium text-accent mb-1">AI Discovering Opportunities</h4>
                  <p className="text-sm text-muted-foreground">
                    Scanning tech-art residencies, XR fellowships, and creative grants...
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Upcoming Deadlines */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent" />
                <h3 className="text-lg">Upcoming Deadlines</h3>
              </div>
              <Badge variant="secondary" className="bg-accent/20 text-accent border-0">
                {upcomingDeadlines.filter(o => !o.submitted).length} active
              </Badge>
            </div>

            <div className="space-y-3">
              {upcomingDeadlines.map((opp) => (
                <Card key={opp.id} className="p-4 bg-card hover:shadow-lg transition-all border-l-4 border-l-accent">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{opp.title}</h4>
                        {opp.submitted && (
                          <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-0 text-xs">
                            Submitted
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{opp.organization}</p>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className="bg-gradient-to-r from-accent/20 to-primary/20 text-accent border-0 ml-2"
                    >
                      {opp.matchScore}%
                    </Badge>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-accent" />
                      <span className="text-muted-foreground">
                        {new Date(opp.deadline).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                      <Badge 
                        variant="secondary" 
                        className={`ml-auto ${
                          opp.daysLeft <= 7 
                            ? 'bg-destructive/20 text-destructive' 
                            : 'bg-accent/20 text-accent'
                        } border-0`}
                      >
                        {opp.daysLeft} days left
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{opp.location}</span>
                    </div>
                  </div>

                  {!opp.submitted && (
                    <Button 
                      onClick={() => handleMarkAsSubmitted(opp.id)}
                      variant="outline"
                      className="w-full"
                      size="sm"
                    >
                      Mark as Submitted
                    </Button>
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* AI Recommended */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-accent" />
              <h3 className="text-lg">AI Recommended for You</h3>
            </div>

            <div className="space-y-3">
              {recommendedOpportunities.map((opp) => (
                <Card key={opp.id} className="p-4 bg-card border-accent/20 hover:border-accent/40 transition-all">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{opp.title}</h4>
                        {opp.isNew && (
                          <Badge className="bg-gradient-to-r from-accent to-primary text-white border-0 text-xs">
                            <Zap className="w-3 h-3 mr-1" />
                            New
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{opp.organization}</p>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className="bg-gradient-to-r from-accent/20 to-primary/20 text-accent border-0 ml-2"
                    >
                      {opp.matchScore}%
                    </Badge>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(opp.deadline).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{opp.location}</span>
                    </div>
                  </div>

                  <Button 
                    onClick={() => navigate("/ai-analysis")}
                    className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
                    size="sm"
                  >
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Analysis
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* FAB */}
        <button
          onClick={() => navigate("/add-opportunity")}
          className="fixed bottom-20 right-6 w-14 h-14 bg-gradient-to-r from-primary to-accent rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all hover:scale-105 active:scale-95"
        >
          <Plus className="w-6 h-6 text-white" />
        </button>

        <BottomNav />
      </div>
    </MobileContainer>
  );
}
