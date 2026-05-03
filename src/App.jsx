import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { C, ROUNDS, RL, DIM, SL, SD } from "./config";
import { pingApi, listMentees as apiListMentees, getMentee as apiGetMentee, saveMentee as apiSaveMentee, saveDiagnostic as apiSaveDiagnostic } from "./api";
import { calcAll } from "./metrics";
import { Card, Label, Btn, Logo, Spinner } from "./ui";
import { RenderContext, RenderD1, RenderD1Diag, RenderD2, RenderD2Diag, RenderD3, RenderD3Diag, RenderD4, RenderD4Diag, RenderD5, RenderD5Diag, RenderD6, RenderD6Diag, RenderConsolidado } from "./dimensions";

export default function App() {
  const [apiUrl, setApiUrl] = useState(() => { try { return localStorage.getItem("ej_api_url") || ""; } catch { return ""; } });
  const [connected, setConnected] = useState(false);
  const [view, setView] = useState("setup");
  const [mentees, setMentees] = useState([]);
  const [activeMentee, setActiveMentee] = useState(null);
  const [roundsData, setRoundsData] = useState({});
  const [activeRound, setActiveRound] = useState("sem1");
  const [step, setStep] = useState(0);
  const [d, setD] = useState({});
  const [scores, setScores] = useState([0, 0, 0, 0, 0, 0]);
  const [meta, setMeta] = useState({ nome: "", resp: "", cidade: "", anos: "", teses: "", teseP: "", round: "sem1" });
  const [mesaStep, setMesaStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [newName, setNewName] = useState("");
  const [newEscritorio, setNewEscritorio] = useState("");
  const topRef = useRef(null);

  // Flow: Context, D1, D1-Diag, D2, D2-Diag, D3, D3-Diag, D4, D4-Diag, D5, D5-Diag, D6, D6-Diag, Consolidated
  const totalSteps = 14;

  useEffect(() => { if (apiUrl) testConnection(apiUrl); }, []);

  const set = useCallback((id, val) => setD(p => ({ ...p, [id]: val })), []);
  const setS = useCallback((i, val) => setScores(p => { const n = [...p]; n[i] = val; return n; }), []);
  const go = dir => { setStep(s => Math.max(0, Math.min(s + dir, totalSteps - 1))); topRef.current?.scrollIntoView({ behavior: "smooth" }); };
  const m = useMemo(() => calcAll(d), [d]);

  async function testConnection(url) {
    setLoading(true); setError("");
    try { const r = await pingApi(url); if (r.ok) { setConnected(true); try { localStorage.setItem("ej_api_url", url); } catch {} await loadMentees(url); setView("home"); } else setError("Resposta inesperada."); }
    catch { setError("Não foi possível conectar. Verifique a URL."); }
    setLoading(false);
  }
  async function loadMentees(url) { try { const r = await apiListMentees(url || apiUrl); setMentees(r.mentees || []); } catch {} }
  async function handleSearchMentee() {
    if (!searchEmail.trim()) return;
    setLoading(true); setError("");
    try {
      const r = await apiGetMentee(apiUrl, searchEmail.trim().toLowerCase());
      if (r.found) {
        const mt = { email: r.mentee.email, nome: r.mentee.nome, escritorio: r.mentee.escritorio, rounds: (r.diagnostics || []).map(d => d.round) };
        setActiveMentee(mt);
        const rd = {}; (r.diagnostics || []).forEach(diag => { rd[diag.round] = { d: diag.data, scores: diag.scores, meta: diag.meta, date: diag.date }; });
        setRoundsData(rd); setView("mentee");
      } else { setError("Email não encontrado. Cadastre o mentorado abaixo."); }
    } catch (e) { setError("Erro: " + e.message); }
    setLoading(false);
  }
  async function handleCreateMentee() {
    if (!searchEmail.trim() || !newName.trim()) return;
    setLoading(true); setError("");
    try {
      await apiSaveMentee(apiUrl, { email: searchEmail.trim().toLowerCase(), nome: newName.trim(), escritorio: newEscritorio.trim() });
      setActiveMentee({ email: searchEmail.trim().toLowerCase(), nome: newName.trim(), escritorio: newEscritorio.trim(), rounds: [] });
      setRoundsData({}); setView("mentee"); setNewName(""); setNewEscritorio(""); await loadMentees();
    } catch (e) { setError("Erro: " + e.message); }
    setLoading(false);
  }
  function handleStartRound(round) {
    setActiveRound(round); const ex = roundsData[round];
    if (ex) { setD(ex.d || {}); setScores(ex.scores || [0,0,0,0,0,0]); setMeta(ex.meta || { nome: activeMentee.escritorio, resp: activeMentee.nome, round }); }
    else { setD({}); setScores([0,0,0,0,0,0]); setMeta({ nome: activeMentee.escritorio, resp: activeMentee.nome, cidade: "", anos: "", teses: "", teseP: "", round }); }
    setStep(0); setMesaStep(0); setView("diag");
  }
  function handleViewRound(round) {
    const data = roundsData[round]; if (!data) return;
    setActiveRound(round); setD(data.d || {}); setScores(data.scores || [0,0,0,0,0,0]); setMeta(data.meta || {});
    setStep(totalSteps - 1); setMesaStep(0); setView("diag");
  }
  async function saveDiag() {
    if (!activeMentee) return; setLoading(true);
    const metrics = calcAll(d);
    const summary = { recMensal: metrics.recMensal, convGeral: metrics.convGeral, cac: metrics.cac, consc: metrics.consc };
    try {
      await apiSaveDiagnostic(apiUrl, { email: activeMentee.email, round: activeRound, scores, meta, data: d, metrics_summary: summary });
      setRoundsData(prev => ({ ...prev, [activeRound]: { d, scores, meta, date: new Date().toISOString() } }));
      setActiveMentee(prev => ({ ...prev, rounds: [...new Set([...(prev.rounds || []), activeRound])] }));
      await loadMentees(); alert("Diagnóstico salvo!");
    } catch (e) { setError("Erro ao salvar: " + e.message); }
    setLoading(false);
  }

  // ═══════ SETUP ═══════
  if (view === "setup" && !connected) return (
    <div style={{ fontFamily: "'Inter',sans-serif", background: C.navy, color: C.white, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ maxWidth: 480, padding: "2rem", animation: "fadeIn 0.5s" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}><Logo size={1.5} /></div>
        <Card><Label>Configuração</Label>
          <p style={{ color: C.muted, fontSize: "0.85rem", marginBottom: 16, lineHeight: 1.5 }}>Cole a URL do Google Apps Script para conectar à sua planilha de dados.</p>
          <input value={apiUrl} onChange={e => setApiUrl(e.target.value)} placeholder="https://script.google.com/macros/s/.../exec" style={{ background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 8, padding: "0.65rem 0.8rem", color: C.white, fontSize: "0.85rem", width: "100%", outline: "none", fontFamily: "inherit", marginBottom: 12 }} />
          {error && <p style={{ color: C.error, fontSize: "0.8rem", marginBottom: 8 }}>{error}</p>}
          {loading ? <Spinner /> : <Btn primary onClick={() => testConnection(apiUrl)} disabled={!apiUrl.trim()} style={{ width: "100%" }}>Conectar</Btn>}
        </Card>
      </div>
    </div>
  );

  // ═══════ HOME ═══════
  if (view === "home") return (
    <div style={{ fontFamily: "'Inter',sans-serif", background: C.navy, color: C.white, minHeight: "100vh" }}>
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "2rem 1.5rem", animation: "fadeIn 0.5s" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}><Logo size={1.4} /><p style={{ color: C.muted, fontSize: "0.85rem", marginTop: 12 }}>Digite o email do mentorado para buscar ou cadastrar.</p></div>
        <Card><Label>Buscar Mentorado</Label>
          <div style={{ display: "flex", gap: 8 }}>
            <input value={searchEmail} onChange={e => { setSearchEmail(e.target.value); setError(""); }} placeholder="email@mentorado.com" onKeyDown={e => e.key === "Enter" && handleSearchMentee()} style={{ flex: 1, background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 8, padding: "0.6rem 0.8rem", color: C.white, fontSize: "0.88rem", outline: "none", fontFamily: "inherit" }} />
            <Btn primary onClick={handleSearchMentee} disabled={loading}>Buscar</Btn>
          </div>
          {error && <div style={{ marginTop: 12 }}>
            <p style={{ color: C.warn, fontSize: "0.82rem", marginBottom: 12 }}>{error}</p>
            <Label color={C.slate}>Cadastrar Novo Mentorado</Label>
            <div style={{ display: "grid", gap: 8 }}>
              <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Nome do sócio/respondente" style={{ background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 8, padding: "0.55rem 0.8rem", color: C.white, fontSize: "0.88rem", outline: "none", fontFamily: "inherit" }} />
              <input value={newEscritorio} onChange={e => setNewEscritorio(e.target.value)} placeholder="Nome do escritório" style={{ background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 8, padding: "0.55rem 0.8rem", color: C.white, fontSize: "0.88rem", outline: "none", fontFamily: "inherit" }} />
              <Btn primary onClick={handleCreateMentee} disabled={!newName.trim()}>Cadastrar e Iniciar</Btn>
            </div>
          </div>}
          {loading && <Spinner />}
        </Card>
        {mentees.length > 0 && <>
          <Label color={C.slate}>{mentees.length} mentorado{mentees.length !== 1 ? "s" : ""} cadastrado{mentees.length !== 1 ? "s" : ""}</Label>
          <div style={{ display: "grid", gap: 8 }}>
            {mentees.map(mt => (
              <div key={mt.email} onClick={async () => { setSearchEmail(mt.email); setError(""); setLoading(true); try { const r = await apiGetMentee(apiUrl, mt.email); if (r.found) { setActiveMentee({ email: r.mentee.email, nome: r.mentee.nome, escritorio: r.mentee.escritorio, rounds: (r.diagnostics||[]).map(dd=>dd.round) }); const rd = {}; (r.diagnostics||[]).forEach(dd => { rd[dd.round] = { d: dd.data, scores: dd.scores, meta: dd.meta, date: dd.date }; }); setRoundsData(rd); setView("mentee"); } } catch {} setLoading(false); }}
                style={{ background: C.mid, border: `1px solid ${C.border}`, borderRadius: 10, padding: "0.8rem 1rem", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "border-color 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = C.teal} onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}>
                <div><p style={{ fontWeight: 600, fontSize: "0.9rem" }}>{mt.nome}</p><p style={{ color: C.muted, fontSize: "0.75rem" }}>{mt.escritorio} · {mt.email}</p></div>
                <div style={{ display: "flex", gap: 4 }}>{ROUNDS.map(r => { const done = (mt.rounds || []).includes(r); return <div key={r} style={{ width: 28, height: 28, borderRadius: 6, background: done ? `${C.teal}18` : C.bg2, border: `1px solid ${done ? C.teal : C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: "0.55rem", fontWeight: 700, color: done ? C.teal : C.slate }}>{r === "sem1" ? "S1" : r === "sem12" ? "12" : "24"}</span></div>; })}</div>
              </div>
            ))}
          </div>
        </>}
        <p style={{ color: C.slate, fontSize: "0.68rem", textAlign: "center", marginTop: 24, cursor: "pointer" }} onClick={() => { setConnected(false); setView("setup"); }}>⚙ Alterar conexão</p>
      </div>
    </div>
  );

  // ═══════ MENTEE ═══════
  if (view === "mentee" && activeMentee) {
    const completedRounds = ROUNDS.filter(r => roundsData[r]);
    const nextRound = ROUNDS.find(r => !roundsData[r]) || null;
    const lastData = completedRounds.length > 0 ? roundsData[completedRounds[completedRounds.length - 1]] : null;
    const lastScores = lastData?.scores || [0,0,0,0,0,0];
    const lastAvg = lastScores.reduce((a, b) => a + b, 0) / 6;
    return (
      <div style={{ fontFamily: "'Inter',sans-serif", background: C.navy, color: C.white, minHeight: "100vh" }}>
        <div style={{ maxWidth: 640, margin: "0 auto", padding: "2rem 1.5rem", animation: "fadeIn 0.4s" }}>
          <button onClick={() => { setError(""); setView("home"); }} style={{ background: "none", border: "none", color: C.muted, cursor: "pointer", fontFamily: "inherit", fontSize: "0.84rem", marginBottom: 16, padding: 0 }}>← Voltar para mentorados</button>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
            <div style={{ width: 56, height: 56, borderRadius: 12, background: `${C.teal}15`, border: `1px solid ${C.tealBorder}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "1.3rem", color: C.teal }}>{activeMentee.nome?.charAt(0)}</span>
            </div>
            <div><h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.4rem", fontWeight: 700 }}>{activeMentee.nome}</h2><p style={{ color: C.muted, fontSize: "0.85rem" }}>{activeMentee.escritorio} · {activeMentee.email}</p></div>
          </div>
          {lastData && <Card>
            <Label color={C.slate}>Último diagnóstico · {RL[completedRounds[completedRounds.length - 1]]}</Label>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ textAlign: "center" }}><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "2rem", fontWeight: 700, color: C.teal }}>{lastAvg.toFixed(1)}</p><p style={{ fontSize: "0.7rem", color: C.slate }}>/5</p></div>
              <div style={{ flex: 1, display: "flex", gap: 4 }}>{lastScores.map((s, i) => <div key={i} style={{ flex: 1, textAlign: "center" }}><div style={{ height: 40, background: C.bg2, borderRadius: 4, position: "relative", overflow: "hidden" }}><div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: `${(s / 5) * 100}%`, background: s <= 2 ? `${C.error}60` : s <= 3 ? `${C.warn}60` : `${C.teal}60`, borderRadius: 4 }} /></div><p style={{ fontSize: "0.5rem", color: C.slate, marginTop: 2 }}>{DIM[i].split(" ")[0]}</p></div>)}</div>
            </div>
          </Card>}
          <Label>Rodadas do Diagnóstico</Label>
          <div style={{ display: "grid", gap: 10 }}>
            {ROUNDS.map(r => { const data = roundsData[r]; const isNext = r === nextRound; return (
              <div key={r} style={{ background: C.mid, border: `1px solid ${data ? C.tealBorder : isNext ? `${C.teal}40` : C.border}`, borderRadius: 12, padding: "1rem 1.25rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                  <div><p style={{ fontWeight: 600, color: data ? C.white : C.muted }}>{RL[r]}</p>
                    {data && <p style={{ color: C.slate, fontSize: "0.72rem" }}>Preenchido em {new Date(data.date).toLocaleDateString("pt-BR")} · Média: {(data.scores.reduce((a, b) => a + b, 0) / 6).toFixed(1)}</p>}
                    {!data && isNext && <p style={{ color: C.teal, fontSize: "0.72rem" }}>Próxima rodada</p>}
                    {!data && !isNext && <p style={{ color: C.slate, fontSize: "0.72rem" }}>Aguardando rodadas anteriores</p>}
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {data && <Btn onClick={() => handleViewRound(r)}>Visualizar</Btn>}
                    {(isNext || data) && <Btn primary onClick={() => handleStartRound(r)}>{data ? "Refazer" : "Iniciar"}</Btn>}
                  </div>
                </div>
              </div>
            ); })}
          </div>
        </div>
      </div>
    );
  }

  // ═══════ DIAGNOSTIC FLOW ═══════
  const sharedProps = { d, set, scores, setS: setS, m, meta, setMeta };

  const steps = [
    () => <RenderContext {...sharedProps} mentee={activeMentee} />,
    () => <RenderD1 {...sharedProps} />,
    () => <RenderD1Diag {...sharedProps} />,
    () => <RenderD2 {...sharedProps} />,
    () => <RenderD2Diag {...sharedProps} />,
    () => <RenderD3 {...sharedProps} />,
    () => <RenderD3Diag {...sharedProps} />,
    () => <RenderD4 {...sharedProps} />,
    () => <RenderD4Diag {...sharedProps} />,
    () => <RenderD5 {...sharedProps} />,
    () => <RenderD5Diag {...sharedProps} />,
    () => <RenderD6 {...sharedProps} />,
    () => <RenderD6Diag {...sharedProps} />,
    () => <RenderConsolidado d={d} scores={scores} m={m} activeRound={activeRound} roundsData={roundsData} mesaStep={mesaStep} setMesaStep={setMesaStep} saveDiag={saveDiag} onBack={() => setView("mentee")} />,
  ];

  // Step labels for progress
  const stepLabels = ["Contexto", "D1", "D1✓", "D2", "D2✓", "D3", "D3✓", "D4", "D4✓", "D5", "D5✓", "D6", "D6✓", "Resultado"];
  const isDiagStep = [2, 4, 6, 8, 10, 12].includes(step);

  return (
    <div style={{ fontFamily: "'Inter',sans-serif", background: C.navy, color: C.white, minHeight: "100vh", fontSize: 15 }}>
      <div ref={topRef} />
      {/* HEADER */}
      <div className="no-print" style={{ padding: "0.8rem 1.5rem", borderBottom: `1px solid ${C.tealBorder}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ cursor: "pointer" }} onClick={() => setView("home")}><Logo /></div>
        {activeMentee && <span style={{ fontSize: "0.78rem", color: C.muted }}>{activeMentee.nome} · {RL[activeRound]}</span>}
      </div>
      {/* PROGRESS */}
      <div className="no-print" style={{ padding: "0.5rem 1.5rem", display: "flex", gap: 2 }}>
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div key={i} onClick={() => setStep(i)} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= step ? (isDiagStep && i === step ? C.teal : i <= step ? C.teal : C.border) : C.border, cursor: "pointer", transition: "all 0.3s" }} />
        ))}
      </div>
      {/* CONTENT */}
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "1.5rem", animation: "fadeIn 0.4s" }} key={step}>
        {steps[step]?.()}
        {/* NAV */}
        <div className="no-print" style={{ display: "flex", justifyContent: "space-between", marginTop: 24, paddingTop: 16, borderTop: `1px solid ${C.border}` }}>
          <Btn onClick={() => step === 0 ? setView("mentee") : go(-1)}>← {step === 0 ? "Voltar" : "Anterior"}</Btn>
          <span style={{ color: C.slate, fontSize: "0.72rem", alignSelf: "center" }}>
            {Math.ceil((step + 1) / 2)} / {Math.ceil(totalSteps / 2)}
          </span>
          {step < totalSteps - 1
            ? <Btn primary onClick={() => { if (step === totalSteps - 2) saveDiag(); go(1); }}>{isDiagStep ? "Próxima Dimensão →" : step === totalSteps - 2 ? "Ver Resultado" : "Ver Diagnóstico →"}</Btn>
            : <Btn primary onClick={saveDiag}>Salvar Diagnóstico</Btn>
          }
        </div>
      </div>
    </div>
  );
}
