import { MobileContainer } from "../components/MobileContainer";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Calendar, MapPin } from "lucide-react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { useEffect, useState } from "react";
import { Opportunity } from "../types";

const ItemTypes = {
  CARD: "card",
};

type TrackedOpportunity = Opportunity & { status: string };

const formatDeadline = (deadline: string | null) => {
  if (!deadline) return "TBD";
  const date = new Date(deadline);
  if (!Number.isNaN(date.getTime())) {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }
  return deadline;
};

function OpportunityCard({ opportunity }: { opportunity: TrackedOpportunity }) {
  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.CARD,
    item: { id: opportunity.id, status: opportunity.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div ref={drag as any} style={{ opacity: isDragging ? 0.5 : 1 }}>
      <Card className="p-3 bg-card mb-3 cursor-move active:cursor-grabbing">
        <h4 className="font-medium text-sm mb-1">{opportunity.title}</h4>
        <p className="text-xs text-muted-foreground mb-3">{opportunity.organization}</p>
        
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3" />
            <span>{formatDeadline(opportunity.deadline || null)}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" />
            <span>{opportunity.location}</span>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Column({ 
  title, 
  status, 
  opportunities, 
  onDrop, 
  color 
}: { 
  title: string;
  status: string;
  opportunities: TrackedOpportunity[];
  onDrop: (itemId: number, newStatus: string) => void;
  color: string;
}) {
  const [{ isOver }, drop] = useDrop({
    accept: ItemTypes.CARD,
    drop: (item: { id: number; status: string }) => {
      if (item.status !== status) {
        onDrop(item.id, status);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div 
      ref={drop as any}
      className={`flex-shrink-0 w-[280px] ${isOver ? 'bg-accent/5' : ''}`}
    >
      <div className="mb-3 flex items-center gap-2">
        <div className={`w-3 h-3 rounded-full ${color}`} />
        <h3 className="font-medium">{title}</h3>
        <Badge variant="secondary" className="ml-auto">
          {opportunities.length}
        </Badge>
      </div>
      
      <div className="space-y-2">
        {opportunities.map((opp) => (
          <OpportunityCard key={opp.id} opportunity={opp} />
        ))}
        
        {opportunities.length === 0 && (
          <div className="p-8 text-center text-sm text-muted-foreground border-2 border-dashed rounded-lg">
            Drop cards here
          </div>
        )}
      </div>
    </div>
  );
}

export function TrackerScreen() {
  const seedOpportunities: TrackedOpportunity[] = [
    {
      id: 1,
      title: "NEW INC Arts & Tech Residency",
      organization: "NEW INC",
      deadline: "2026-03-28",
      location: "New York, NY",
      status: "saved",
    },
    {
      id: 2,
      title: "Eyebeam XR Fellowship",
      organization: "Eyebeam",
      deadline: "2026-04-05",
      location: "Brooklyn, NY",
      status: "preparing",
    },
    {
      id: 3,
      title: "Mozilla Creative Media Award",
      organization: "Mozilla Foundation",
      deadline: "2026-03-21",
      location: "Remote",
      status: "preparing",
    },
    {
      id: 4,
      title: "Meta Reality Labs Research Fellowship",
      organization: "Meta Reality Labs",
      deadline: "2026-05-15",
      location: "Remote",
      status: "applied",
    },
    {
      id: 5,
      title: "Ars Electronica Residency",
      organization: "Ars Electronica",
      deadline: "2026-02-28",
      location: "Linz, Austria",
      status: "accepted",
    },
  ];

  const [opportunities, setOpportunities] = useState<TrackedOpportunity[]>(() => {
    const saved = localStorage.getItem("opportunities");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) {
          return parsed.map((opp: any) => ({
            ...opp,
            status: opp.status || "saved",
          })) as TrackedOpportunity[];
        }
      } catch (error) {
        console.warn("Unable to parse saved opportunities", error);
      }
    }
    return seedOpportunities;
  });

  useEffect(() => {
    localStorage.setItem("opportunities", JSON.stringify(opportunities));
  }, [opportunities]);

  const handleDrop = (itemId: number, newStatus: string) => {
    setOpportunities(prevOpps =>
      prevOpps.map(opp =>
        opp.id === itemId ? { ...opp, status: newStatus } : opp
      )
    );
  };

  const columns = [
    { title: "Saved", status: "saved", color: "bg-blue-500" },
    { title: "Preparing", status: "preparing", color: "bg-amber-500" },
    { title: "Applied", status: "applied", color: "bg-purple-500" },
    { title: "Accepted", status: "accepted", color: "bg-green-500" },
    { title: "Rejected", status: "rejected", color: "bg-red-500" },
  ];

  return (
    <DndProvider backend={HTML5Backend}>
      <MobileContainer>
        <div className="h-full flex flex-col bg-background">
          {/* Header */}
          <div className="bg-gradient-to-br from-primary via-primary to-accent text-white px-4 py-6">
            <h2 className="text-2xl mb-1">Application Tracker</h2>
            <p className="text-sm text-white/80">Drag cards to update status</p>
          </div>

          {/* Kanban Board */}
          <div className="flex-1 overflow-x-auto overflow-y-hidden pb-20">
            <div className="flex gap-4 p-4 min-w-max">
              {columns.map((column) => (
                <Column
                  key={column.status}
                  title={column.title}
                  status={column.status}
                  opportunities={opportunities.filter(opp => opp.status === column.status)}
                  onDrop={handleDrop}
                  color={column.color}
                />
              ))}
            </div>
          </div>

          <BottomNav />
        </div>
      </MobileContainer>
    </DndProvider>
  );
}
