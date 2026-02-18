import React, { useState } from "react";

const GAME_DATA = {
  "Valorant":         { low: 60,  medium: 120, high: 80,  ultra: 50  },
  "CS2":              { low: 80,  medium: 150, high: 100, ultra: 60  },
  "Fortnite":         { low: 50,  medium: 90,  high: 60,  ultra: 35  },
  "Apex Legends":     { low: 55,  medium: 100, high: 70,  ultra: 40  },
  "GTA V":            { low: 60,  medium: 90,  high: 55,  ultra: 30  },
  "Cyberpunk 2077":   { low: 40,  medium: 70,  high: 40,  ultra: 20  },
  "Minecraft":        { low: 120, medium: 200, high: 150, ultra: 100 },
  "PUBG":             { low: 50,  medium: 80,  high: 55,  ultra: 30  },
  "Call of Duty MW3": { low: 70,  medium: 120, high: 85,  ultra: 50  },
  "Elden Ring":       { low: 55,  medium: 80,  high: 55,  ultra: 35  },
  "Red Dead 2":       { low: 45,  medium: 70,  high: 45,  ultra: 25  },
  "Hogwarts Legacy":  { low: 50,  medium: 75,  high: 50,  ultra: 30  },
  "The Witcher 3":    { low: 80,  medium: 120, high: 80,  ultra: 50  },
  "FIFA 24":          { low: 100, medium: 150, high: 100, ultra: 70  },
};

const RAM_MULTIPLIER = { "4": 0.7, "8": 0.9, "16": 1.0, "32": 1.1 };

const RES_MULTIPLIER = {
  "1280x720":  1.4,
  "1920x1080": 1.0,
  "2560x1440": 0.65,
  "3840x2160": 0.35,
};

const GPU_TIERS = [
  { keywords: ["rtx 4090"], mult: 2.2 },
  { keywords: ["rtx 4080"], mult: 2.0 },
  { keywords: ["rtx 4070 ti"], mult: 1.85 },
  { keywords: ["rtx 4070"], mult: 1.7 },
  { keywords: ["rtx 4060 ti"], mult: 1.55 },
  { keywords: ["rtx 4060"], mult: 1.4 },
  { keywords: ["rtx 3090"], mult: 1.9 },
  { keywords: ["rtx 3080 ti"], mult: 1.9 },
  { keywords: ["rtx 3080"], mult: 1.75 },
  { keywords: ["rtx 3070 ti"], mult: 1.6 },
  { keywords: ["rtx 3070"], mult: 1.5 },
  { keywords: ["rtx 3060 ti"], mult: 1.35 },
  { keywords: ["rtx 3060"], mult: 1.2 },
  { keywords: ["rtx 2080 ti"], mult: 1.65 },
  { keywords: ["rtx 2080"], mult: 1.5 },
  { keywords: ["rtx 2070"], mult: 1.35 },
  { keywords: ["rtx 2060"], mult: 1.15 },
  { keywords: ["gtx 1080 ti"], mult: 1.3 },
  { keywords: ["gtx 1080"], mult: 1.15 },
  { keywords: ["gtx 1070"], mult: 1.05 },
  { keywords: ["gtx 1060"], mult: 0.9 },
  { keywords: ["gtx 1050 ti"], mult: 0.75 },
  { keywords: ["gtx 1050"], mult: 0.65 },
  { keywords: ["rx 7900 xtx"], mult: 2.0 },
  { keywords: ["rx 7900 xt"], mult: 1.85 },
  { keywords: ["rx 7800 xt"], mult: 1.6 },
  { keywords: ["rx 7700 xt"], mult: 1.45 },
  { keywords: ["rx 7600"], mult: 1.25 },
  { keywords: ["rx 6900 xt"], mult: 1.8 },
  { keywords: ["rx 6800 xt"], mult: 1.65 },
  { keywords: ["rx 6700 xt"], mult: 1.35 },
  { keywords: ["rx 6600 xt"], mult: 1.15 },
  { keywords: ["rx 6600"], mult: 1.05 },
  { keywords: ["rx 580"], mult: 0.85 },
  { keywords: ["rx 570"], mult: 0.85 },
  { keywords: ["m1", "m2", "m3", "m4"], mult: 1.1 },
  { keywords: ["arc a770"], mult: 1.2 },
  { keywords: ["arc a750"], mult: 1.05 },
  { keywords: ["intel iris", "uhd", "integrated"], mult: 0.4 },
];

function getGPUMultiplier(gpu) {
  const lower = gpu.toLowerCase();
  for (const tier of GPU_TIERS) {
    if (tier.keywords.some(k => lower.includes(k))) return tier.mult;
  }
  return 1.0;
}

function getCPUMultiplier(cpu) {
  const lower = cpu.toLowerCase();
  if (["m1","m2","m3","m4"].some(k => lower.includes(k))) return 1.2;
  if (lower.includes("i9") || lower.includes("ryzen 9")) return 1.15;
  if (lower.includes("i7") || lower.includes("ryzen 7")) return 1.05;
  if (lower.includes("i5") || lower.includes("ryzen 5")) return 0.95;
  if (lower.includes("i3") || lower.includes("ryzen 3")) return 0.85;
  return 1.0;
}

function estimateFPS(game, preset, cpu, gpu, ram, res) {
  const base    = GAME_DATA[game]?.[preset] ?? 60;
  const ramMult = RAM_MULTIPLIER[ram] ?? 1.0;
  const resMult = RES_MULTIPLIER[res] ?? 1.0;
  const cpuMult = getCPUMultiplier(cpu);
  const gpuMult = getGPUMultiplier(gpu);
  return Math.round(base * ramMult * resMult * cpuMult * gpuMult);
}

function getFPSLabel(fps) {
  if (fps >= 144) return { label: "Excellent", color: "#00e676" };
  if (fps >= 60)  return { label: "Smooth",    color: "#76ff03" };
  if (fps >= 30)  return { label: "Playable",  color: "#ffea00" };
  return               { label: "Laggy",       color: "#ff1744" };
}

function getUpgradeTip(fps, ram, res, gpu) {
  if (fps >= 144) return "Your setup is excellent for this game. No upgrades needed!";
  if (fps >= 60)  return "Already smooth! Upgrade to 1440p or try Ultra settings.";
  const ramNum = parseInt(ram);
  if (ramNum < 16) return "Upgrade your RAM to 16GB — it will noticeably improve FPS in modern games.";
  if (res === "2560x1440" || res === "3840x2160")
    return "Drop to 1080p for a big FPS boost, or upgrade to an RTX 3070+ GPU.";
  const gpuLower = gpu.toLowerCase();
  if (gpuLower.includes("1050") || gpuLower.includes("1060") || gpuLower.includes("rx 580"))
    return "Your GPU is the main bottleneck. An RTX 3060 or RX 6600 would double your FPS.";
  return "Lower your graphics preset by one step to gain 20–40% more FPS.";
}

const dark = {
  bg:     "#0f0f0f",
  card:   "#1a1a1a",
  input:  "#2a2a2a",
  border: "#333",
  label:  "#888",
  text:   "#f0f0f0",
  accent: "#1a73e8",
};

const field = {
  display: "block", width: "100%", padding: "10px 12px",
  marginTop: 6, marginBottom: 18,
  borderRadius: 8, border: `1px solid ${dark.border}`,
  background: dark.input, color: dark.text,
  fontSize: "0.95rem", boxSizing: "border-box", outline: "none",
};

export default function App() {
  const [cpu,    setCpu]    = useState("");
  const [gpu,    setGpu]    = useState("");
  const [ram,    setRam]    = useState("16");
  const [res,    setRes]    = useState("1920x1080");
  const [game,   setGame]   = useState("Valorant");
  const [preset, setPreset] = useState("medium");
  const [result, setResult] = useState(null);

  function handlePredict() {
    if (!cpu.trim()) { alert("Please enter your CPU model."); return; }
    if (!gpu.trim()) { alert("Please enter your GPU model."); return; }
    setResult(estimateFPS(game, preset, cpu, gpu, ram, res));
  }

  const rating = result ? getFPSLabel(result) : null;
  const tip    = result ? getUpgradeTip(result, ram, res, gpu) : null;

  return (
    <div style={{ background: dark.bg, minHeight: "100vh", paddingBottom: 48 }}>
      <div style={{ maxWidth: 500, margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ paddingTop: 36, paddingBottom: 20, borderBottom: `1px solid ${dark.border}`, marginBottom: 28 }}>
          <div style={{ fontSize: "1.5rem", fontWeight: 700, color: dark.text }}>🎮 FPS Predictor</div>
          <div style={{ color: dark.label, fontSize: "0.88rem", marginTop: 4 }}>
            Estimate your in-game FPS based on PC specs
          </div>
        </div>

        {/* CPU + GPU */}
        <label style={{ color: dark.label, fontSize: "0.8rem", letterSpacing: 1 }}>CPU MODEL</label>
        <input type="text" placeholder="e.g. Intel Core i7-9700K"
          value={cpu} onChange={e => { setCpu(e.target.value); setResult(null); }} style={field} />

        <label style={{ color: dark.label, fontSize: "0.8rem", letterSpacing: 1 }}>GPU MODEL</label>
        <input type="text" placeholder="e.g. NVIDIA RTX 3060 Ti"
          value={gpu} onChange={e => { setGpu(e.target.value); setResult(null); }} style={field} />

        {/* RAM + Resolution */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={{ color: dark.label, fontSize: "0.8rem", letterSpacing: 1 }}>RAM</label>
            <select value={ram} onChange={e => { setRam(e.target.value); setResult(null); }} style={field}>
              <option value="4">4 GB</option>
              <option value="8">8 GB</option>
              <option value="16">16 GB</option>
              <option value="32">32 GB</option>
            </select>
          </div>
          <div>
            <label style={{ color: dark.label, fontSize: "0.8rem", letterSpacing: 1 }}>RESOLUTION</label>
            <select value={res} onChange={e => { setRes(e.target.value); setResult(null); }} style={field}>
              <option value="1280x720">1280×720 (HD)</option>
              <option value="1920x1080">1920×1080 (FHD)</option>
              <option value="2560x1440">2560×1440 (QHD)</option>
              <option value="3840x2160">3840×2160 (4K)</option>
            </select>
          </div>
        </div>

        {/* Game + Preset */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={{ color: dark.label, fontSize: "0.8rem", letterSpacing: 1 }}>GAME</label>
            <select value={game} onChange={e => { setGame(e.target.value); setResult(null); }} style={field}>
              {Object.keys(GAME_DATA).map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label style={{ color: dark.label, fontSize: "0.8rem", letterSpacing: 1 }}>PRESET</label>
            <select value={preset} onChange={e => { setPreset(e.target.value); setResult(null); }} style={field}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="ultra">Ultra</option>
            </select>
          </div>
        </div>

        {/* Button */}
        <button onClick={handlePredict} style={{
          width: "100%", padding: "13px",
          background: dark.accent, color: "#fff",
          border: "none", borderRadius: 8,
          fontSize: "1rem", fontWeight: 600,
          cursor: "pointer", letterSpacing: "0.5px",
        }}>
          PREDICT FPS
        </button>

        {/* Result card */}
        {result && (
          <div style={{
            marginTop: 24, padding: "28px 24px",
            background: dark.card, borderRadius: 12,
            border: `1px solid ${dark.border}`,
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "4.5rem", fontWeight: 800, color: rating.color, lineHeight: 1 }}>
                {result}
              </div>
              <div style={{ fontSize: "1rem", color: rating.color, marginTop: 6, fontWeight: 600, letterSpacing: 2 }}>
                FPS · {rating.label.toUpperCase()}
              </div>
              <div style={{ marginTop: 14, color: dark.label, fontSize: "0.82rem", lineHeight: 1.9 }}>
                {game} · {preset.charAt(0).toUpperCase() + preset.slice(1)} · {res}<br />
                {cpu} · {gpu} · {ram}GB RAM
              </div>
            </div>

            {/* Upgrade tip */}
            <div style={{
              marginTop: 20, padding: "12px 16px",
              background: "#111", borderRadius: 8,
              borderLeft: `3px solid ${rating.color}`,
            }}>
              <div style={{ color: dark.label, fontSize: "0.75rem", letterSpacing: 1, marginBottom: 4 }}>
                💡 UPGRADE TIP
              </div>
              <div style={{ color: dark.text, fontSize: "0.88rem", lineHeight: 1.5 }}>
                {tip}
              </div>
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 32, color: dark.label, fontSize: "0.75rem" }}>
          FPS Predictor v1.0 · Results are estimates
        </div>
      </div>
    </div>
  );
}
