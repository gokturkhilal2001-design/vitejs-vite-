import { useState, useRef, useEffect, useCallback } from "react";

/* ─── THEMES ──────────────────────────────────────────────────────────────── */
const THEMES = {
  warm: {
    name: "Sıcak Krem", emoji: "☕",
    bg: "#F7F4EF", bg2: "#EDE9E1", bg3: "#E2DDD5",
    panel: "#FDFCF9", panelAlt: "#F8F4EC",
    border: "#DDD7CC", borderLt: "#E8E3D8",
    accent: "#8B7355", accentHov: "#5C4A30", accentLt: "#C4B49A", accentPl: "#F0EAE0",
    ink: "#2D2926", ink2: "#6B6259", ink3: "#9A9188", ink4: "#C4BCB4",
    line: "#D8D2C8", lineAlt: "#E8E3DB",
    canvasBg: "#FAF8F4",
  },
  midnight: {
    name: "Gece Yarısı", emoji: "🌙",
    bg: "#181C24", bg2: "#1E2330", bg3: "#252B3A",
    panel: "#1A1F2B", panelAlt: "#1E2432",
    border: "#2E3548", borderLt: "#262E40",
    accent: "#7EB8E8", accentHov: "#5A9ED4", accentLt: "#4A7AAA", accentPl: "#1C2D40",
    ink: "#E8EDF5", ink2: "#A8B4CC", ink3: "#6878A0", ink4: "#404E6A",
    line: "#2E3A50", lineAlt: "#263040",
    canvasBg: "#1C2130",
  },
  forest: {
    name: "Orman", emoji: "🌿",
    bg: "#EFF4EE", bg2: "#E3EDE1", bg3: "#D6E4D4",
    panel: "#F6FAF5", panelAlt: "#F0F7EF",
    border: "#C4D8C0", borderLt: "#D4E6D0",
    accent: "#3D7A4A", accentHov: "#2A5C36", accentLt: "#7AB888", accentPl: "#E0F0E2",
    ink: "#1C2E1E", ink2: "#3E5C40", ink3: "#6E8C70", ink4: "#A8C0AA",
    line: "#C4D8C0", lineAlt: "#D8EAD6",
    canvasBg: "#F4F9F3",
  },
  rose: {
    name: "Gül", emoji: "🌸",
    bg: "#F7F0F2", bg2: "#EEE0E4", bg3: "#E4D0D6",
    panel: "#FDF8F9", panelAlt: "#F8F0F3",
    border: "#DDCCD2", borderLt: "#EAD8DE",
    accent: "#A05070", accentHov: "#7A3A54", accentLt: "#CC8AA0", accentPl: "#F4E0E8",
    ink: "#2A1E22", ink2: "#68444E", ink3: "#9A7080", ink4: "#C4A0AE",
    line: "#E0CCD2", lineAlt: "#EEDADF",
    canvasBg: "#FAF5F7",
  },
  slate: {
    name: "Gri Taş", emoji: "🪨",
    bg: "#F0F1F4", bg2: "#E4E6EC", bg3: "#D8DBE4",
    panel: "#FAFBFC", panelAlt: "#F4F5F8",
    border: "#CDD0DA", borderLt: "#DDE0E8",
    accent: "#4A5580", accentHov: "#333D60", accentLt: "#8A96BB", accentPl: "#E4E8F4",
    ink: "#1E2030", ink2: "#4A4E62", ink3: "#7A7E94", ink4: "#B0B4C4",
    line: "#D0D4E0", lineAlt: "#E0E4EE",
    canvasBg: "#F6F7FA",
  },
  sunset: {
    name: "Gün Batımı", emoji: "🌅",
    bg: "#F7F0EA", bg2: "#EEE0D2", bg3: "#E4CEBC",
    panel: "#FDF8F4", panelAlt: "#F8F0E8",
    border: "#DDC8B4", borderLt: "#EAD8C8",
    accent: "#C06030", accentHov: "#963E18", accentLt: "#E09060", accentPl: "#FAE8DC",
    ink: "#2A1C14", ink2: "#68402C", ink3: "#9A6A50", ink4: "#C49A84",
    line: "#DEC8B0", lineAlt: "#EEDACC",
    canvasBg: "#FBF6F1",
  },
};

/* ─── Constants ───────────────────────────────────────────────────────────── */
const INITIAL_NOTEBOOKS = [
  { id: 1, title: "Biyoloji 101",      subject: "Fen Bilimleri", color: "#5A8C6A", emoji: "🌿", pages: 12, lastEdited: "Bugün",    cover: "gradient" },
  { id: 2, title: "Tarih Notları",     subject: "Sosyal Bilimler",color: "#5C4A30", emoji: "📜", pages: 8,  lastEdited: "Dün",      cover: "solid" },
  { id: 3, title: "Matematik",         subject: "Matematik",     color: "#4A6C9C", emoji: "∑",  pages: 24, lastEdited: "3 gün önce",cover: "gradient" },
  { id: 4, title: "Yaratıcı Yazarlık", subject: "Türkçe",        color: "#7A5C9C", emoji: "✍️", pages: 6,  lastEdited: "Geçen hafta",cover: "solid" },
  { id: 5, title: "Kimya Lab",         subject: "Fen Bilimleri", color: "#B85C4A", emoji: "⚗️", pages: 18, lastEdited: "2 hafta önce",cover: "gradient" },
];

const PAGE_TEMPLATES = [
  { id: "lined",   label: "Çizgili",  icon: "≡" },
  { id: "dotgrid", label: "Noktalı",  icon: "⠿" },
  { id: "blank",   label: "Boş",      icon: "□" },
  { id: "cornell", label: "Cornell",  icon: "⊞" },
];

const TOOLS = [
  { id: "pen",         icon: "✒",  label: "Kalem" },
  { id: "highlighter", icon: "▬",  label: "Fosforlu Kalem" },
  { id: "eraser",      icon: "⬜", label: "Silgi" },
  { id: "select",      icon: "⊹",  label: "Seç" },
  { id: "shape",       icon: "△",  label: "Şekil" },
  { id: "text",        icon: "T",  label: "Metin" },
];

const COLORS_PALETTE = [
  "#2D2926","#5C4A30","#B85C4A","#E8C56A",
  "#5A8C6A","#4A6C9C","#7A5C9C","#C4A882",
  "#E87858","#3A8C8C","#9C5A6A","#6A7A4A",
];

const PEN_SIZES = [1.5, 3, 5, 8, 12];

/* ─── Helpers ─────────────────────────────────────────────────────────────── */
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/* ─── Drawing Canvas ──────────────────────────────────────────────────────── */
function DrawingCanvas({ tool, color, size, template, pageKey, T }) {
  const canvasRef = useRef(null);
  const drawing   = useRef(false);
  const strokes   = useRef({});

  const getCtx = () => canvasRef.current?.getContext("2d");

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = getCtx();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawTemplate(ctx, canvas.width, canvas.height);
    (strokes.current[pageKey] || []).forEach(s => replayStroke(ctx, s));
  }, [template, pageKey, T]);

  function drawTemplate(ctx, w, h) {
    const dpr = window.devicePixelRatio || 1;
    const pw = w / dpr, ph = h / dpr;
    ctx.save();
    if (template === "lined") {
      ctx.strokeStyle = T.line; ctx.lineWidth = 0.8;
      for (let y = 80; y < ph; y += 30) {
        ctx.beginPath(); ctx.moveTo(24, y); ctx.lineTo(pw - 24, y); ctx.stroke();
      }
      ctx.strokeStyle = hexToRgba(T.accent, 0.25); ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(80, 60); ctx.lineTo(80, ph - 20); ctx.stroke();
    } else if (template === "dotgrid") {
      ctx.fillStyle = T.line;
      for (let y = 40; y < ph; y += 26) {
        for (let x = 36; x < pw; x += 26) {
          ctx.beginPath(); ctx.arc(x, y, 1.3, 0, Math.PI*2); ctx.fill();
        }
      }
    } else if (template === "cornell") {
      ctx.strokeStyle = T.line; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(180, 70); ctx.lineTo(180, ph-110); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(24, ph-110); ctx.lineTo(pw-24, ph-110); ctx.stroke();
      for (let y = 100; y < ph-110; y += 30) {
        ctx.beginPath(); ctx.moveTo(24, y); ctx.lineTo(pw-24, y); ctx.stroke();
      }
      ctx.fillStyle = T.ink3; ctx.font = "600 9px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("ANAHTAR KELİMELER", 100, ph-90);
      ctx.fillText("ÖZET", pw/2+90, ph-90);
    }
    ctx.restore();
  }

  function replayStroke(ctx, s) {
    if (!s.points.length) return;
    ctx.save();
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (s.tool === "highlighter") {
      ctx.globalAlpha = 0.35; ctx.lineWidth = s.size * 3;
    } else if (s.tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out"; ctx.lineWidth = s.size * 4;
    } else {
      ctx.lineWidth = s.size;
    }
    ctx.strokeStyle = s.color;
    ctx.beginPath();
    ctx.moveTo(s.points[0].x, s.points[0].y);
    for (let i = 1; i < s.points.length; i++) {
      const mid = { x:(s.points[i-1].x+s.points[i].x)/2, y:(s.points[i-1].y+s.points[i].y)/2 };
      ctx.quadraticCurveTo(s.points[i-1].x, s.points[i-1].y, mid.x, mid.y);
    }
    ctx.stroke(); ctx.restore();
  }

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      const ctx = getCtx();
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      redraw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [redraw]);

  useEffect(() => { redraw(); }, [redraw]);

  function getPos(e) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const src = e.touches ? e.touches[0] : e;
    return { x: src.clientX - rect.left, y: src.clientY - rect.top };
  }

  function onStart(e) {
    if (["select","shape","text"].includes(tool)) return;
    e.preventDefault(); drawing.current = true;
    const pt = getPos(e);
    if (!strokes.current[pageKey]) strokes.current[pageKey] = [];
    strokes.current[pageKey].push({ tool, color, size, points: [pt] });
  }
  function onMove(e) {
    if (!drawing.current) return;
    e.preventDefault();
    const pt = getPos(e);
    const cur = strokes.current[pageKey];
    if (cur?.length) cur[cur.length-1].points.push(pt);
    redraw();
  }
  function onEnd() { drawing.current = false; }

  return (
    <canvas
      ref={canvasRef}
      style={{ width:"100%", height:"100%", cursor: tool==="eraser" ? "cell" : "crosshair" }}
      onMouseDown={onStart} onMouseMove={onMove} onMouseUp={onEnd} onMouseLeave={onEnd}
      onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd}
    />
  );
}

/* ─── Notebook Card ───────────────────────────────────────────────────────── */
function NotebookCard({ nb, onClick, T }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderRadius: 16, overflow: "hidden", cursor: "pointer",
        boxShadow: hov ? "0 14px 36px rgba(0,0,0,0.16)" : "0 4px 16px rgba(0,0,0,0.08)",
        transform: hov ? "translateY(-5px) scale(1.01)" : "none",
        transition: "all 0.25s cubic-bezier(.34,1.4,.64,1)",
        background: T.panel, userSelect: "none",
        border: `1px solid ${T.borderLt}`,
      }}
    >
      <div style={{
        height: 148, position: "relative", overflow: "hidden",
        background: nb.cover === "gradient"
          ? `linear-gradient(135deg, ${nb.color}ee 0%, ${nb.color}88 100%)`
          : nb.color,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{
            position:"absolute", left:0, right:0, top:`${28+i*26}px`,
            height:1, background:"rgba(255,255,255,0.15)",
          }}/>
        ))}
        <span style={{ fontSize:44, zIndex:1 }}>{nb.emoji}</span>
        <div style={{ position:"absolute", left:0, top:0, bottom:0, width:10, background:"rgba(0,0,0,0.14)" }}/>
      </div>
      <div style={{ padding:"12px 14px 14px" }}>
        <div style={{ fontFamily:"'Lora',serif", fontWeight:600, fontSize:15, color:T.ink, marginBottom:2 }}>{nb.title}</div>
        <div style={{ fontSize:11, color:T.ink3, marginBottom:8 }}>{nb.subject}</div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontSize:10, color:T.ink2, background:T.bg2, borderRadius:4, padding:"2px 7px" }}>{nb.pages} sayfa</span>
          <span style={{ fontSize:10, color:T.ink3 }}>{nb.lastEdited}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Theme Picker Modal ──────────────────────────────────────────────────── */
function ThemePicker({ current, onSelect, onClose, T }) {
  return (
    <div
      style={{
        position:"fixed", inset:0, background:"rgba(0,0,0,0.35)",
        display:"flex", alignItems:"center", justifyContent:"center", zIndex:300,
        backdropFilter:"blur(4px)",
      }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: T.panel, borderRadius: 22, padding: 32, width: 480,
          boxShadow:"0 24px 64px rgba(0,0,0,0.22)",
          border: `1px solid ${T.borderLt}`,
        }}
      >
        <div style={{ fontFamily:"'Lora',serif", fontSize:20, fontWeight:600, color:T.ink, marginBottom:6 }}>
          🎨 Renk Teması
        </div>
        <div style={{ fontSize:13, color:T.ink3, marginBottom:24 }}>
          Uygulamanın renk paletini seçin
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
          {Object.entries(THEMES).map(([key, theme]) => (
            <div
              key={key}
              onClick={() => onSelect(key)}
              style={{
                borderRadius:14, overflow:"hidden", cursor:"pointer",
                border: current===key ? `2.5px solid ${theme.accent}` : `2px solid ${theme.border}`,
                transform: current===key ? "scale(1.03)" : "none",
                transition:"all 0.18s ease",
                boxShadow: current===key ? `0 4px 16px ${hexToRgba(theme.accent, 0.3)}` : "none",
              }}
            >
              {/* Color swatch */}
              <div style={{
                height: 64,
                background: `linear-gradient(135deg, ${theme.bg} 0%, ${theme.bg2} 50%, ${theme.bg3} 100%)`,
                position:"relative", display:"flex", alignItems:"center", justifyContent:"center",
                gap: 6,
              }}>
                {[theme.accent, theme.accentLt, theme.ink3].map((c,i) => (
                  <div key={i} style={{ width:18, height:18, borderRadius:"50%", background:c, boxShadow:"0 2px 6px rgba(0,0,0,0.15)" }}/>
                ))}
                {current===key && (
                  <div style={{
                    position:"absolute", top:6, right:8,
                    fontSize:14,
                  }}>✓</div>
                )}
              </div>
              <div style={{
                padding:"8px 10px", background:theme.panel,
                borderTop:`1px solid ${theme.borderLt}`,
              }}>
                <div style={{ fontSize:13, fontWeight:600, color:theme.ink, marginBottom:1 }}>
                  {theme.emoji} {theme.name}
                </div>
                <div style={{ display:"flex", gap:4, marginTop:4 }}>
                  {[theme.bg, theme.panel, theme.bg2, theme.accent, theme.ink].map((c,i)=>(
                    <div key={i} style={{ flex:1, height:4, borderRadius:2, background:c }}/>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop:20, textAlign:"right" }}>
          <button
            onClick={onClose}
            style={{
              padding:"9px 22px", borderRadius:10, border:"none",
              background:T.accent, color:"#fff", cursor:"pointer",
              fontSize:13, fontWeight:600,
            }}
          >Tamam</button>
        </div>
      </div>
    </div>
  );
}

/* ─── Main App ────────────────────────────────────────────────────────────── */
export default function PaperMindApp() {
  const [themeKey, setThemeKey]       = useState("warm");
  const T = THEMES[themeKey];

  const [screen, setScreen]           = useState("library");
  const [activeNB, setActiveNB]       = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [currentTool, setCurrentTool] = useState("pen");
  const [currentColor, setCurrentColor] = useState(COLORS_PALETTE[0]);
  const [currentSize, setCurrentSize] = useState(1);
  const [template, setTemplate]       = useState("lined");
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showSizeMenu, setShowSizeMenu] = useState(false);
  const [showTemplateMenu, setShowTemplateMenu] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notebooks, setNotebooks]     = useState(INITIAL_NOTEBOOKS);
  const [showNewNB, setShowNewNB]     = useState(false);
  const [newNBTitle, setNewNBTitle]   = useState("");
  const [searchQ, setSearchQ]         = useState("");
  const [showExport, setShowExport]   = useState(false);

  const totalPages = activeNB?.pages || 12;
  const filtered = notebooks.filter(n =>
    n.title.toLowerCase().includes(searchQ.toLowerCase()) ||
    n.subject.toLowerCase().includes(searchQ.toLowerCase())
  );

  function openNotebook(nb) { setActiveNB(nb); setCurrentPage(0); setScreen("notebook"); }

  function addNotebook() {
    if (!newNBTitle.trim()) return;
    const cols = ["#5A8C6A","#4A6C9C","#B85C4A","#7A5C9C","#5C4A30"];
    const emojis = ["📓","📔","📒","📗","📘"];
    setNotebooks(prev => [...prev, {
      id: Date.now(), title: newNBTitle, subject: "Genel",
      color: cols[Math.floor(Math.random()*cols.length)],
      emoji: emojis[Math.floor(Math.random()*emojis.length)],
      pages: 8, lastEdited: "Şimdi", cover: "gradient",
    }]);
    setNewNBTitle(""); setShowNewNB(false);
  }

  const closeDropdowns = () => { setShowColorPicker(false); setShowSizeMenu(false); setShowTemplateMenu(false); };

  // ── CSS ────────────────────────────────────────────────────────────────────
  const CSS = `
    @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'DM Sans', sans-serif; background: ${T.bg}; color: ${T.ink}; overflow: hidden; transition: background 0.3s ease, color 0.3s ease; }
    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: ${T.line}; border-radius: 3px; }
    canvas { touch-action: none; display: block; }
    input, textarea, select { font-family: 'DM Sans', sans-serif; }
    * { transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease; }
    canvas { transition: none !important; }
  `;

  // ── LIBRARY ───────────────────────────────────────────────────────────────
  if (screen === "library") return (
    <div style={{ height:"100vh", display:"flex", flexDirection:"column", background:T.bg }}>
      <style>{CSS}</style>

      {/* Topbar */}
      <div style={{
        padding:"16px 28px", borderBottom:`1px solid ${T.border}`,
        background:T.panel, display:"flex", alignItems:"center", gap:14,
        boxShadow:`0 2px 12px rgba(0,0,0,0.04)`,
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, flex:1 }}>
          <div style={{
            width:36, height:36, borderRadius:10, background:T.accent,
            display:"flex", alignItems:"center", justifyContent:"center", fontSize:18,
            boxShadow:`0 2px 8px ${hexToRgba(T.accent,0.4)}`,
          }}>📖</div>
          <div>
            <div style={{ fontFamily:"'Lora',serif", fontSize:20, fontWeight:600, color:T.ink }}>PaperMind</div>
          </div>
        </div>

        {/* Search */}
        <div style={{
          display:"flex", alignItems:"center", gap:8,
          background:T.bg2, borderRadius:10, padding:"8px 14px",
          width:260, border:`1px solid ${T.borderLt}`,
        }}>
          <span style={{ color:T.ink3, fontSize:14 }}>⌕</span>
          <input
            value={searchQ} onChange={e => setSearchQ(e.target.value)}
            placeholder="Defter ara…"
            style={{ border:"none", background:"transparent", outline:"none", fontSize:13, color:T.ink, width:"100%" }}
          />
          {searchQ && <span style={{ cursor:"pointer", color:T.ink4, fontSize:12 }} onClick={()=>setSearchQ("")}>✕</span>}
        </div>

        {/* Theme button */}
        <button
          onClick={() => setShowThemePicker(true)}
          style={{
            display:"flex", alignItems:"center", gap:7,
            border:`1px solid ${T.border}`, background:T.bg2,
            borderRadius:10, padding:"8px 14px", cursor:"pointer",
            fontSize:13, color:T.ink2, fontWeight:500,
          }}
        >
          <span style={{
            display:"inline-flex", gap:3, alignItems:"center",
          }}>
            {[T.accent, T.accentLt, T.ink3].map((c,i)=>(
              <span key={i} style={{ width:10, height:10, borderRadius:"50%", background:c, display:"inline-block" }}/>
            ))}
          </span>
          Tema
        </button>

        <button
          onClick={() => setShowNewNB(true)}
          style={{
            background:T.accent, color:"#fff", border:"none",
            borderRadius:10, padding:"9px 18px", fontSize:13,
            fontWeight:600, cursor:"pointer", display:"flex", alignItems:"center", gap:6,
            boxShadow:`0 2px 10px ${hexToRgba(T.accent,0.4)}`,
          }}
        ><span style={{fontSize:16}}>+</span> Yeni Defter</button>
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:"24px 28px" }}>
        <div style={{ display:"flex", alignItems:"baseline", gap:12, marginBottom:20 }}>
          <h2 style={{ fontFamily:"'Lora',serif", fontSize:20, fontWeight:600, color:T.ink }}>Defterlerim</h2>
          <span style={{ fontSize:12, color:T.ink3 }}>{filtered.length} defter</span>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(198px,1fr))", gap:18 }}>
          {filtered.map(nb => (
            <NotebookCard key={nb.id} nb={nb} onClick={() => openNotebook(nb)} T={T} />
          ))}
          <div
            onClick={() => setShowNewNB(true)}
            style={{
              borderRadius:16, border:`2px dashed ${T.border}`,
              minHeight:220, display:"flex", flexDirection:"column",
              alignItems:"center", justifyContent:"center", gap:8,
              cursor:"pointer", color:T.ink3, transition:"all 0.2s ease",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor=T.accent; e.currentTarget.style.color=T.accent; e.currentTarget.style.background=T.accentPl; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor=T.border; e.currentTarget.style.color=T.ink3; e.currentTarget.style.background="transparent"; }}
          >
            <span style={{fontSize:28}}>+</span>
            <span style={{fontSize:12,fontWeight:500}}>Yeni Defter</span>
          </div>
        </div>

        {/* Recent pages */}
        <div style={{ marginTop:36 }}>
          <h2 style={{ fontFamily:"'Lora',serif", fontSize:20, fontWeight:600, color:T.ink, marginBottom:16 }}>Son Sayfalar</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(140px,1fr))", gap:12 }}>
            {[0,1,2,3,4].map(i => (
              <div
                key={i}
                onClick={() => openNotebook(notebooks[i % notebooks.length])}
                style={{
                  borderRadius:10, background:T.panel,
                  border:`1px solid ${T.borderLt}`, padding:10,
                  cursor:"pointer", transition:"box-shadow 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.boxShadow=`0 4px 12px rgba(0,0,0,0.09)`}
                onMouseLeave={e => e.currentTarget.style.boxShadow="none"}
              >
                <div style={{ height:80, borderRadius:6, background:T.bg2, marginBottom:8, position:"relative", overflow:"hidden" }}>
                  {[0,1,2,3].map(j => (
                    <div key={j} style={{ position:"absolute", left:8, right:8, top:18+j*16, height:1, background:T.line }}/>
                  ))}
                  <div style={{ position:"absolute", bottom:4, right:8, fontSize:8, color:T.ink3 }}>s.{i+1}</div>
                </div>
                <div style={{ fontSize:11, fontWeight:600, color:T.ink }}>{notebooks[i%notebooks.length].title}</div>
                <div style={{ fontSize:10, color:T.ink3 }}>Sayfa {i+1}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* New Notebook Modal */}
      {showNewNB && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.3)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:100, backdropFilter:"blur(3px)" }} onClick={()=>setShowNewNB(false)}>
          <div onClick={e=>e.stopPropagation()} style={{ background:T.panel, borderRadius:20, padding:32, width:380, boxShadow:"0 20px 60px rgba(0,0,0,0.2)", border:`1px solid ${T.borderLt}` }}>
            <h3 style={{ fontFamily:"'Lora',serif", fontSize:20, marginBottom:20, color:T.ink }}>Yeni Defter</h3>
            <input
              autoFocus value={newNBTitle} onChange={e=>setNewNBTitle(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&addNotebook()}
              placeholder="Defter başlığı…"
              style={{ width:"100%", padding:"12px 14px", borderRadius:10, border:`1.5px solid ${T.border}`, background:T.bg, fontSize:15, color:T.ink, outline:"none", marginBottom:16 }}
            />
            <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
              <button onClick={()=>setShowNewNB(false)} style={{ padding:"10px 20px", borderRadius:10, border:`1px solid ${T.border}`, background:"transparent", cursor:"pointer", fontSize:13, color:T.ink2 }}>İptal</button>
              <button onClick={addNotebook} style={{ padding:"10px 20px", borderRadius:10, border:"none", background:T.accent, color:"#fff", cursor:"pointer", fontSize:13, fontWeight:600 }}>Oluştur</button>
            </div>
          </div>
        </div>
      )}

      {showThemePicker && <ThemePicker current={themeKey} onSelect={k=>{setThemeKey(k);}} onClose={()=>setShowThemePicker(false)} T={T}/>}
    </div>
  );

  // ── NOTEBOOK / WRITING SCREEN ──────────────────────────────────────────────
  return (
    <div style={{ height:"100vh", display:"flex", flexDirection:"column", background:T.bg }} onClick={closeDropdowns}>
      <style>{CSS}</style>

      {/* Top toolbar */}
      <div style={{
        height:56, background:T.panel, borderBottom:`1px solid ${T.border}`,
        display:"flex", alignItems:"center", padding:"0 14px", gap:8,
        boxShadow:`0 2px 8px rgba(0,0,0,0.04)`, zIndex:20, flexShrink:0,
      }}>
        <button onClick={()=>setScreen("library")} style={{
          border:"none", background:T.bg2, borderRadius:8, padding:"6px 12px",
          cursor:"pointer", fontSize:12, color:T.ink2, fontWeight:500,
          display:"flex", alignItems:"center", gap:4,
        }}>← Kütüphane</button>

        <div style={{ fontFamily:"'Lora',serif", fontSize:16, fontWeight:600, color:T.ink, marginLeft:8, flex:1 }}>
          {activeNB?.emoji} {activeNB?.title}
        </div>

        {/* Template picker */}
        <div style={{ position:"relative" }} onClick={e=>e.stopPropagation()}>
          <button
            onClick={() => { setShowTemplateMenu(p=>!p); setShowColorPicker(false); setShowSizeMenu(false); }}
            style={{ border:`1px solid ${T.border}`, background:T.bg2, borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:12, color:T.ink2, display:"flex", alignItems:"center", gap:6 }}
          >
            {PAGE_TEMPLATES.find(t=>t.id===template)?.icon}{" "}
            {PAGE_TEMPLATES.find(t=>t.id===template)?.label}
            <span style={{fontSize:9,opacity:0.6}}>▼</span>
          </button>
          {showTemplateMenu && (
            <div style={{ position:"absolute", top:"calc(100% + 6px)", right:0, background:T.panel, border:`1px solid ${T.border}`, borderRadius:12, padding:8, boxShadow:"0 8px 24px rgba(0,0,0,0.12)", zIndex:50, display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, width:200 }}>
              {PAGE_TEMPLATES.map(t => (
                <button key={t.id} onClick={()=>{setTemplate(t.id);setShowTemplateMenu(false);}} style={{
                  border: template===t.id ? `1.5px solid ${T.accent}` : `1px solid ${T.border}`,
                  background: template===t.id ? hexToRgba(T.accent,0.08) : T.bg,
                  borderRadius:8, padding:"10px 6px", cursor:"pointer",
                  fontSize:12, color: template===t.id ? T.accent : T.ink2,
                  fontWeight: template===t.id ? 600 : 400,
                  display:"flex", flexDirection:"column", alignItems:"center", gap:4,
                }}>
                  <span style={{fontSize:18}}>{t.icon}</span>
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme toggle in notebook */}
        <button
          onClick={()=>setShowThemePicker(true)}
          style={{
            border:`1px solid ${T.border}`, background:T.bg2, borderRadius:8, padding:"6px 10px",
            cursor:"pointer", fontSize:12, color:T.ink2, display:"flex", alignItems:"center", gap:5,
          }}
        >
          {[T.accent, T.accentLt, T.ink3].map((c,i)=>(
            <span key={i} style={{ width:8, height:8, borderRadius:"50%", background:c, display:"inline-block" }}/>
          ))}
        </button>

        <button onClick={()=>setShowExport(p=>!p)} style={{ border:`1px solid ${T.border}`, background:T.bg2, borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:12, color:T.ink2 }}>⬆ Dışa Aktar</button>

        <button
          onClick={()=>setSidebarOpen(p=>!p)}
          style={{ width:36, height:36, border:`1px solid ${T.border}`, background:sidebarOpen ? hexToRgba(T.accent,0.1) : T.bg2, borderRadius:8, cursor:"pointer", fontSize:14, color:sidebarOpen ? T.accent : T.ink2 }}
        >☰</button>
      </div>

      {/* Export Panel */}
      {showExport && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.25)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(3px)" }} onClick={()=>setShowExport(false)}>
          <div onClick={e=>e.stopPropagation()} style={{ background:T.panel, borderRadius:20, padding:32, width:340, boxShadow:"0 20px 60px rgba(0,0,0,0.18)", border:`1px solid ${T.borderLt}` }}>
            <h3 style={{ fontFamily:"'Lora',serif", fontSize:18, marginBottom:20, color:T.ink }}>Dışa Aktar</h3>
            {[
              { label:"PDF olarak kaydet",   sub:"Tüm sayfalar, yüksek kalite", icon:"📄" },
              { label:"PNG olarak kaydet",    sub:"Yalnızca bu sayfa",           icon:"🖼" },
              { label:"AirDrop ile gönder",   sub:"Yakın cihaza gönder",         icon:"📡" },
              { label:"Dosyalara kaydet",     sub:"iCloud veya yerel depolama",  icon:"☁️" },
            ].map(opt => (
              <div key={opt.label} onClick={()=>setShowExport(false)} style={{
                display:"flex", alignItems:"center", gap:14, padding:"12px 14px",
                borderRadius:12, cursor:"pointer", marginBottom:6, border:`1px solid ${T.borderLt}`,
              }}
                onMouseEnter={e=>e.currentTarget.style.background=T.bg2}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}
              >
                <span style={{fontSize:22}}>{opt.icon}</span>
                <div>
                  <div style={{ fontSize:14, fontWeight:600, color:T.ink }}>{opt.label}</div>
                  <div style={{ fontSize:11, color:T.ink3 }}>{opt.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main */}
      <div style={{ flex:1, display:"flex", overflow:"hidden" }}>

        {/* Page sidebar */}
        {sidebarOpen && (
          <div style={{ width:110, background:T.panel, borderRight:`1px solid ${T.border}`, overflowY:"auto", padding:"12px 8px", flexShrink:0 }}>
            <div style={{ fontSize:10, color:T.ink3, textAlign:"center", marginBottom:10, fontWeight:600, letterSpacing:"0.05em" }}>SAYFALAR</div>
            {Array.from({ length:totalPages }).map((_,i) => (
              <div
                key={i}
                onClick={()=>setCurrentPage(i)}
                style={{
                  marginBottom:8, borderRadius:8, overflow:"hidden",
                  border: currentPage===i ? `2px solid ${T.accent}` : `1.5px solid ${T.borderLt}`,
                  cursor:"pointer", background: currentPage===i ? hexToRgba(T.accent,0.05) : T.bg,
                  transition:"all 0.15s",
                }}
              >
                <div style={{ height:72, position:"relative", background:T.canvasBg, padding:"6px 5px" }}>
                  {template==="lined" && [0,1,2,3,4].map(j=>(
                    <div key={j} style={{ position:"absolute", left:6, right:6, top:10+j*12, height:0.7, background:T.line }}/>
                  ))}
                  {template==="dotgrid" && [0,1,2].map(r=>[0,1,2,3].map(c=>(
                    <div key={`${r}${c}`} style={{ position:"absolute", width:2, height:2, borderRadius:"50%", background:T.line, left:14+c*20, top:14+r*20 }}/>
                  )))}
                  <div style={{ position:"absolute", bottom:4, right:6, fontSize:8, color:T.ink3 }}>{i+1}</div>
                </div>
                <div style={{ padding:"3px 6px 5px", fontSize:9, color:currentPage===i ? T.accent : T.ink3, fontWeight:currentPage===i ? 600 : 400, textAlign:"center" }}>
                  Sayfa {i+1}
                </div>
              </div>
            ))}
            <div
              style={{ height:36, borderRadius:8, border:`1.5px dashed ${T.border}`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:T.ink3, fontSize:18, marginTop:4 }}
              onClick={()=>setActiveNB(p=>({...p, pages:p.pages+1}))}
            >+</div>
          </div>
        )}

        {/* Canvas area */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>

          {/* Drawing toolbar */}
          <div style={{ height:56, background:T.panel, borderBottom:`1px solid ${T.borderLt}`, display:"flex", alignItems:"center", padding:"0 14px", gap:4, flexShrink:0 }} onClick={e=>e.stopPropagation()}>

            {/* Tools */}
            <div style={{ display:"flex", gap:2, background:T.bg2, borderRadius:12, padding:"4px", border:`1px solid ${T.borderLt}` }}>
              {TOOLS.map(t => (
                <button
                  key={t.id}
                  title={t.label}
                  onClick={()=>setCurrentTool(t.id)}
                  style={{
                    width:38, height:38, borderRadius:9, border:"none",
                    background: currentTool===t.id ? T.accent : "transparent",
                    color: currentTool===t.id ? "#fff" : T.ink2,
                    fontSize:15, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
                    transition:"all 0.15s",
                  }}
                >{t.icon}</button>
              ))}
            </div>

            <div style={{ width:1, height:26, background:T.border, margin:"0 6px" }}/>

            {/* Color palette */}
            <div style={{ position:"relative" }}>
              <button
                onClick={e=>{ e.stopPropagation(); setShowColorPicker(p=>!p); setShowSizeMenu(false); }}
                style={{ width:32, height:32, borderRadius:8, background:currentColor, cursor:"pointer", boxShadow:`0 0 0 2px ${T.panel}, 0 0 0 3.5px ${T.border}`, border:"none" }}
              />
              {showColorPicker && (
                <div style={{ position:"absolute", top:"calc(100%+8px)", left:0, background:T.panel, border:`1px solid ${T.border}`, borderRadius:12, padding:10, boxShadow:"0 8px 24px rgba(0,0,0,0.14)", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:6, zIndex:50 }}>
                  {COLORS_PALETTE.map(c => (
                    <button key={c} onClick={()=>{setCurrentColor(c);setShowColorPicker(false);}} style={{
                      width:28, height:28, borderRadius:7, background:c, border:"none", cursor:"pointer",
                      outline: currentColor===c ? `2.5px solid ${T.accent}` : "2px solid transparent",
                      outlineOffset:2,
                    }}/>
                  ))}
                </div>
              )}
            </div>

            {/* Pen size */}
            <div style={{ position:"relative" }}>
              <button
                onClick={e=>{ e.stopPropagation(); setShowSizeMenu(p=>!p); setShowColorPicker(false); }}
                style={{ width:36, height:36, borderRadius:8, border:`1px solid ${T.border}`, background:T.bg2, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}
              >
                <div style={{ width:Math.min(PEN_SIZES[currentSize]*1.8,20), height:Math.min(PEN_SIZES[currentSize]*1.8,20), borderRadius:"50%", background:currentColor }}/>
              </button>
              {showSizeMenu && (
                <div style={{ position:"absolute", top:"calc(100%+8px)", left:0, background:T.panel, border:`1px solid ${T.border}`, borderRadius:12, padding:10, boxShadow:"0 8px 24px rgba(0,0,0,0.12)", display:"flex", flexDirection:"column", gap:6, zIndex:50, width:52 }}>
                  {PEN_SIZES.map((s,i) => (
                    <button key={i} onClick={()=>{setCurrentSize(i);setShowSizeMenu(false);}} style={{
                      background: currentSize===i ? hexToRgba(T.accent,0.12) : "transparent",
                      border: currentSize===i ? `1.5px solid ${T.accent}` : `1px solid ${T.borderLt}`,
                      borderRadius:8, padding:6, cursor:"pointer",
                      display:"flex", alignItems:"center", justifyContent:"center", height:34,
                    }}>
                      <div style={{ width:s*2, height:s*2, borderRadius:"50%", background:currentColor, maxWidth:22, maxHeight:22 }}/>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div style={{ width:1, height:26, background:T.border, margin:"0 6px" }}/>

            {["↩","↪"].map((a,i) => (
              <button key={a} style={{ border:`1px solid ${T.border}`, background:T.bg2, borderRadius:8, padding:"6px 10px", cursor:"pointer", fontSize:13, color:T.ink2 }}>{a}</button>
            ))}

            <div style={{ flex:1 }}/>

            <div style={{ fontSize:12, color:T.ink3, background:T.bg2, borderRadius:8, padding:"5px 12px", border:`1px solid ${T.borderLt}` }}>
              Sayfa {currentPage+1} / {totalPages}
            </div>

            {["◀","▶"].map((a,i) => (
              <button key={a} onClick={()=>setCurrentPage(p=>Math.max(0,Math.min(totalPages-1, p+(i===0?-1:1))))} style={{ width:32, height:32, border:`1px solid ${T.border}`, background:T.bg2, borderRadius:8, cursor:"pointer", fontSize:11, color:T.ink2 }}>{a}</button>
            ))}
          </div>

          {/* Canvas */}
          <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", background:T.bg, padding:20, overflow:"hidden" }}>
            <div style={{
              width:"100%", maxWidth:900, aspectRatio:"4/3",
              background:T.canvasBg, borderRadius:14,
              boxShadow:`0 8px 40px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.06)`,
              overflow:"hidden", position:"relative",
              border:`1px solid ${T.borderLt}`,
            }}>
              {/* Page header */}
              <div style={{
                position:"absolute", top:0, left:0, right:0, height:44,
                background:hexToRgba(T.canvasBg, 0.92),
                borderBottom:`1px solid ${T.lineAlt}`,
                display:"flex", alignItems:"center", padding:"0 20px",
                zIndex:5, pointerEvents:"none", backdropFilter:"blur(4px)",
              }}>
                <div style={{ width:80, height:1, background:T.line, marginRight:16 }}/>
                <span style={{ fontSize:9, color:T.ink3, letterSpacing:"0.08em", fontWeight:500 }}>TARİH</span>
                <div style={{ flex:1 }}/>
                <span style={{ fontFamily:"'Lora',serif", fontSize:11, color:T.ink3, fontStyle:"italic" }}>
                  {activeNB?.title} · s.{currentPage+1}
                </span>
              </div>

              <DrawingCanvas
                tool={currentTool}
                color={currentTool==="eraser" ? T.canvasBg : currentColor}
                size={PEN_SIZES[currentSize]}
                template={template}
                pageKey={`${activeNB?.id}-${currentPage}`}
                T={T}
              />

              {(currentTool==="text"||currentTool==="shape") && (
                <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", pointerEvents:"none", zIndex:3 }}>
                  <div style={{ background:hexToRgba(T.canvasBg,0.88), borderRadius:12, padding:"12px 20px", border:`1px solid ${T.borderLt}`, fontSize:13, color:T.ink2 }}>
                    {currentTool==="text" ? "✦ Metin eklemek için tıklayın" : "△ Şekil çizmek için sürükleyin"}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showThemePicker && <ThemePicker current={themeKey} onSelect={k=>setThemeKey(k)} onClose={()=>setShowThemePicker(false)} T={T}/>}
    </div>
  );
}
