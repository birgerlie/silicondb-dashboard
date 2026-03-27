/**
 * SiliconDB API Client — typed wrapper for the REST API.
 * 
 * All methods return typed responses. Streaming methods return
 * AsyncIterator for real-time updates.
 */

const API_BASE = "/api/sdb";

export interface SearchResult {
  external_id: string;
  score: number;
  text: string;
  node_type: string;
  probability: number;
  metadata?: Record<string, string>;
}

export interface Document {
  external_id: string;
  text: string;
  node_type: string;
  probability: number;
  metadata?: Record<string, string>;
}

export interface Triple {
  subject: string;
  predicate: string;
  object_value: string;
  probability: number;
  external_id: string;
}

export interface GraphStats {
  vertex_count: number;
  edge_count: number;
  is_built: boolean;
}

export interface PageRankNode {
  external_id: string;
  score: number;
  node_type: string;
}

export interface Status {
  document_count: number;
  dimensions: number;
  has_embedder: boolean;
  graph: GraphStats;
}

export interface EpistemicBriefing {
  topic: string;
  summary?: string;
  anchors?: Array<{ external_id: string; text: string; score: number }>;
}

class SiliconDBClient {
  private base: string;

  constructor(baseUrl: string = API_BASE) {
    this.base = baseUrl;
  }

  private async get<T>(path: string, params?: Record<string, string>): Promise<T> {
    const url = new URL(`${this.base}${path}`, window.location.origin);
    if (params) Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`${res.status}: ${await res.text()}`);
    return res.json();
  }

  private async post<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(`${this.base}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`${res.status}: ${await res.text()}`);
    return res.json();
  }

  // Status
  async status(): Promise<Status> {
    return this.get("/status");
  }

  // Search
  async search(query: string, k = 10): Promise<{ results: SearchResult[] }> {
    return this.post("/search", { query, k });
  }

  // Documents
  async getDocument(externalId: string): Promise<Document> {
    return this.get(`/documents/${encodeURIComponent(externalId)}`);
  }

  // Triples
  async queryTriples(params: { subject?: string; predicate?: string; object?: string }): Promise<{ triples: Triple[] }> {
    return this.get("/triples", params as Record<string, string>);
  }

  async allPredicates(): Promise<string[]> {
    const res = await this.get<{ predicates: string[] }>("/triples/predicates");
    return res.predicates || [];
  }

  // Graph
  async graphStats(): Promise<GraphStats> {
    return this.get("/graph/stats");
  }

  async pagerank(k = 10): Promise<{ items: PageRankNode[] }> {
    return this.get("/graph/pagerank", { k: String(k) });
  }

  // Beliefs
  async briefing(topic: string): Promise<EpistemicBriefing> {
    return this.post("/briefing", { topic });
  }

  async contradictions(): Promise<{ contradictions: unknown[] }> {
    return this.post("/beliefs/contradictions", {});
  }

  // SSE streaming — returns EventSource for real-time updates
  subscribeEvents(onEvent: (event: unknown) => void): EventSource {
    const es = new EventSource(`${this.base}/stream/events`);
    es.onmessage = (e) => onEvent(JSON.parse(e.data));
    return es;
  }
}

export const sdb = new SiliconDBClient();
