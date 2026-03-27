"use client";

import { useEffect, useState } from "react";
import { sdb, type Status } from "@/lib/silicondb";

export default function Home() {
  const [status, setStatus] = useState<Status | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const poll = async () => {
      try {
        const s = await sdb.status();
        setStatus(s);
        setError(null);
      } catch (e) {
        setError(String(e));
      }
    };
    poll();
    const interval = setInterval(poll, 5000);
    return () => clearInterval(interval);
  }, []);

  if (error) return <div className="text-red-400">Error: {error}</div>;
  if (!status) return <div className="text-zinc-500">Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Documents" value={status.document_count.toLocaleString()} />
        <StatCard label="Dimensions" value={String(status.dimensions)} />
        <StatCard label="Vertices" value={status.graph.vertex_count.toLocaleString()} />
        <StatCard label="Edges" value={status.graph.edge_count.toLocaleString()} />
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
      <div className="text-zinc-500 text-sm">{label}</div>
      <div className="text-2xl font-mono font-bold mt-1">{value}</div>
    </div>
  );
}
