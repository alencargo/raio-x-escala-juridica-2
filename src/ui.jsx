import { C, SL, SD } from "./config";

export const Card = ({ children, glow, style }) => (
  <div style={{ background: glow ? C.tealBg : C.mid, border: `1px solid ${glow ? C.tealBorder : C.border}`, borderRadius: 12, padding: "1.25rem", marginBottom: 16, ...style }}>{children}</div>
);

export const Label = ({ children, color }) => (
  <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: color || C.teal, marginBottom: 8 }}>{children}</p>
);

export const Heading = ({ children, sub }) => (
  <div style={{ marginBottom: 20 }}>
    <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.2, marginBottom: sub ? 6 : 0 }}>{children}</h2>
    {sub && <p style={{ color: C.muted, fontSize: "0.88rem", fontStyle: "italic" }}>{sub}</p>}
  </div>
);

export const Sep = () => <div style={{ height: 1, background: C.border, margin: "20px 0" }} />;

export const Metric = ({ label, value, sub, color, big }) => (
  <div style={{ background: C.mid, border: `1px solid ${C.border}`, borderRadius: 10, padding: big ? "1.2rem" : "0.9rem", textAlign: "center", minWidth: 0, overflow: "hidden" }}>
    <p style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: C.slate, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</p>
    <p style={{ fontSize: big ? "1.6rem" : "1.2rem", fontWeight: 700, color: color || C.white, fontFamily: "'Space Grotesk',sans-serif", wordBreak: "break-all" }}>{value}</p>
    {sub && <p style={{ fontSize: "0.68rem", color: C.muted, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{sub}</p>}
  </div>
);

export const Insight = ({ icon, children, type }) => {
  const colors = { info: C.info, warn: C.warn, success: C.success, tip: C.teal };
  const c = colors[type] || C.teal;
  return (
    <div style={{ display: "flex", gap: 10, padding: "0.75rem 1rem", background: `${c}08`, borderLeft: `3px solid ${c}`, borderRadius: "0 8px 8px 0", marginBottom: 10, alignItems: "flex-start" }}>
      <span style={{ fontSize: "1rem", flexShrink: 0 }}>{icon || "💡"}</span>
      <p style={{ fontSize: "0.82rem", color: C.muted, lineHeight: 1.55 }}>{children}</p>
    </div>
  );
};

export const Opt = ({ label, active, onClick }) => (
  <button onClick={onClick} style={{ display: "block", width: "100%", textAlign: "left", padding: "0.6rem 1rem", marginBottom: 6, background: active ? `${C.teal}12` : "transparent", border: `1px solid ${active ? C.teal : C.border}`, borderRadius: 8, color: active ? C.teal : C.muted, fontSize: "0.84rem", cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s", lineHeight: 1.45 }}>
    <span style={{ marginRight: 8, opacity: 0.5 }}>{active ? "●" : "○"}</span>{label}
  </button>
);

export const MultiOpt = ({ label, active, onClick }) => (
  <button onClick={onClick} style={{ display: "inline-block", padding: "0.45rem 0.8rem", margin: "0 6px 6px 0", background: active ? `${C.teal}12` : "transparent", border: `1px solid ${active ? C.teal : C.border}`, borderRadius: 8, color: active ? C.teal : C.muted, fontSize: "0.78rem", cursor: "pointer", fontFamily: "inherit" }}>
    {active ? "✓ " : ""}{label}
  </button>
);

export const NumIn = ({ label, value, dk, onVal, onDk, prefix, suffix, hasDk }) => (
  <div style={{ marginBottom: 14 }}>
    <p style={{ color: C.muted, fontSize: "0.84rem", marginBottom: 6, lineHeight: 1.4 }}>{label}</p>
    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
      {prefix && <span style={{ color: C.slate, fontSize: "0.84rem" }}>{prefix}</span>}
      <input type="number" value={dk ? "" : (value || "")} disabled={dk} placeholder={dk ? "Não sei" : ""}
        onChange={e => onVal(e.target.value)}
        style={{ background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 8, padding: "0.55rem 0.8rem", color: C.white, fontSize: "0.88rem", width: 160, outline: "none", fontFamily: "inherit", opacity: dk ? 0.3 : 1 }} />
      {suffix && <span style={{ color: C.slate, fontSize: "0.84rem" }}>{suffix}</span>}
      {hasDk && (
        <label style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer", fontSize: "0.73rem", color: C.slate, whiteSpace: "nowrap" }}>
          <input type="checkbox" checked={!!dk} onChange={e => onDk(e.target.checked)} style={{ accentColor: C.teal }} /> Não sei
        </label>
      )}
    </div>
  </div>
);

export const ScoreBar = ({ score, suggested, justification, onChange }) => (
  <Card glow>
    <Label>Score da Dimensão</Label>
    {suggested != null && (
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, padding: "0.5rem 0.75rem", background: `${C.teal}08`, borderRadius: 8 }}>
        <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "1.1rem", color: C.teal }}>{suggested}</span>
        <p style={{ fontSize: "0.78rem", color: C.muted, lineHeight: 1.4 }}>
          <span style={{ fontWeight: 600, color: C.slate }}>Sugestão: </span>
          {justification || `${SL[suggested]} — ${SD[suggested]}`}
        </p>
      </div>
    )}
    <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
      {[1, 2, 3, 4, 5].map(s => (
        <button key={s} onClick={() => onChange(s)} style={{ width: 46, height: 46, borderRadius: 8, border: `2px solid ${score === s ? C.teal : C.border}`, background: score === s ? `${C.teal}18` : "transparent", color: score === s ? C.teal : C.muted, fontWeight: 700, fontSize: "1.1rem", cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif" }}>
          {s}
        </button>
      ))}
    </div>
    {score > 0 && <p style={{ color: C.teal, fontSize: "0.84rem", fontWeight: 600 }}>{SL[score]} <span style={{ color: C.muted, fontWeight: 400 }}>— {SD[score]}</span></p>}
  </Card>
);

export const Question = ({ q, children }) => (
  <div style={{ marginBottom: 20 }}>
    <p style={{ color: C.white, fontSize: "0.9rem", marginBottom: 10, fontWeight: 500, lineHeight: 1.5 }}>{q}</p>
    {children}
  </div>
);

export const TextArea = ({ value, onChange, placeholder }) => (
  <textarea value={value || ""} onChange={e => onChange(e.target.value)} rows={3} placeholder={placeholder || "Descreva livremente..."}
    style={{ background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 8, padding: "0.65rem 0.85rem", color: C.white, fontSize: "0.88rem", width: "100%", outline: "none", fontFamily: "inherit", resize: "vertical", lineHeight: 1.5 }} />
);

export const Btn = ({ children, primary, onClick, disabled, style: s2 }) => (
  <button onClick={onClick} disabled={disabled} style={{ background: primary ? C.teal : "transparent", color: primary ? C.navy : C.white, border: primary ? "none" : `1px solid ${C.border}`, borderRadius: 8, padding: "0.65rem 1.3rem", fontWeight: 600, cursor: disabled ? "default" : "pointer", fontSize: "0.88rem", fontFamily: "inherit", opacity: disabled ? 0.5 : 1, ...s2 }}>
    {children}
  </button>
);

export const FunnelViz = ({ stages, benchStages }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
    {stages.map((s, i) => {
      const bv = benchStages?.[i]?.rate;
      const low = bv && s.rate != null && s.rate < bv * 0.7;
      const w = Math.max(30, 100 - (i * 14));
      return (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: `${w}%`, minWidth: 100, background: low ? `${C.error}15` : `${C.teal}10`, border: `1px solid ${low ? `${C.error}50` : `${C.teal}30`}`, borderRadius: 8, padding: "0.65rem 1rem" }}>
            <p style={{ fontSize: "0.78rem", fontWeight: 600, color: C.white }}>{s.name}</p>
            <p style={{ fontSize: "0.72rem", color: C.muted }}>{s.vol != null ? `${Math.round(s.vol)} contatos` : "sem dados"}</p>
          </div>
          <div style={{ textAlign: "right", minWidth: 90, flexShrink: 0 }}>
            <p style={{ fontSize: "0.9rem", fontWeight: 700, color: low ? C.error : C.teal, fontFamily: "'Space Grotesk',sans-serif" }}>{s.rate != null ? `${s.rate.toFixed(1)}%` : "—"}</p>
            {bv != null && <p style={{ fontSize: "0.62rem", color: C.slate }}>bench: {bv}%</p>}
          </div>
        </div>
      );
    })}
  </div>
);

export const Logo = ({ size = 1 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 * size }}>
    <svg width={26 * size} height={18 * size} viewBox="0 0 30 22" fill="none">
      <rect x="0" y="14" width="7" height="8" rx="1.5" fill={C.teal} opacity="0.45" />
      <rect x="11" y="7" width="7" height="15" rx="1.5" fill={C.teal} opacity="0.72" />
      <rect x="22" y="0" width="7" height="22" rx="1.5" fill={C.teal} />
    </svg>
    <div>
      <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: `${0.88 * size}rem`, letterSpacing: "0.04em" }}>ESCALA <span style={{ color: C.teal }}>JURÍDICA</span></span>
      <p style={{ fontSize: `${0.62 * size}rem`, color: C.slate }}>Raio-X da Operação</p>
    </div>
  </div>
);

export const Spinner = () => (
  <div style={{ display: "flex", justifyContent: "center", padding: "2rem" }}>
    <div style={{ width: 32, height: 32, border: `3px solid ${C.border}`, borderTop: `3px solid ${C.teal}`, borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
  </div>
);

export { fR, fP, fN } from "./config";
