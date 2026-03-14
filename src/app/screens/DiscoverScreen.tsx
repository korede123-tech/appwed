import { MobileContainer } from "../components/MobileContainer";
import { BottomNav } from "../components/BottomNav";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { useNavigate } from "react-router";
import { Search, SlidersHorizontal, MapPin, Calendar, Sparkles, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";

export function DiscoverScreen() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isDiscovering, setIsDiscovering] = useState(false);

  useEffect(() => {
    // Simulate AI discovery on mount
    setIsDiscovering(true);
    setTimeout(() => setIsDiscovering(false), 1500);
  }, []);

  const opportunities = [
    {
      id: 1,
      title: "Ars Electronica Futurelab Artist Residency",
      organization: "Ars Electronica",
      category: "Residency",
      location: "Linz, Austria",
      deadline: "2026-05-15",
      matchScore: 96,
      isNew: true,
      discoveredBy: "AI",
    },
    {
      id: 2,
      title: "STUDIO for Creative Inquiry Fellowship",
      organization: "Carnegie Mellon University",
      category: "Fellowship",
      location: "Pittsburgh, PA",
      deadline: "2026-04-30",
      matchScore: 94,
      isNew: true,
      discoveredBy: "AI",
    },
    {
      id: 3,
      title: "Google AI Artist in Residence",
      organization: "Google Arts & Culture",
      category: "Residency",
      location: "Remote",
      deadline: "2026-06-01",
      matchScore: 93,
      isNew: false,
      discoveredBy: "AI",
    },
    {
      id: 4,
      title: "Eyebeam XR Research Residency",
      organization: "Eyebeam",
      category: "Residency",
      location: "Brooklyn, NY",
      deadline: "2026-04-15",
      matchScore: 92,
      isNew: false,
      discoveredBy: "AI",
    },
    {
      id: 5,
      title: "NEW INC Arts & Tech Fellowship",
      organization: "NEW INC",
      category: "Fellowship",
      location: "New York, NY",
      deadline: "2026-05-30",
      matchScore: 90,
      isNew: true,
      discoveredBy: "AI",
    },
    {
      id: 6,
      title: "Mozilla Creative Media Awards",
      organization: "Mozilla Foundation",
      category: "Grant",
      location: "Remote",
      deadline: "2026-04-20",
      matchScore: 88,
      isNew: false,
      discoveredBy: "AI",
    },
    {
      id: 7,
      title: "Autodesk Artist in Residence",
      organization: "Autodesk",
      category: "Residency",
      location: "San Francisco, CA",
      deadline: "2026-06-15",
      matchScore: 87,
      isNew: true,
      discoveredBy: "AI",
    },
  ];

  const categories = ["All", "Fellowship", "Residency", "Grant", "Job"];
  
  const filteredOpportunities = opportunities.filter(opp => 
    (selectedCategory === "All" || opp.category === selectedCategory) &&
    (isDiscovering || opp.discoveredBy === "AI")
  );

  return (
    <MobileContainer>
      <div className="h-full flex flex-col bg-background">
        {/* Header */}
        <div className="bg-primary text-white px-4 py-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6" />
            <h2 className="text-2xl">Discover</h2>
          </div>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
            <Input
              placeholder="Search opportunities..."
              className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/60 h-11"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="px-4 py-4 bg-card border-b">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-accent hover:bg-accent/90 whitespace-nowrap" : "whitespace-nowrap"}
              >
                {category}
              </Button>
            ))}
            <Button variant="outline" size="sm" className="whitespace-nowrap ml-auto">
              <SlidersHorizontal className="w-4 h-4 mr-1" />
              Filters
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-4 pb-20">
          <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingUp className="w-4 h-4" />
            <span>{filteredOpportunities.length} AI-recommended opportunities</span>
          </div>

          <div className="space-y-3">
            {filteredOpportunities.map((opp) => (
              <Card key={opp.id} className="p-4 bg-card hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{opp.title}</h4>
                      {opp.isNew && (
                        <Badge variant="secondary" className="bg-accent/10 text-accent border-0 text-xs">
                          New
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{opp.organization}</p>
                  </div>
                  <Badge className="bg-accent text-white border-0 ml-2">
                    {opp.matchScore}%
                  </Badge>
                </div>

                <div className="flex items-center gap-1 mb-2">
                  <Badge variant="outline" className="text-xs">
                    {opp.category}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{opp.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{opp.deadline}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    className="flex-1 bg-accent hover:bg-accent/90"
                    onClick={() => navigate("/ai-analysis")}
                  >
                    View Details
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="flex-1"
                  >
                    Save
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <BottomNav />
      </div>
    </MobileContainer>
  );
}