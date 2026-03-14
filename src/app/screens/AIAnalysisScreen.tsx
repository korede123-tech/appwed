import { MobileContainer } from "../components/MobileContainer";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { useNavigate, useLocation } from "react-router";
import { OpportunityAnalysis } from "../services/cohereService";
import { ArrowLeft, Calendar, MapPin, Building2, CheckCircle2, XCircle, Sparkles } from "lucide-react";

export function AIAnalysisScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const fallbackOpportunity: OpportunityAnalysis = {
    id: 0,
    title: "Meta Reality Labs Research Fellowship",
    organization: "Meta Reality Labs",
    deadline: new Date("2026-05-15").toISOString(),
    location: "Remote / Menlo Park, CA",
    matchScore: 97,
    requirements: [
      "Experience in XR, AR/VR, or spatial computing",
      "Strong portfolio of interactive projects",
      "Published work or public projects in creative tech",
      "Programming skills in Unity, Three.js, or WebXR",
    ],
    summary: "The Meta Reality Labs Research Fellowship supports emerging artists and technologists working at the intersection of XR and creative expression. Fellows collaborate with researchers on cutting-edge spatial computing projects.",
    eligibleReasons: [
      "Your XR development expertise (Unity XR, WebXR, A-Frame) strongly aligns",
      "Multiple WebAR music activation projects demonstrate relevant experience",
      "Spatial computing research interests match program focus",
      "Strong portfolio including Unseen Scars VR and XR Radiology Simulator",
      "Experience with generative systems and real-time applications",
    ],
    ineligibleReasons: [
      "Remote location may limit in-person collaboration opportunities",
    ],
  };
  const opportunity = ((location.state as any)?.opportunity || fallbackOpportunity) as OpportunityAnalysis & {
    eligibleReasons?: string[];
    ineligibleReasons?: string[];
  };

  const matchScore = opportunity.matchScore ?? 90;
  const requirements = opportunity.requirements || [];
  const eligibleReasons = (opportunity.matchReasons || opportunity.eligibleReasons || []) as string[];
  const ineligibleReasons = (opportunity.ineligibleReasons || []) as string[];

  const formatDate = (iso?: string | null) => {
    if (!iso) return "TBD";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "TBD";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const handleSave = () => {
    const stored = localStorage.getItem("opportunities");
    const opportunities = stored ? JSON.parse(stored) : [];
    const alreadySaved = opportunities.some(
      (opp: any) =>
        opp.title === opportunity.title &&
        opp.organization === opportunity.organization &&
        opp.deadline === opportunity.deadline
    );

    if (!alreadySaved) {
      opportunities.push({
        ...opportunity,
        status: opportunity.status || "saved",
        addedAt: new Date().toISOString(),
      });
      localStorage.setItem("opportunities", JSON.stringify(opportunities));
    }

    navigate("/tracker");
  };

  return (
    <MobileContainer>
      <div className="h-full flex flex-col bg-background">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary to-accent text-white px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-2xl mb-1">AI Analysis</h2>
              <p className="text-sm text-white/80">Eligibility assessment</p>
            </div>
          </div>

          {/* Match Score Banner */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-6">
            <div className="text-center">
              <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                {matchScore}%
              </div>
              <p className="text-white/90 mb-2">Eligibility Match Score</p>
              <Badge className="bg-white/20 text-white border-0">
                <Sparkles className="w-3 h-3 mr-1" />
                Excellent Match
              </Badge>
            </div>
          </Card>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-6 pb-24">
          {/* Opportunity Details */}
          <Card className="p-5 mb-4 bg-card">
            <h3 className="text-xl font-semibold mb-3">{opportunity.title}</h3>
            
            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">{opportunity.organization}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Deadline: {formatDate(opportunity.deadline)}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">{opportunity.location}</span>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h4 className="font-medium mb-2">Summary</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {opportunity.summary}
              </p>
            </div>
          </Card>

          {/* Requirements */}
          <Card className="p-5 mb-4 bg-card">
            <h4 className="font-medium mb-3">Application Requirements</h4>
            <ul className="space-y-2">
              {requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{req}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Why You're Eligible */}
          <Card className="p-5 mb-4 bg-card border-green-500/30">
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              Why You Match
            </h4>
            <ul className="space-y-3">
              {eligibleReasons.map((reason, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{reason}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Potential Gaps */}
          {ineligibleReasons.length > 0 && (
            <Card className="p-5 mb-4 bg-card border-amber-500/30">
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-amber-500" />
                Consider These Points
              </h4>
              <ul className="space-y-3">
                {ineligibleReasons.map((reason, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <XCircle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{reason}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              onClick={handleSave}
              className="w-full h-12 bg-accent hover:bg-accent/90"
            >
              Save Opportunity
            </Button>
            <Button 
              variant="outline"
              className="w-full h-12"
              onClick={() => navigate("/home")}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </MobileContainer>
  );
}
