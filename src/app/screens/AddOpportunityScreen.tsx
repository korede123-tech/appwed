import { MobileContainer } from "../components/MobileContainer";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Link as LinkIcon, Sparkles, Calendar, MapPin, Building2, CheckCircle2, Loader2, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";
import { analyzeOpportunity, OpportunityAnalysis } from "../services/cohereService";

export function AddOpportunityScreen() {
  const navigate = useNavigate();
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [scrapedData, setScrapedData] = useState<OpportunityAnalysis | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [progressNote, setProgressNote] = useState<string | null>(null);

  const formatDate = (iso?: string | null) => {
    if (!iso) return "TBD";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "TBD";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const buildMockData = (): OpportunityAnalysis => ({
    id: Date.now(),
    title: "Eyebeam Annual Fellowship 2026",
    organization: "Eyebeam",
    deadline: new Date("2026-04-15").toISOString(),
    location: "Brooklyn, New York",
    type: "Fellowship",
    duration: "12 months",
    funding: "$25,000 stipend",
    requirements: [
      "Artists and technologists working at the intersection of art and technology",
      "Strong portfolio demonstrating innovative use of technology in creative practice",
      "Commitment to social impact and critical engagement with technology",
      "Based in or willing to relocate to NYC metro area"
    ],
    summary: "Eyebeam's Annual Fellowship supports artists and technologists creating work that challenges technology's role in society. Fellows receive studio space, a stipend, and access to technical support.",
    applicationUrl: url || "https://eyebeam.org/fellowship",
    matchReasons: [
      "Strong alignment with XR and spatial computing expertise",
      "Art+tech focus matches your creative technology background",
      "NYC location accessible from Lagos with visa support",
      "Previous residency experience strengthens application"
    ],
    matchScore: 94,
    status: "saved",
  });

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisComplete(false);
    setAnalysisError(null);
    setProgressNote("Fetching page content and calling Cohere...");

    try {
      const result = await analyzeOpportunity(url);
      setScrapedData(result);
      setAnalysisComplete(true);
    } catch (error) {
      console.error(error);
      const message = error instanceof Error ? error.message : "Unable to analyze this link right now.";
      setAnalysisError(message);
      const fallback = buildMockData();
      setScrapedData(fallback);
      setAnalysisComplete(true);
    } finally {
      setProgressNote(null);
      setIsAnalyzing(false);
    }
  };

  const handleSaveOpportunity = () => {
    if (!scrapedData) return;
    // Save to localStorage or state management
    const existingOpportunities = localStorage.getItem("opportunities");
    const opportunities = existingOpportunities ? JSON.parse(existingOpportunities) : [];
    
    const newOpportunity = {
      ...scrapedData,
      status: "saved",
      addedAt: new Date().toISOString(),
      submitted: false,
    };

    opportunities.push(newOpportunity);
    localStorage.setItem("opportunities", JSON.stringify(opportunities));

    // Navigate to AI analysis screen
    navigate("/ai-analysis", { state: { opportunity: newOpportunity } });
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
              <h2 className="text-2xl mb-1">Add Opportunity</h2>
              <p className="text-sm text-white/80">Paste a link to auto-extract details</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-6 pb-20">
          {!analysisComplete ? (
            <Card className="p-6 bg-card">
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <LinkIcon className="w-5 h-5 text-accent" />
                  <h3 className="text-lg">Opportunity URL</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Paste a link to any residency, fellowship, grant, or research program. Our AI will visit the page, extract all details, and analyze your eligibility.
                </p>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="url">URL</Label>
                    <Input
                      id="url"
                      type="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://eyebeam.org/fellowship"
                      className="bg-input-background h-12"
                      disabled={isAnalyzing}
                    />
                  </div>

                  <Button
                    onClick={runAnalysis}
                    disabled={!url || isAnalyzing}
                    className="w-full h-12 bg-gradient-to-r from-primary to-accent hover:opacity-90"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        AI Analyzing & Extracting Data...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 mr-2" />
                        Analyze with AI
                      </>
                    )}
                  </Button>
                </div>

                {isAnalyzing && (
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                      <span>{progressNote || "Calling Cohere to extract details..."}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                      <span>Summarizing requirements and eligibility...</span>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ) : (
            <div className="space-y-4">
              {analysisError && (
                <Card className="p-4 bg-destructive/10 border-destructive/30">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
                    <div>
                      <h4 className="font-medium text-destructive mb-1">Using fallback data</h4>
                      <p className="text-sm text-muted-foreground">
                        {analysisError}. Showing a sample analysis so you can keep moving.
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              {/* Success Message */}
              <Card className="p-4 bg-gradient-to-br from-accent/20 to-primary/20 border-accent/30">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-accent mb-1">Analysis Complete!</h4>
                    <p className="text-sm text-muted-foreground">
                      Successfully extracted all opportunity details
                    </p>
                  </div>
                </div>
              </Card>

              {/* Match Score */}
              <Card className="p-6 bg-gradient-to-br from-accent/10 to-primary/10 border-accent/20">
                <div className="text-center mb-4">
                  <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                    {scrapedData.matchScore ?? 90}%
                  </div>
                  <p className="text-sm text-muted-foreground">Eligibility Match Score</p>
                </div>

                <div className="flex flex-wrap gap-2 justify-center">
                  {scrapedData.location && (
                    <Badge variant="secondary" className="bg-accent/20 text-accent border-0">
                      {scrapedData.location}
                    </Badge>
                  )}
                  {scrapedData.type && (
                    <Badge variant="secondary" className="bg-primary/20 text-primary border-0">
                      {scrapedData.type}
                    </Badge>
                  )}
                  {scrapedData.duration && (
                    <Badge variant="secondary" className="bg-accent/10 text-accent border-0">
                      {scrapedData.duration}
                    </Badge>
                  )}
                  {scrapedData.funding && (
                    <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
                      {scrapedData.funding}
                    </Badge>
                  )}
                </div>
              </Card>

              {/* Extracted Details */}
              <Card className="p-6 bg-card">
                <h4 className="font-medium mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-accent" />
                  Extracted Details
                </h4>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl mb-2">{scrapedData.title}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground mb-3">
                      <Building2 className="w-4 h-4" />
                      <span className="text-sm">{scrapedData.organization}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent" />
                      <div>
                        <p className="text-xs text-muted-foreground">Deadline</p>
                        <p className="text-sm font-medium">{formatDate(scrapedData.deadline)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      <div>
                        <p className="text-xs text-muted-foreground">Location</p>
                        <p className="text-sm font-medium">{scrapedData.location}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Type</p>
                    <p className="text-sm">{scrapedData.type}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Duration</p>
                    <p className="text-sm">{scrapedData.duration}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Funding</p>
                    <p className="text-sm">{scrapedData.funding}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Summary</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {scrapedData.summary}
                    </p>
                  </div>

                  {scrapedData.applicationUrl && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Application Link</p>
                      <a 
                        href={scrapedData.applicationUrl} 
                        className="text-sm text-accent underline"
                        target="_blank" 
                        rel="noreferrer"
                      >
                        {scrapedData.applicationUrl}
                      </a>
                    </div>
                  )}
                </div>
              </Card>

              {/* Requirements */}
              <Card className="p-6 bg-card">
                <h4 className="font-medium mb-3">Requirements</h4>
                <ul className="space-y-2">
                  {(scrapedData.requirements || []).map((req: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Why You Match */}
              <Card className="p-6 bg-card border-accent/30">
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  Why You Match
                </h4>
                <ul className="space-y-3">
                  {(scrapedData.matchReasons || []).map((reason: string, index: number) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{reason}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Save Button */}
              <Button
                onClick={handleSaveOpportunity}
                className="w-full h-12 bg-gradient-to-r from-primary to-accent hover:opacity-90"
              >
                <CheckCircle2 className="w-5 h-5 mr-2" />
                Save to Tracker
              </Button>
            </div>
          )}
        </div>

        <BottomNav />
      </div>
    </MobileContainer>
  );
}
