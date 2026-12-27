"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ShieldAlert,
  Cpu,
  Terminal,
  ArrowUpRight,
  Send,
  Activity,
  RefreshCw,
  Play,
  CheckCircle2,
  Volume2,
  Brain,
} from "lucide-react";
import { WordReveal, ClipReveal } from "./ScrollReveal";

type LabMode = "iris-chat" | "cyber-lab" | "code-terminal" | "ml-experiment";

interface NetworkNode {
  id: string;
  label: string;
  role: string;
  x: number;
  y: number;
  telemetry: string;
  anomalyTelemetry: string;
}

const NET_NODES: NetworkNode[] = [
  {
    id: "gateway",
    label: "Ingress Edge",
    role: "Metadata Capture",
    x: 75,
    y: 120,
    telemetry: "Rate: 14 req/s · TLS valid · Baseline normal",
    anomalyTelemetry: "Burst spike: 88 req/s from 9 distinct peers [Simulated]",
  },
  {
    id: "correlator",
    label: "DuckDB Engine",
    role: "14-Table Correlator",
    x: 215,
    y: 65,
    telemetry: "TXID joins: 1.2ms · Schema strict · Clean",
    anomalyTelemetry: "Matched 4 TXIDs to off-hours IP burst window [Simulated]",
  },
  {
    id: "ml",
    label: "Isolation Forest",
    role: "Unsupervised ML",
    x: 215,
    y: 175,
    telemetry: "19 behavioral features · Risk Index: 18/100",
    anomalyTelemetry: "Deviation +3.4σ vs median · Risk Index: 84/100 [Simulated]",
  },
  {
    id: "ledger",
    label: "Wallet Cluster",
    role: "NetworkX Graph",
    x: 355,
    y: 120,
    telemetry: "Fan-out degree: 2 · Single cluster",
    anomalyTelemetry: "DBSCAN flagged 7-hop peel chain fan-out [Simulated]",
  },
];

const INVESTIGATION_EVENTS = [
  {
    step: "01 Capture",
    event: "Ingested simulated CSV/PCAP metadata burst (14 -> 88 req/s)",
  },
  {
    step: "02 Correlate",
    event: "DuckDB joined peer IPs to 4 unconfirmed TXIDs within 90s window",
  },
  {
    step: "03 Score",
    event: "Isolation Forest computed +3.4σ burst deviation (Risk: 84/100)",
  },
  {
    step: "04 Dossier",
    event: "Deterministic evidence summary exported without cloud calls",
  },
];

const ML_SAMPLES = {
  normal: {
    label: "Standard Peer",
    input: { ips: 2, burst: 1.1, fanout: 2 },
    score: 14,
    cluster: "Cluster #0 (Routine)",
    interpretation:
      "All 3 normalized behavioral metrics remain within 0.4σ of population median. Classified as routine peer behavior.",
  },
  burst: {
    label: "High-Frequency Relay",
    input: { ips: 11, burst: 3.4, fanout: 5 },
    score: 64,
    cluster: "Cluster #2 (Watchlist)",
    interpretation:
      "Distinct IP spread (11 vs median 2) and 3.4x burst rate push anomaly score into watchlist tier for analyst triage.",
  },
  peel: {
    label: "Peel-Chain Fan-Out",
    input: { ips: 16, burst: 4.5, fanout: 13 },
    score: 91,
    cluster: "Cluster #4 (Outlier)",
    interpretation:
      "Extreme fan-out (13 outputs) combined with multi-IP burst velocity triggers Isolation Forest outlier boundary.",
  },
} as const;

const LAB_CODE_SNIPPETS = {
  "memory-gate": {
    file: "iris/memory_gate.py",
    lines: [
      "def should_persist(utterance: str) -> bool:",
      "    cleaned = utterance.strip().lower()",
      "    if not cleaned or cleaned.endswith('?'):",
      "        return False",
      "    return any(k in cleaned for k in ('arch', 'built', 'prefer'))",
    ],
    runLog: [
      "$ pytest tests/test_memory_gate.py",
      "collected 6 items",
      "tests/test_memory_gate.py ...... [100%]",
      "✓ 6 passed in 0.14s · Simulated Lab Runner",
    ],
  },
  "forensic-check": {
    file: "sih26146/correlate.py",
    lines: [
      "def score_burst(ips: int, burst: float, fanout: int) -> int:",
      "    raw = (ips / 20) * 38 + (burst / 5) * 34 + (fanout / 15) * 28",
      "    return min(98, round(raw))",
    ],
    runLog: [
      "$ ruff check sih26146/ && pytest -q",
      "All checks passed!",
      "3 passed in 0.21s · Simulated Lab Runner",
    ],
  },
} as const;

const ASTAR_STEPS = [
  [0, 1, 2],
  [0, 1, 2, 6, 10],
  [0, 1, 2, 6, 10, 11, 15],
];

function generateSimulatedIrisReply(input: string): {
  reply: string;
  gate: string;
  namespace: "os" | "project" | "preference" | "identity" | "query";
} {
  const lower = input.toLowerCase();
  if (lower.includes("iris") || lower.includes("memory") || lower.includes("chromadb")) {
    return {
      gate: input.trim().endsWith("?") ? "QUERY ONLY (Cosine Retrieval)" : "PERSIST -> project",
      namespace: input.trim().endsWith("?") ? "query" : "project",
      reply:
        "IRIS uses faster-whisper for offline speech recognition, filters declarative facts into ChromaDB (all-MiniLM-L6-v2), and injects top matches into a bounded 20-turn Ollama phi3 context window.",
    };
  }
  if (lower.includes("sih") || lower.includes("bitcoin") || lower.includes("security")) {
    return {
      gate: "QUERY ONLY (Knowledge Lookup)",
      namespace: "project",
      reply:
        "SIH26146 correlates network IP/port metadata against Bitcoin ledger transactions inside an air-gapped DuckDB + NetworkX pipeline before scoring 19 behavioral features with Isolation Forest and DBSCAN.",
    };
  }
  if (lower.includes("arch") || lower.includes("linux") || lower.includes("hyprland")) {
    return {
      gate: "PERSIST -> os",
      namespace: "os",
      reply:
        "Stored OS context in `os` collection: Arch Linux + Hyprland workstation environment noted for local voice/CLI automation.",
    };
  }
  return {
    gate: input.trim().endsWith("?")
      ? "QUERY ONLY (No Persistence)"
      : "PERSIST -> preference",
    namespace: input.trim().endsWith("?") ? "query" : "preference",
    reply: `Simulated IRIS Demo received: "${input}". In production, local Piper ONNX synthesizes the reply offline without leaving the user's workstation.`,
  };
}

export function LabsSection({ standalone = false }: { standalone?: boolean }) {
  const [mode, setMode] = useState<LabMode>("iris-chat");

  // IRIS AI Assistant Demo
  const [irisInput, setIrisInput] = useState("How does IRIS store semantic memory?");
  const [voiceActive, setVoiceActive] = useState(false);
  const [activeNamespace, setActiveNamespace] = useState<string>("project");
  const [irisHistory, setIrisHistory] = useState<
    { role: "user" | "iris"; text: string; gate?: string }[]
  >([
    {
      role: "iris",
      gate: "Simulated Portfolio Demo",
      text: "Hello — I am a simulated IRIS assistant preview. Ask about IRIS memory, SIH26146 forensics, or Arch Linux.",
    },
  ]);

  // Cybersecurity Network Lab
  const [selectedNodeId, setSelectedNodeId] = useState<string>("correlator");
  const [anomalyActive, setAnomalyActive] = useState<boolean>(false);
  const [investigationStep, setInvestigationStep] = useState<number>(1);

  // Code & Terminal Lab
  const [snippetKey, setSnippetKey] =
    useState<keyof typeof LAB_CODE_SNIPPETS>("memory-gate");
  const [terminalRunKey, setTerminalRunKey] = useState<number>(0);

  // AI/ML Experiment
  const [mlSampleKey, setMlSampleKey] = useState<keyof typeof ML_SAMPLES>("burst");
  const [distinctIps, setDistinctIps] = useState(11);
  const [burstRatio, setBurstRatio] = useState(3.4);
  const [fanOut, setFanOut] = useState(5);

  // Interactive Small Experiments
  const [gesturePos, setGesturePos] = useState({ x: 50, y: 50 });
  const [astarStep, setAstarStep] = useState(1);

  const selectedNode =
    NET_NODES.find((n) => n.id === selectedNodeId) ?? NET_NODES[0];
  const activeSnippet = LAB_CODE_SNIPPETS[snippetKey];
  const activeMlSample = ML_SAMPLES[mlSampleKey];

  const selectMlSample = (key: keyof typeof ML_SAMPLES) => {
    setMlSampleKey(key);
    setDistinctIps(ML_SAMPLES[key].input.ips);
    setBurstRatio(ML_SAMPLES[key].input.burst);
    setFanOut(ML_SAMPLES[key].input.fanout);
  };

  const forensicResult = useMemo(() => {
    const score = Math.min(
      98,
      Math.round(
        (distinctIps / 20) * 38 + (burstRatio / 5) * 34 + (fanOut / 15) * 28
      )
    );
    const tier =
      score >= 68
        ? "High Anomaly Signal"
        : score >= 36
        ? "Moderate Watch"
        : "Baseline Normal";
    return { score, tier };
  }, [distinctIps, burstRatio, fanOut]);

  const sendIrisPrompt = (promptText?: string) => {
    const text = (promptText ?? irisInput).trim();
    if (!text) return;
    const { reply, gate, namespace } = generateSimulatedIrisReply(text);
    setActiveNamespace(namespace);
    setVoiceActive(true);
    setTimeout(() => setVoiceActive(false), 1200);
    setIrisHistory((prev) => [
      ...prev.slice(-3),
      { role: "user", text },
      { role: "iris", text: reply, gate },
    ]);
    if (!promptText) setIrisInput("");
  };

  const activePathSet = new Set(ASTAR_STEPS[astarStep]);

  return (
    <section
      id="labs"
      className="border-b border-[#DADADA] bg-[#FAFAFA] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#595959]">
              Labs &amp; Playground
            </p>
            <WordReveal
              text="Interactive AI, network forensics, ML & terminal experiments."
              as="h2"
              className="font-display mt-3 text-3xl font-bold text-[#111111] sm:text-4xl"
            />
            <p className="mt-3 text-base text-[#595959]">
              Explore working client-side demonstrations modeled on real systems—explicitly
              labeled as simulated portfolio demos.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Interactive lab demonstrations"
            className="flex flex-wrap gap-1.5 rounded-full border border-[#DADADA] bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "iris-chat"}
              onClick={() => setMode("iris-chat")}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors ${
                mode === "iris-chat"
                  ? "bg-[#111111] text-white"
                  : "text-[#595959] hover:text-[#111111]"
              }`}
            >
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>IRIS Assistant Demo</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "cyber-lab"}
              onClick={() => setMode("cyber-lab")}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors ${
                mode === "cyber-lab"
                  ? "bg-[#111111] text-white"
                  : "text-[#595959] hover:text-[#111111]"
              }`}
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cybersecurity Network Lab</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "code-terminal"}
              onClick={() => setMode("code-terminal")}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors ${
                mode === "code-terminal"
                  ? "bg-[#111111] text-white"
                  : "text-[#595959] hover:text-[#111111]"
              }`}
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Code &amp; Terminal</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "ml-experiment"}
              onClick={() => setMode("ml-experiment")}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors ${
                mode === "ml-experiment"
                  ? "bg-[#111111] text-white"
                  : "text-[#595959] hover:text-[#111111]"
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AI / ML Experiment</span>
            </button>
          </div>
        </div>

        {/* Interactive Lab Frame */}
        <ClipReveal className="mt-8">
          <div className="mono-card p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {mode === "iris-chat" && (
                <motion.div
                  key="iris-chat"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex rounded-full border border-[#111111] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#111111]">
                      Simulated Portfolio Demo · Not Live IRIS
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#111111]">
                      IRIS Voice &amp; Vector Memory Console
                    </h3>

                    {/* Voice Waveform + System Status + Memory Buckets */}
                    <div className="rounded-xl border border-[#DADADA] bg-[#FAFAFA] p-4 space-y-3">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1.5 text-[#111111]">
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Piper TTS / Whisper Sim</span>
                        </span>
                        <span className="text-[#595959]">
                          {voiceActive ? "Synthesizing..." : "Standby"}
                        </span>
                      </div>
                      <div className="flex h-6 items-end gap-1" aria-hidden="true">
                        {[0.35, 0.7, 0.5, 0.95, 0.6, 0.85, 0.4, 0.75, 0.5, 0.9, 0.45, 0.65].map(
                          (h, idx) => (
                            <motion.span
                              key={idx}
                              animate={{
                                scaleY: voiceActive ? [h * 0.4, h, h * 0.35] : 0.25,
                              }}
                              transition={{
                                duration: 0.45,
                                repeat: voiceActive ? Infinity : 0,
                                delay: idx * 0.04,
                              }}
                              style={{ transformOrigin: "bottom" }}
                              className="h-full flex-1 rounded-full bg-[#111111]"
                            />
                          )
                        )}
                      </div>

                      <div className="border-t border-[#DADADA] pt-2.5">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#595959]">
                          <Brain className="h-3 w-3" aria-hidden="true" />
                          <span>ChromaDB Namespaces</span>
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {["os", "project", "preference", "identity", "query"].map(
                            (ns) => (
                              <span
                                key={ns}
                                className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                                  activeNamespace === ns
                                    ? "border-[#111111] bg-[#111111] text-white"
                                    : "border-[#DADADA] bg-white text-[#595959]"
                                }`}
                              >
                                {ns}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {[
                        "How does IRIS store memory?",
                        "What stack runs SIH26146?",
                        "I prefer Arch Linux and Python",
                      ].map((sample) => (
                        <button
                          key={sample}
                          type="button"
                          onClick={() => sendIrisPrompt(sample)}
                          className="rounded-full border border-[#DADADA] bg-[#FAFAFA] px-3 py-1 font-mono text-[11px] text-[#111111] transition-colors hover:border-[#111111]"
                        >
                          {sample}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-[#DADADA] bg-[#FAFAFA] p-5 lg:col-span-7">
                    <div className="max-h-[260px] space-y-3 overflow-y-auto pr-1">
                      {irisHistory.map((msg, i) => (
                        <div
                          key={`${msg.role}-${i}`}
                          className={`rounded-xl border p-3 text-xs ${
                            msg.role === "user"
                              ? "ml-8 border-[#111111] bg-[#111111] text-white"
                              : "mr-4 border-[#DADADA] bg-white text-[#111111]"
                          }`}
                        >
                          {msg.gate && (
                            <div className="mb-1 font-mono text-[10px] text-[#595959]">
                              [{msg.gate}]
                            </div>
                          )}
                          <p className="leading-relaxed">{msg.text}</p>
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        sendIrisPrompt();
                      }}
                      className="mt-4 flex gap-2 border-t border-[#DADADA] pt-4"
                    >
                      <label htmlFor="lab-iris-input" className="sr-only">
                        Send a sample message to IRIS demo
                      </label>
                      <input
                        id="lab-iris-input"
                        type="text"
                        value={irisInput}
                        onChange={(e) => setIrisInput(e.target.value)}
                        placeholder="Ask IRIS or type a statement..."
                        className="min-h-[42px] flex-1 rounded-full border border-[#DADADA] bg-white px-4 text-xs text-[#111111] focus:border-[#111111]"
                      />
                      <button
                        type="submit"
                        className="inline-flex h-[42px] items-center gap-1.5 rounded-full bg-[#111111] px-4 text-xs font-semibold text-white hover:opacity-85"
                      >
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send</span>
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}

              {mode === "cyber-lab" && (
                <motion.div
                  key="cyber-lab"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex rounded-full border border-[#111111] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#111111]">
                      Simulated Forensic Telemetry
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#111111]">
                      Cross-Layer Network Investigation Lab
                    </h3>
                    <p className="text-sm leading-relaxed text-[#595959]">
                      Inspect pipeline nodes, trigger an anomaly sweep, or step through the
                      investigation workflow below.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setAnomalyActive((prev) => !prev);
                        setInvestigationStep((prev) => (prev === 3 ? 0 : 3));
                      }}
                      className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors ${
                        anomalyActive
                          ? "border-[#111111] bg-white text-[#111111]"
                          : "border-[#111111] bg-[#111111] text-white"
                      }`}
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {anomalyActive
                          ? "Reset to Baseline Traffic"
                          : "Simulate Anomaly Sweep"}
                      </span>
                    </button>

                    {/* Investigation Workflow Stepper */}
                    <div className="space-y-1.5 pt-2">
                      {INVESTIGATION_EVENTS.map((ev, idx) => (
                        <button
                          key={ev.step}
                          type="button"
                          onClick={() => setInvestigationStep(idx)}
                          className={`flex w-full items-start gap-2 rounded-lg border px-3 py-2 text-left font-mono text-[11px] transition-colors ${
                            investigationStep === idx
                              ? "border-[#111111] bg-[#111111] text-white"
                              : "border-[#DADADA] bg-[#FAFAFA] text-[#595959]"
                          }`}
                        >
                          <span className="shrink-0 font-bold">{ev.step}:</span>
                          <span>{ev.event}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#DADADA] bg-[#FAFAFA] p-5 lg:col-span-7">
                    <svg
                      viewBox="0 0 430 240"
                      className="h-auto w-full rounded-lg border border-[#DADADA] bg-white"
                      role="img"
                      aria-label="Simulated cross-layer network investigation graph"
                    >
                      {[
                        [NET_NODES[0], NET_NODES[1]],
                        [NET_NODES[0], NET_NODES[2]],
                        [NET_NODES[1], NET_NODES[3]],
                        [NET_NODES[2], NET_NODES[3]],
                      ].map(([from, to], idx) => (
                        <g key={idx}>
                          <line
                            x1={from.x}
                            y1={from.y}
                            x2={to.x}
                            y2={to.y}
                            stroke={anomalyActive ? "#111111" : "#BDBDBD"}
                            strokeWidth={anomalyActive ? "2" : "1.5"}
                            strokeDasharray={anomalyActive ? "5 4" : undefined}
                          />
                          <circle r="3" fill="#111111">
                            <animateMotion
                              dur={anomalyActive ? "1.1s" : "2.4s"}
                              repeatCount="indefinite"
                              path={`M${from.x},${from.y} L${to.x},${to.y}`}
                            />
                          </circle>
                        </g>
                      ))}

                      {NET_NODES.map((node) => {
                        const active = node.id === selectedNodeId;
                        return (
                          <g
                            key={node.id}
                            onClick={() => setSelectedNodeId(node.id)}
                            className="cursor-pointer"
                          >
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={active ? 26 : 22}
                              fill={active ? "#111111" : "#FFFFFF"}
                              stroke="#111111"
                              strokeWidth="1.5"
                            />
                            <text
                              x={node.x}
                              y={node.y + 38}
                              textAnchor="middle"
                              fontSize="10"
                              fontWeight="600"
                              fill="#111111"
                            >
                              {node.label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    <div className="mt-4 rounded-lg border border-[#DADADA] bg-white p-4">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="font-bold text-[#111111]">
                          {selectedNode.label} ({selectedNode.role})
                        </span>
                        <span className="text-[#595959]">
                          {anomalyActive ? "ANOMALY SWEEP" : "BASELINE"}
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-xs text-[#595959]">
                        {anomalyActive
                          ? selectedNode.anomalyTelemetry
                          : selectedNode.telemetry}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {mode === "code-terminal" && (
                <motion.div
                  key="code-terminal"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex rounded-full border border-[#111111] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#111111]">
                      Simulated Code &amp; Test Runner
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#111111]">
                      Inspect core module logic
                    </h3>
                    <p className="text-sm leading-relaxed text-[#595959]">
                      Switch between Python snippets from IRIS and SIH26146 and trigger a simulated
                      terminal verification pass.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setSnippetKey("memory-gate")}
                        className={`rounded-full border px-3.5 py-1.5 font-mono text-xs ${
                          snippetKey === "memory-gate"
                            ? "border-[#111111] bg-[#111111] text-white"
                            : "border-[#DADADA] bg-white text-[#111111]"
                        }`}
                      >
                        iris/memory_gate.py
                      </button>
                      <button
                        type="button"
                        onClick={() => setSnippetKey("forensic-check")}
                        className={`rounded-full border px-3.5 py-1.5 font-mono text-xs ${
                          snippetKey === "forensic-check"
                            ? "border-[#111111] bg-[#111111] text-white"
                            : "border-[#DADADA] bg-white text-[#111111]"
                        }`}
                      >
                        sih26146/correlate.py
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-xl border border-[#DADADA] bg-[#FAFAFA] p-5 lg:col-span-7">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#111111]">
                        {activeSnippet.file}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTerminalRunKey((k) => k + 1)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#111111] px-3.5 text-xs font-semibold text-white"
                      >
                        <Play className="h-3 w-3" aria-hidden="true" />
                        <span>Run Tests</span>
                      </button>
                    </div>

                    <pre
                      tabIndex={0}
                      aria-label={activeSnippet.file}
                      className="overflow-x-auto rounded-lg border border-[#DADADA] bg-white p-3.5 font-mono text-xs leading-relaxed text-[#111111]"
                    >
                      <code>{activeSnippet.lines.join("\n")}</code>
                    </pre>

                    <div
                      key={`${snippetKey}-${terminalRunKey}`}
                      className="rounded-lg bg-[#111111] p-3.5 font-mono text-[11px] text-white"
                    >
                      {activeSnippet.runLog.map((line, i) => (
                        <motion.div
                          key={line}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: i * 0.12 }}
                        >
                          {line}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {mode === "ml-experiment" && (
                <motion.div
                  key="ml-experiment"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-5 lg:col-span-6">
                    <div>
                      <span className="inline-flex rounded-full border border-[#111111] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#111111]">
                        Simulated ML Pipeline · Honest Sample Data
                      </span>
                      <h3 className="font-display mt-2 text-xl font-bold text-[#111111]">
                        Isolation Forest Behavioral Experiment
                      </h3>
                    </div>

                    {/* Input Profile Presets */}
                    <div className="flex flex-wrap gap-2">
                      {(Object.keys(ML_SAMPLES) as Array<keyof typeof ML_SAMPLES>).map(
                        (k) => (
                          <button
                            key={k}
                            type="button"
                            onClick={() => selectMlSample(k)}
                            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                              mlSampleKey === k
                                ? "border-[#111111] bg-[#111111] text-white"
                                : "border-[#DADADA] bg-white text-[#111111]"
                            }`}
                          >
                            {ML_SAMPLES[k].label}
                          </button>
                        )
                      )}
                    </div>

                    <div>
                      <div className="flex justify-between font-mono text-xs">
                        <label htmlFor="lab-ips" className="text-[#111111]">
                          Input 1 · Distinct Source IPs
                        </label>
                        <span className="text-[#595959]">{distinctIps}</span>
                      </div>
                      <input
                        id="lab-ips"
                        type="range"
                        min={1}
                        max={20}
                        value={distinctIps}
                        onChange={(e) => setDistinctIps(Number(e.target.value))}
                        className="mt-1.5 w-full accent-[#111111]"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-mono text-xs">
                        <label htmlFor="lab-burst" className="text-[#111111]">
                          Input 2 · Burst Velocity Multiplier
                        </label>
                        <span className="text-[#595959]">{burstRatio.toFixed(1)}x</span>
                      </div>
                      <input
                        id="lab-burst"
                        type="range"
                        min={0.5}
                        max={5}
                        step={0.1}
                        value={burstRatio}
                        onChange={(e) => setBurstRatio(Number(e.target.value))}
                        className="mt-1.5 w-full accent-[#111111]"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-mono text-xs">
                        <label htmlFor="lab-fanout" className="text-[#111111]">
                          Input 3 · Wallet Fan-Out Degree
                        </label>
                        <span className="text-[#595959]">{fanOut} outputs</span>
                      </div>
                      <input
                        id="lab-fanout"
                        type="range"
                        min={1}
                        max={15}
                        value={fanOut}
                        onChange={(e) => setFanOut(Number(e.target.value))}
                        className="mt-1.5 w-full accent-[#111111]"
                      />
                    </div>
                  </div>

                  {/* Processing -> Model Output -> Interpretation */}
                  <div className="flex flex-col justify-between space-y-4 rounded-xl border border-[#DADADA] bg-[#FAFAFA] p-6 lg:col-span-6">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase text-[#595959]">
                        Processing · Normalized Feature Vector
                      </span>
                      <div className="mt-2 space-y-2 font-mono text-[11px]">
                        {[
                          { label: "IP Entropy", val: Math.round((distinctIps / 20) * 100) },
                          { label: "Burst Ratio", val: Math.round((burstRatio / 5) * 100) },
                          { label: "Fan-Out", val: Math.round((fanOut / 15) * 100) },
                        ].map((bar) => (
                          <div key={bar.label} className="flex items-center gap-3">
                            <span className="w-24 text-[#595959]">{bar.label}</span>
                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#DADADA]">
                              <div
                                className="h-full bg-[#111111] transition-all duration-200"
                                style={{ width: `${bar.val}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-[#DADADA] pt-4">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#595959]">
                          Model Output ({activeMlSample.cluster})
                        </span>
                        <span className="rounded-full border border-[#111111] bg-white px-3 py-0.5 font-mono text-[11px] font-semibold text-[#111111]">
                          {forensicResult.tier}
                        </span>
                      </div>
                      <p className="font-display mt-2 text-4xl font-extrabold text-[#111111]">
                        {forensicResult.score}
                        <span className="text-base font-medium text-[#595959]"> / 100</span>
                      </p>
                    </div>

                    <div className="rounded-lg border border-[#DADADA] bg-white p-3.5 text-xs leading-relaxed text-[#595959]">
                      <span className="font-semibold text-[#111111]">Interpretation: </span>
                      {activeMlSample.interpretation}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ClipReveal>

        {/* Interactive Small Experiments */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <article className="mono-card p-6">
            <p className="font-mono text-[11px] text-[#595959]">
              Computer Vision · Interactive Pad
            </p>
            <h3 className="font-display mt-2 text-lg font-bold text-[#111111]">
              Air-Touch Wayland Gesture Demo
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#595959]">
              Move pointer inside the box to simulate MediaPipe landmark-to-Hyprland cursor mapping.
            </p>
            <div
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setGesturePos({
                  x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
                  y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
                });
              }}
              className="relative mt-4 h-24 overflow-hidden rounded-xl border border-[#DADADA] bg-[#FAFAFA]"
            >
              <div
                className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#111111] bg-white transition-all duration-75"
                style={{ left: `${gesturePos.x}%`, top: `${gesturePos.y}%` }}
              />
              <span className="pointer-events-none absolute right-2 bottom-1.5 font-mono text-[10px] text-[#595959]">
                x:{gesturePos.x}% y:{gesturePos.y}%
              </span>
            </div>
          </article>

          <article className="mono-card p-6">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] text-[#595959]">
                AI/ML Lab · A* Pathfinding
              </p>
              <button
                type="button"
                onClick={() => setAstarStep((s) => (s + 1) % ASTAR_STEPS.length)}
                className="rounded-full border border-[#DADADA] px-2.5 py-0.5 font-mono text-[10px] text-[#111111] hover:border-[#111111]"
              >
                Step
              </button>
            </div>
            <h3 className="font-display mt-2 text-lg font-bold text-[#111111]">
              Search Heuristic Visualizer
            </h3>
            <div className="mt-4 grid grid-cols-4 gap-1.5">
              {Array.from({ length: 16 }, (_, idx) => {
                const blocked = idx === 5 || idx === 9;
                const onPath = activePathSet.has(idx);
                return (
                  <div
                    key={idx}
                    className={`flex h-6 items-center justify-center rounded border font-mono text-[10px] transition-colors ${
                      blocked
                        ? "border-[#DADADA] bg-[#EAEAEA] text-[#595959]"
                        : onPath
                        ? "border-[#111111] bg-[#111111] text-white"
                        : "border-[#DADADA] bg-white text-[#595959]"
                    }`}
                  >
                    {idx === 0 ? "S" : idx === 15 ? "G" : blocked ? "×" : ""}
                  </div>
                );
              })}
            </div>
          </article>

          <article className="mono-card p-6">
            <p className="font-mono text-[11px] text-[#595959]">
              Cybersecurity · Audit Checklist
            </p>
            <h3 className="font-display mt-2 text-lg font-bold text-[#111111]">
              Defensive Engineering Gate
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-[#595959]">
              {[
                "Private file streaming outside web root",
                "Strict Zod / Pydantic input schemas",
                "Zero external CDNs on air-gap builds",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#111111]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {!standalone && (
          <div className="mt-10 flex justify-center">
            <Link href="/labs" className="btn-mono-outline group">
              <span>Open Full Labs Workspace</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
