export const C = {
  navy: "#0F1B2D", mid: "#1A2B42", light: "#1E3A5F", teal: "#2DD4BF",
  slate: "#64748B", muted: "#94A3B8", white: "#FFFFFF",
  success: "#22C55E", warn: "#F59E0B", error: "#EF4444", info: "#3B82F6",
  bg2: "rgba(255,255,255,0.06)", border: "rgba(255,255,255,0.08)",
  tealBg: "rgba(45,212,191,0.06)", tealBorder: "rgba(45,212,191,0.2)",
};
export const DIM = ["Visão de Negócio", "Geração de Demanda", "Qualificação e Pipeline", "Conversão e Fechamento", "Métricas e Inteligência", "Operação e Escalabilidade"];
export const DIM_Q = [
  "Você enxerga o escritório como um negócio escalável ou como uma prática profissional?",
  "Como o escritório atrai potenciais clientes de forma previsível?",
  "Como o escritório decide em quem investir tempo e acompanha essas oportunidades?",
  "O escritório tem um processo estruturado para transformar oportunidade em contrato?",
  "O escritório toma decisões comerciais com base em dados ou em sensação?",
  "A operação comercial funciona se o sócio parar de vender pessoalmente?",
];
export const SL = ["", "Inexistente", "Intuitivo", "Básico", "Estruturado", "Otimizado"];
export const SD = ["", "Nenhum processo implementado nesta área.", "Existe alguma ação, mas sem processo definido.", "Algo foi montado, mas é parcial ou inconsistente.", "Processo definido, documentado e executado com regularidade.", "Processo estruturado, medido e continuamente melhorado com base em dados."];
export const ROUNDS = ["sem1", "sem12", "sem24"];
export const RL = { sem1: "Semana 1", sem12: "Semana 12", sem24: "Semana 24" };
// Benchmarks — funnel padrão aula inaugural
// Lead 250 → 70% Qualificada 175 → 60% SQL 105 → 65% Oportunidade 68 → 35% Venda 24
// End-to-end: 24/250 = 9.6%
export const BENCH = {
  e2e: { lo: 2.5, hi: 9.6 },
  lq: { lo: 30, hi: 70 },   // Lead → Qualificada
  qs: { lo: 25, hi: 60 },   // Qualificada → SQL
  so: { lo: 30, hi: 65 },   // SQL → Oportunidade
  os: { lo: 15, hi: 35 },   // Oportunidade → Venda
  roas: 3,
};
export const fR = v => v == null ? "—" : `R$ ${Math.round(v).toLocaleString("pt-BR")}`;
export const fP = v => v == null ? "—" : `${v.toFixed(1)}%`;
export const fN = v => v == null ? "—" : v.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
export const gn = (d, id) => { const v = d[id]; return (v === "" || v == null || d[id + "_dk"]) ? null : parseFloat(v); };
export const has = (d, id) => d[id] != null && d[id] !== "" && !d[id + "_dk"];
