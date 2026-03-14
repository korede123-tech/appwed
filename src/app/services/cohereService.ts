import { Opportunity } from "../types";

export interface OpportunityAnalysis extends Opportunity {
  summary: string;
  matchReasons: string[];
  ineligibleReasons?: string[];
  requirements: string[];
  matchScore: number;
  location: string;
  organization: string;
  type?: string;
  duration?: string;
  funding?: string;
  applicationUrl?: string;
}

interface CohereResponse {
  text?: string;
  message?: { content?: Array<{ text?: string }> };
  generations?: Array<{ text?: string }>;
}

const COHERE_API_KEY = import.meta.env.VITE_COHERE_API_KEY;
const COHERE_MODEL = "command-r-plus";
const JINA_PROXY = "https://r.jina.ai/"; // readable HTML proxy with permissive CORS

async function fetchPageText(url: string): Promise<string> {
  try {
    const proxiedUrl = `${JINA_PROXY}${url}`;
    const res = await fetch(proxiedUrl, { headers: { Accept: "text/plain" } });
    if (!res.ok) throw new Error(`Proxy fetch failed: ${res.status}`);
    const text = await res.text();
    return text.slice(0, 16000); // keep prompt small for latency and cost
  } catch (error) {
    console.warn("Page fetch failed, falling back to URL-only context", error);
    return `Only the URL was provided. Use common sense and return best-effort details for ${url}.`;
  }
}

function extractText(response: CohereResponse): string | undefined {
  if (response.text) return response.text;
  if (response.message?.content?.[0]?.text) return response.message.content[0].text;
  if (response.generations?.[0]?.text) return response.generations[0].text;
  return undefined;
}

async function callCohere(prompt: string) {
  if (!COHERE_API_KEY) {
    throw new Error("Missing VITE_COHERE_API_KEY env var");
  }

  const res = await fetch("https://api.cohere.com/v1/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${COHERE_API_KEY}`,
      "X-Client-Name": "application-wednesday",
    },
    body: JSON.stringify({
      model: COHERE_MODEL,
      message: prompt,
      temperature: 0.2,
      max_tokens: 600,
      response_format: { type: "json_object" },
    }),
  });

  if (!res.ok) {
    const errorBody = await res.text();
    throw new Error(`Cohere error ${res.status}: ${errorBody}`);
  }

  const data = (await res.json()) as CohereResponse;
  const text = extractText(data);
  if (!text) throw new Error("Cohere returned no text");
  return text;
}

export async function analyzeOpportunity(url: string): Promise<OpportunityAnalysis> {
  const pageText = await fetchPageText(url);

  const prompt = `You are an expert grants and fellowships analyst.\n` +
    `Given the opportunity page content below, extract structured data strictly as JSON with keys: ` +
    `{title, organization, deadline_iso, location, summary, requirements (array), match_reasons (array), type, duration, funding, application_url}.\n` +
    `Deadline should be ISO date string (YYYY-MM-DD) if you can find one, else null.\n` +
    `Match reasons should be written for a creative technologist profile (XR, AI, web, art-tech).\n` +
    `Return only JSON and keep strings concise.\n\n` +
    `URL: ${url}\n` +
    `PAGE CONTENT (truncated):\n${pageText}`;

  const raw = await callCohere(prompt);
  let parsed: any;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    console.warn("Failed to parse Cohere JSON, returning fallback", error, raw);
    throw new Error("Cohere response was not valid JSON");
  }

  const deadline = parsed.deadline_iso ? new Date(parsed.deadline_iso) : null;

  return {
    id: Date.now(),
    title: parsed.title || "Untitled Opportunity",
    organization: parsed.organization || "",
    location: parsed.location || "Remote",
    deadline: deadline ? deadline.toISOString() : null,
    summary: parsed.summary || "",
    requirements: parsed.requirements || [],
    matchReasons: parsed.match_reasons || [],
    ineligibleReasons: parsed.ineligible_reasons || parsed.gaps || [],
    matchScore: parsed.match_score || 90,
    type: parsed.type,
    duration: parsed.duration,
    funding: parsed.funding,
    applicationUrl: parsed.application_url || url,
    status: "saved",
  };
}
