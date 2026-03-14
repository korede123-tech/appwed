export interface Opportunity {
  id: number;
  title: string;
  organization: string;
  deadline: string | null;
  location: string;
  status?: string;
  matchScore?: number;
  applicationUrl?: string;
}
