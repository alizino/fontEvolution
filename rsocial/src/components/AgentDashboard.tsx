import React, { useState } from "react";

interface AgentStatus {
  role: string;
  status: "idle" | "running" | "done" | "error";
  output?: string;
}

const AGENT_LABELS: Record<string, string> = {
  "content-creator": "Content Creator",
  moderator: "Moderator",
  "engagement-analyst": "Engagement Analyst",
  "trend-watcher": "Trend Watcher",
  "reply-generator": "Reply Generator",
};

export default function AgentDashboard() {
  const [topic, setTopic] = useState("");
  const [agents, setAgents] = useState<AgentStatus[]>([
    { role: "trend-watcher", status: "idle" },
    { role: "content-creator", status: "idle" },
    { role: "moderator", status: "idle" },
    { role: "engagement-analyst", status: "idle" },
  ]);

  const runPipeline = async () => {
    if (!topic.trim()) return;

    // Mark all as running
    setAgents((prev) => prev.map((a) => ({ ...a, status: "running" as const })));

    try {
      const response = await fetch("/api/orchestrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const results = await response.json();

      setAgents(
        results.map((r: { role: string; output: string }) => ({
          role: r.role,
          status: "done" as const,
          output: r.output,
        }))
      );
    } catch {
      setAgents((prev) => prev.map((a) => ({ ...a, status: "error" as const })));
    }
  };

  return (
    <div className="agent-dashboard">
      <h2>Multi-Agent Pipeline</h2>

      <div className="agent-input">
        <input
          type="text"
          placeholder="Enter a topic..."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <button onClick={runPipeline} disabled={!topic.trim()}>
          Run Agents
        </button>
      </div>

      <div className="agent-grid">
        {agents.map((agent) => (
          <div key={agent.role} className={`agent-card agent-${agent.status}`}>
            <div className="agent-header">
              <span className="agent-name">{AGENT_LABELS[agent.role] || agent.role}</span>
              <span className={`agent-status-badge ${agent.status}`}>{agent.status}</span>
            </div>
            {agent.output && <div className="agent-output">{agent.output}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
