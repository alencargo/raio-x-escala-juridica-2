import { C, DIM, DIM_Q, BENCH, RL, ROUNDS, SL, SD, fR, fP, fN, gn, has } from "./config";
import { Card, Label, Heading, Sep, Metric, Insight, Opt, MultiOpt, NumIn, ScoreBar, Question, TextArea, FunnelViz, Btn } from "./ui";
import { sugScore, scoreJustification } from "./metrics";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, BarChart, Bar, XAxis, YAxis, Cell } from "recharts";

export function RenderContext({ meta, setMeta, mentee }) {
  return <>
    <Label>Informações do Escritório</Label>
    <Heading sub="Vamos começar com os dados básicos do escritório para contextualizar o diagnóstico.">Dados de Contexto · {mentee?.nome}</Heading>
    {[["nome","Nome do escritório"],["resp","Nome do respondente e cargo"],["cidade","Cidade e estado"],["anos","Há quantos anos o escritório existe?"],["teseP","Qual tese o escritório considera a principal?"]].map(([k,l])=>(
      <div key={k} style={{marginBottom:14}}>
        <p style={{fontSize:"0.8rem",color:C.muted,marginBottom:5}}>{l}</p>
        <input value={meta[k]||""} onChange={e=>setMeta(p=>({...p,[k]:e.target.value}))} style={{background:C.bg2,border:`1px solid ${C.border}`,borderRadius:8,padding:"0.6rem 0.85rem",color:C.white,fontSize:"0.88rem",width:"100%",outline:"none",fontFamily:"inherit"}} />
      </div>
    ))}
    <div style={{marginBottom:14}}>
      <p style={{fontSize:"0.8rem",color:C.muted,marginBottom:5}}>Descreva brevemente as teses escaláveis que o escritório trabalha</p>
      <TextArea value={meta.teses} onChange={v=>setMeta(p=>({...p,teses:v}))} placeholder="Ex: Reajuste abusivo de plano de saúde, revisão de benefícios INSS..." />
    </div>
  </>;
}

export function RenderD1({ d, set, scores, setS, m }) {
  const sc = sugScore(0, d);
  return <>
    <Label>Dimensão 1 de 6</Label>
    <Heading sub={DIM_Q[0]}>{DIM[0]}</Heading>

    <Label color={C.slate}>Visão Estratégica</Label>
    <Question q="Hoje, o escritório consegue identificar qual das suas teses é a mais rentável?">
      {["Sim — temos dados concretos de faturamento e custo por tese", "Temos uma percepção de qual é, mas sem números separados", "Não conseguimos diferenciar — tudo entra como faturamento único do escritório"].map(o=><Opt key={o} label={o} active={d["1_1"]===o} onClick={()=>set("1_1",o)} />)}
    </Question>
    <Question q="O escritório possui metas de crescimento definidas para os próximos 12 meses?">
      {["Sim, com metas numéricas específicas (ex: faturar R$ X, fechar Y contratos/mês)", "Sim, mas são genéricas (ex: 'crescer', 'captar mais clientes')", "Não temos metas definidas para os próximos 12 meses"].map(o=><Opt key={o} label={o} active={d["1_3"]===o} onClick={()=>set("1_3",o)} />)}
    </Question>
    <Question q="O escritório já realizou alguma análise de viabilidade econômica das teses? (custo de aquisição, ticket médio, taxa de êxito, prazo de retorno)">
      {["Sim, temos esses números documentados e atualizados", "Já pensamos nisso, mas nunca estruturamos o cálculo", "Nunca fizemos esse tipo de análise"].map(o=><Opt key={o} label={o} active={d["1_3a"]===o} onClick={()=>set("1_3a",o)} />)}
    </Question>
    <Question q="Como o escritório organiza os dados financeiros das diferentes teses?">
      {["Cada tese tem faturamento, custos e indicadores separados — tratamos como unidades independentes", "Separamos o faturamento por tese, mas os custos são todos juntos", "Não separamos — tudo é contabilizado como 'o escritório'"].map(o=><Opt key={o} label={o} active={d["1_4"]===o} onClick={()=>set("1_4",o)} />)}
    </Question>

    <Sep /><Label color={C.slate}>Conhecimento do Cliente Ideal (ICP)</Label>
    <Question q="O escritório consegue descrever, com critérios objetivos, quem é o cliente ideal da tese principal? (perfil demográfico, situação específica, faixa de renda, localização)">
      {["Sim — temos critérios claros e objetivos documentados", "Temos uma descrição genérica (ex: 'pessoas com plano de saúde'), mas sem critérios específicos", "Não temos clareza de quem é o cliente ideal"].map(o=><Opt key={o} label={o} active={d["1_5"]===o} onClick={()=>set("1_5",o)} />)}
    </Question>
    <Question q="O escritório sabe identificar onde esse público-alvo está? (quais canais consome, onde busca informação, em quais comunidades participa)">
      {["Sim — conseguimos nomear pelo menos 3 lugares específicos onde encontrar esse público", "Temos uma ideia geral, mas sem locais específicos mapeados", "Não sabemos onde esse público está"].map(o=><Opt key={o} label={o} active={d["1_6"]===o} onClick={()=>set("1_6",o)} />)}
    </Question>
    <Question q="Quando um potencial cliente chega ao escritório, normalmente qual é o nível de consciência dele sobre o problema jurídico?">
      {["Já sabe que tem um direito e está ativamente procurando um advogado para resolver", "Sabe que tem um problema, mas ainda não sabe que tem um direito jurídico", "Não sabe que tem um problema — nós precisamos despertar essa consciência"].map(o=><Opt key={o} label={o} active={d["1_7c"]===o} onClick={()=>set("1_7c",o)} />)}
    </Question>

    <Sep /><Label color={C.slate}>Dados do Escritório</Label>
    <NumIn label="Qual o valor total em honorários contratados nos últimos 3 meses? (contratos assinados, independente de já ter recebido)" prefix="R$" value={d["1_8"]} dk={d["1_8_dk"]} onVal={v=>set("1_8",v)} onDk={v=>set("1_8_dk",v)} hasDk />
    <NumIn label="Quantos sócios o escritório tem?" value={d["1_9"]} onVal={v=>set("1_9",v)} />
    <NumIn label="Quantas pessoas no total trabalham no escritório? (sócios + advogados + administrativo)" value={d["1_10"]} onVal={v=>set("1_10",v)} />
    <NumIn label="Qual o valor médio do contrato/honorário por caso da tese principal?" prefix="R$" value={d["1_11"]} onVal={v=>set("1_11",v)} />
    <NumIn label="Quantos contratos da tese principal foram assinados nos últimos 3 meses?" value={d["1_12"]} dk={d["1_12_dk"]} onVal={v=>set("1_12",v)} onDk={v=>set("1_12_dk",v)} hasDk />
    <NumIn label="Qual a taxa histórica de sucesso dos casos da tese principal? (% de êxito)" value={d["1_13"]} dk={d["1_13_dk"]} onVal={v=>set("1_13",v)} onDk={v=>set("1_13_dk",v)} suffix="%" hasDk />
    <NumIn label="Qual o prazo médio entre a assinatura do contrato e o recebimento dos honorários?" value={d["1_14"]} dk={d["1_14_dk"]} onVal={v=>set("1_14",v)} onDk={v=>set("1_14_dk",v)} suffix="meses" hasDk />
    <NumIn label="Quantos processos/casos ativos o escritório tem atualmente? (total)" value={d["1_15"]} dk={d["1_15_dk"]} onVal={v=>set("1_15",v)} onDk={v=>set("1_15_dk",v)} hasDk />
    <NumIn label="Desses processos ativos, quantos são da tese principal?" value={d["1_16"]} dk={d["1_16_dk"]} onVal={v=>set("1_16",v)} onDk={v=>set("1_16_dk",v)} hasDk />

    <Sep /><Label color={C.slate}>Visão de Futuro</Label>
    <Question q="Como você enxerga o futuro do escritório nos próximos 2 a 3 anos? O que precisaria mudar na operação para chegar lá?">
      <TextArea value={d["1_open"]} onChange={v=>set("1_open",v)} placeholder="Descreva sua visão e os principais desafios que enxerga..." />
    </Question>
  </>;
}

export function RenderD1Diag({ d, m, scores, setS }) {
  const sc = sugScore(0, d);
  return <Card glow>
    <Label>Diagnóstico · Visão de Negócio</Label>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:10,marginBottom:16}}>
      <Metric label="Receita mensal" value={fR(m.recMensal)} sub="honorários contratados" />
      <Metric label="Per capita" value={fR(m.fatPC)} sub="por pessoa/mês" />
      {m.procPP!=null&&<Metric label="Processos/pessoa" value={fN(m.procPP)} sub="carga operacional" />}
      {m.concTese!=null&&<Metric label="Concentração" value={fP(m.concTese)} sub="na tese principal" />}
    </div>

    {d["1_5"] && <Insight icon="🎯" type={d["1_5"]?.includes("claros") ? "success" : "warn"}>
      {d["1_5"]?.includes("claros")
        ? "O ICP está definido com critérios objetivos. Isso permite direcionar canais e abordagens com precisão, reduzindo desperdício em leads sem perfil."
        : d["1_5"]?.includes("genérica")
        ? "O ICP está definido de forma genérica. Sem critérios específicos, a escolha de canais de aquisição e a construção de mensagens ficam imprecisas — o escritório atrai volume, mas sem garantia de qualidade."
        : "O ICP não está definido. Toda ação de aquisição sem clareza de quem é o cliente ideal é um investimento às cegas — tempo e dinheiro gastos sem direcionamento."}
    </Insight>}

    {d["1_7c"] && <Insight icon="🧠" type="info">
      {d["1_7c"]?.includes("procurando")
        ? "O lead chega aquecido — já reconhece o problema e busca solução ativamente. Isso configura uma operação de captura de demanda, que favorece ciclos de venda mais curtos e taxas de conversão mais altas."
        : d["1_7c"]?.includes("não sabe que tem um direito")
        ? "O lead sabe que tem um problema mas não sabe que tem um direito. Isso exige uma etapa de educação antes da venda — o ciclo é mais longo e a abordagem precisa despertar a consciência do direito antes de apresentar a solução."
        : "O lead não sabe que tem um problema. Isso configura uma operação de criação de demanda — o escritório precisa investir em conteúdo e educação para gerar consciência antes de qualquer conversão. O custo de aquisição tende a ser significativamente maior."}
    </Insight>}

    {d["1_4"] && <Insight icon="📊" type={d["1_4"]?.includes("custos e indicadores") ? "success" : "tip"}>
      {d["1_4"]?.includes("custos e indicadores")
        ? "O escritório já trata as teses como unidades de negócio separadas. Essa visão permite decisões de investimento e escala baseadas em dados reais de cada tese."
        : d["1_4"]?.includes("Separamos o faturamento")
        ? "O faturamento é separado por tese, mas os custos são compartilhados. Sem separar custos, é impossível saber qual tese realmente dá lucro e qual escalar."
        : "Tudo é contabilizado como 'o escritório'. Sem separação, não há como saber qual tese é mais rentável, onde investir mais e o que eventualmente descontinuar."}
    </Insight>}

    <ScoreBar score={scores[0]} suggested={sc} justification={scoreJustification(0, sc, d)} onChange={v=>setS(0,v)} />
  </Card>;
}

export function RenderD2({ d, set, scores, setS, m }) {
  const channels = d["2_1"] || [];
  const hasInd = channels.includes("Indicação"), hasTP = channels.includes("Tráfego pago"), hasEv = channels.includes("Eventos e networking"), hasOrg = channels.includes("Conteúdo orgânico"), hasProsp = channels.includes("Prospecção ativa"), hasPar = channels.includes("Parcerias");
  const tpAtivo = d["2_11t"] && !d["2_11t"]?.includes("parei");
  const toggle = (id, o) => { const c = d[id] || []; set(id, c.includes(o) ? c.filter(x => x !== o) : [...c, o]); };

  return <>
    <Label>Dimensão 2 de 6</Label><Heading sub={DIM_Q[1]}>{DIM[1]}</Heading>
    <Question q="Quais canais o escritório utiliza atualmente para atrair novos clientes? (marque todos que se aplicam)">
      {["Indicação","Tráfego pago","Prospecção ativa","Conteúdo orgânico","Eventos e networking","Parcerias"].map(o=><MultiOpt key={o} label={o} active={channels.includes(o)} onClick={()=>toggle("2_1",o)} />)}
    </Question>
    <Question q="Quem é o principal responsável por trazer novos clientes ao escritório hoje?">
      {["Apenas o(s) sócio(s) — ninguém mais atua nisso","Sócios e advogados participam, porém sem processo definido","Temos alguém que ajuda, mas sem metas ou processo claro","Temos pessoa ou equipe dedicada com metas e processo definido","Terceirizamos para agência, SDR externo ou parceiro"].map(o=><Opt key={o} label={o} active={d["2_2r"]===o} onClick={()=>set("2_2r",o)} />)}
    </Question>
    <Question q="O escritório diferencia claramente o processo de gerar contatos (atração) do processo de transformar contatos em clientes (conversão)?">
      {["Sim — são processos separados com responsáveis e métricas diferentes","Entendo a diferença, mas na prática tratamos como uma coisa só","Para nós, tudo é 'venda' — não separamos essas etapas"].map(o=><Opt key={o} label={o} active={d["2_3d"]===o} onClick={()=>set("2_3d",o)} />)}
    </Question>
    <NumIn label="Quantos novos contatos ou leads entraram no escritório no último mês? (total, de todas as fontes)" value={d["2_4"]} dk={d["2_4_dk"]} onVal={v=>set("2_4",v)} onDk={v=>set("2_4_dk",v)} hasDk />
    <NumIn label="Quanto o escritório investiu no total em aquisição de clientes no último mês? (tráfego + ferramentas + SDR + agência + eventos)" prefix="R$" value={d["2_10"]} dk={d["2_10_dk"]} onVal={v=>set("2_10",v)} onDk={v=>set("2_10_dk",v)} hasDk />

    {hasInd&&<><Sep/><Label color={C.warn}>Canal: Indicação</Label>
      <Question q="As indicações que o escritório recebe vêm de fontes que vocês conhecem e acompanham?">
        {["Sim — conheço e acompanho todas as principais fontes de indicação","Conheço algumas fontes, mas não acompanho com frequência","Não temos padrão nem acompanhamento — as indicações simplesmente aparecem"].map(o=><Opt key={o} label={o} active={d["2_5i"]===o} onClick={()=>set("2_5i",o)}/>)}
      </Question>
      <Question q="O escritório cultiva ativamente essas fontes de indicação? (mantém contato regular, oferece contrapartida, tem programa de indicação)">
        {["Sim, de forma estruturada e regular","Fazemos de vez em quando, sem rotina definida","As indicações simplesmente acontecem — não fazemos nada ativo"].map(o=><Opt key={o} label={o} active={d["2_6i"]===o} onClick={()=>set("2_6i",o)}/>)}
      </Question>
      <NumIn label="Quantos leads vieram de indicação no último mês?" value={d["2_7"]} dk={d["2_7_dk"]} onVal={v=>set("2_7",v)} onDk={v=>set("2_7_dk",v)} hasDk/>
      <NumIn label="Desses leads de indicação, quantos se tornaram contratos assinados nos últimos 3 meses?" value={d["2_8i"]} dk={d["2_8i_dk"]} onVal={v=>set("2_8i",v)} onDk={v=>set("2_8i_dk",v)} hasDk/>
      <NumIn label="Qual o ticket médio dos contratos que vieram de indicação? (deixe em branco se for o mesmo do geral)" prefix="R$" value={d["2_9i"]} onVal={v=>set("2_9i",v)}/>
      <NumIn label="Quanto o escritório gasta por mês cultivando fontes de indicação? (almoços, presentes, comissões, eventos de relacionamento)" prefix="R$" value={d["2_10i"]} dk={d["2_10i_dk"]} onVal={v=>set("2_10i",v)} onDk={v=>set("2_10i_dk",v)} hasDk/>
      <Card><Label>Indicação · Diagnóstico</Label>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:8,marginBottom:10}}>
          {m.ind.pct!=null&&<Metric label="% dos leads" value={fP(m.ind.pct)} color={m.ind.pct>70?C.warn:C.teal}/>}
          {m.ind.cac!=null&&<Metric label="CAC" value={fR(m.ind.cac)} sub="por contrato"/>}
          {m.ind.roi!=null&&<Metric label="ROI" value={`${m.ind.roi.toFixed(1)}x`} color={m.ind.roi>=2?C.success:m.ind.roi>=0?C.warn:C.error}/>}
        </div>
        {m.ind.pct!=null&&m.ind.pct>70&&<Insight icon="⚠️" type="warn">{fP(m.ind.pct)} dos leads vêm de indicação. É um canal de alta qualidade, mas que não escala linearmente — se uma fonte reduzir o volume de indicações, o impacto é direto e imediato no faturamento. Diversificar canais reduz esse risco.</Insight>}
        {d["2_6i"]?.includes("simplesmente")&&<Insight icon="💡" type="tip">As indicações chegam passivamente. Estruturar um programa ativo (contato regular com fontes, contrapartidas claras, pedido explícito de indicação) pode estabilizar e até aumentar esse volume sem depender da sorte.</Insight>}
        {!has(d,"2_8i")&&<Insight icon="📋" type="info">O escritório não mapeia quantos contratos vêm especificamente de indicação. Sem esse rastreamento, é impossível calcular o ROI real do canal e comparar com outras fontes.</Insight>}
      </Card>
    </>}

    {hasTP&&<><Sep/><Label color={C.info}>Canal: Tráfego Pago</Label>
      <Question q="Qual a situação atual do tráfego pago no escritório?">
        {["Rodamos de forma contínua (todos os meses)","Rodamos de forma esporádica (liga e desliga)","Já tentamos, mas paramos"].map(o=><Opt key={o} label={o} active={d["2_11t"]===o} onClick={()=>set("2_11t",o)}/>)}
      </Question>
      {d["2_11t"]?.includes("paramos")&&<Question q="Qual foi o principal motivo de ter parado?">
        {["Os leads que chegavam não tinham perfil ou não fechavam","O custo era alto demais sem retorno visível","Não sabíamos otimizar e os resultados não melhoravam","Outro motivo"].map(o=><Opt key={o} label={o} active={d["2_12t"]===o} onClick={()=>set("2_12t",o)}/>)}
      </Question>}
      {tpAtivo&&<>
        <NumIn label="Quanto o escritório investiu em tráfego pago no último mês?" prefix="R$" value={d["2_14t"]} onVal={v=>set("2_14t",v)}/>
        <NumIn label="Quantos leads o tráfego pago gerou no último mês?" value={d["2_15t"]} dk={d["2_15t_dk"]} onVal={v=>set("2_15t",v)} onDk={v=>set("2_15t_dk",v)} hasDk/>
        <NumIn label="Desses leads de tráfego, quantos se tornaram contratos assinados no último mês?" value={d["2_16t"]} dk={d["2_16t_dk"]} onVal={v=>set("2_16t",v)} onDk={v=>set("2_16t_dk",v)} hasDk/>
        <NumIn label="Qual o valor total dos contratos que vieram de tráfego pago no último mês?" prefix="R$" value={d["2_17t"]} dk={d["2_17t_dk"]} onVal={v=>set("2_17t",v)} onDk={v=>set("2_17t_dk",v)} hasDk/>
      </>}
      <Card><Label>Tráfego Pago · Diagnóstico</Label>
        {d["2_11t"]?.includes("paramos")?
          <Insight icon="🔍" type="info">{d["2_12t"]?.includes("perfil")?"Quando os leads 'não servem', o problema geralmente está na qualificação e no processo comercial, não no tráfego em si. Com um processo de qualificação estruturado, os mesmos leads podem converter de forma muito diferente.":"O tráfego foi pausado. Vale reavaliar quando o processo comercial estiver estruturado — o resultado muda completamente quando o que vem depois do lead está ajustado."}</Insight>
        :<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:8}}>
          {m.tp.cpl!=null&&<Metric label="CPL" value={fR(m.tp.cpl)} sub="custo por lead"/>}
          {m.tp.roas!=null&&<Metric label="ROAS" value={`${m.tp.roas.toFixed(1)}x`} color={m.tp.roas>=3?C.success:m.tp.roas>=1?C.warn:C.error} sub={`bench: ≥${BENCH.roas}x`}/>}
          {m.tp.roi!=null&&<Metric label="ROI" value={`${m.tp.roi.toFixed(1)}x`} color={m.tp.roi>=2?C.success:m.tp.roi>=0?C.warn:C.error}/>}
        </div>}
        {!has(d,"2_17t")&&tpAtivo&&<Insight icon="📋" type="info">O valor dos contratos vindos de tráfego não está sendo mapeado. Sem esse dado, é impossível calcular o ROAS — você não sabe se cada real investido está se pagando.</Insight>}
      </Card>
    </>}

    {hasEv&&<><Sep/><Label color={C.success}>Canal: Eventos e Networking</Label>
      <Question q="Com que frequência o escritório participa de eventos onde encontra potenciais clientes?">{["Semanalmente","Mensalmente","Trimestralmente","De forma esporádica, sem frequência definida"].map(o=><Opt key={o} label={o} active={d["2_18e"]===o} onClick={()=>set("2_18e",o)}/>)}</Question>
      <NumIn label="Qual o gasto médio por evento? (inscrição + viagem + hospedagem + material + stand)" prefix="R$" value={d["2_19e"]} onVal={v=>set("2_19e",v)}/>
      <NumIn label="Quantos contatos relevantes o escritório gera em média por evento?" value={d["2_20e"]} dk={d["2_20e_dk"]} onVal={v=>set("2_20e",v)} onDk={v=>set("2_20e_dk",v)} hasDk/>
      <NumIn label="Desses contatos de eventos, quantos se tornaram contratos nos últimos 3 meses?" value={d["2_21e"]} dk={d["2_21e_dk"]} onVal={v=>set("2_21e",v)} onDk={v=>set("2_21e_dk",v)} hasDk/>
      <NumIn label="Qual o valor total dos contratos fechados que vieram de eventos nos últimos 3 meses?" prefix="R$" value={d["2_22e"]} dk={d["2_22e_dk"]} onVal={v=>set("2_22e",v)} onDk={v=>set("2_22e_dk",v)} hasDk/>
      <Question q="O que acontece com os contatos que o escritório faz nos eventos?">{["Entram numa cadência de follow-up estruturada","Recebem um follow-up informal nos dias seguintes","Ficam numa lista ou planilha para contato futuro","Nada estruturado — dependemos de eles entrarem em contato"].map(o=><Opt key={o} label={o} active={d["2_23e"]===o} onClick={()=>set("2_23e",o)}/>)}</Question>
      {(m.ev.roi!=null||d["2_23e"]?.includes("Nada"))&&<Card><Label>Eventos · Diagnóstico</Label>
        {m.ev.invMes!=null&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:8,marginBottom:10}}><Metric label="Invest./mês" value={fR(m.ev.invMes)}/>{m.ev.roi!=null&&<Metric label="ROI" value={`${m.ev.roi.toFixed(1)}x`} color={m.ev.roi>=2?C.success:m.ev.roi>=0?C.warn:C.error}/>}</div>}
        {d["2_23e"]?.includes("Nada")&&<Insight icon="💡" type="warn">Os contatos de eventos não recebem follow-up estruturado. O investimento no evento (tempo + dinheiro) já foi feito — o potencial de retorno está todo no que acontece depois. Sem follow-up, a maioria desses contatos esfria e se perde.</Insight>}
      </Card>}
    </>}

    {hasOrg&&<><Sep/><Label color={C.success}>Canal: Conteúdo Orgânico</Label>
      <Question q="Com que frequência o escritório publica conteúdo nas redes ou plataformas digitais?">{["Diariamente","Semanalmente","De forma esporádica","Raramente publicamos"].map(o=><Opt key={o} label={o} active={d["2_24o"]===o} onClick={()=>set("2_24o",o)}/>)}</Question>
      <Question q="Esse conteúdo gera contatos de potenciais clientes para o escritório?">{["Sim, gera contatos regularmente","Gera contatos de vez em quando","Não sabemos se gera ou nunca gerou"].map(o=><Opt key={o} label={o} active={d["2_25og"]===o} onClick={()=>set("2_25og",o)}/>)}</Question>
      {d["2_25og"]&&!d["2_25og"]?.includes("sabemos")&&<><NumIn label="Quantos leads vieram de conteúdo orgânico no último mês?" value={d["2_26o"]} dk={d["2_26o_dk"]} onVal={v=>set("2_26o",v)} onDk={v=>set("2_26o_dk",v)} hasDk/><NumIn label="Desses, quantos se tornaram contratos no último mês?" value={d["2_26oc"]} dk={d["2_26oc_dk"]} onVal={v=>set("2_26oc",v)} onDk={v=>set("2_26oc_dk",v)} hasDk/></>}
      {d["2_25og"]?.includes("sabemos")&&<Insight icon="💡" type="warn">O escritório publica conteúdo mas não sabe se gera leads. Conteúdo sem rastreamento de resultado é investimento de tempo sem retorno mensurável — vale implementar mecanismos simples de captação (link na bio, CTA nos posts, formulário).</Insight>}
    </>}

    {hasProsp&&<><Sep/><Label color={C.info}>Canal: Prospecção Ativa</Label>
      <Question q="Com que frequência o escritório realiza prospecção ativa (abordar potenciais clientes diretamente)?">{["Diariamente, com meta de abordagens definida","Algumas vezes por semana, sem meta fixa","Quando sobra tempo na agenda"].map(o=><Opt key={o} label={o} active={d["2_28p"]===o} onClick={()=>set("2_28p",o)}/>)}</Question>
      <Question q="O escritório utiliza scripts ou templates definidos para as abordagens de prospecção?">{["Sim — usamos de forma consistente e testamos variações","Temos algo escrito, mas na prática cada abordagem sai diferente","Não temos scripts ou templates"].map(o=><Opt key={o} label={o} active={d["2_29p"]===o} onClick={()=>set("2_29p",o)}/>)}</Question>
      <NumIn label="Quantas abordagens de prospecção o escritório faz por semana, em média?" value={d["2_30p"]} onVal={v=>set("2_30p",v)}/>
      <NumIn label="Dessas abordagens, quantas respostas positivas recebe por semana? (lead demonstra interesse)" value={d["2_31p"]} dk={d["2_31p_dk"]} onVal={v=>set("2_31p",v)} onDk={v=>set("2_31p_dk",v)} hasDk/>
      <NumIn label="Quanto o escritório gasta por mês em ferramentas e custos de prospecção? (telefone, plataformas, listas)" prefix="R$" value={d["2_31pa"]} dk={d["2_31pa_dk"]} onVal={v=>set("2_31pa",v)} onDk={v=>set("2_31pa_dk",v)} hasDk/>
      <NumIn label="Das respostas positivas, quantas se tornaram contratos nos últimos 3 meses?" value={d["2_31pb"]} dk={d["2_31pb_dk"]} onVal={v=>set("2_31pb",v)} onDk={v=>set("2_31pb_dk",v)} hasDk/>
      {(d["2_29p"]?.includes("Não")||d["2_28p"]?.includes("sobra"))&&<Card><Label>Prospecção · Diagnóstico</Label>
        {d["2_29p"]?.includes("Não")&&<Insight icon="💡" type="tip">A prospecção acontece sem scripts definidos. Scripts bem escritos e personalizados podem dobrar a taxa de resposta — a diferença entre "mensagem genérica ignorada" e "abordagem que gera conversa".</Insight>}
        {d["2_28p"]?.includes("sobra")&&<Insight icon="⚠️" type="warn">A prospecção acontece "quando sobra tempo". Sem consistência diária, não é um processo — é uma tentativa esporádica. A previsibilidade de resultado vem da repetição disciplinada, não do esforço eventual.</Insight>}
      </Card>}
    </>}

    {hasPar&&<><Sep/><Label color={C.success}>Canal: Parcerias</Label>
      <NumIn label="Quanto o escritório investe por mês nessas parcerias? (comissão, mensalidade, patrocínio, contrapartida)" prefix="R$" value={d["2_33r"]} dk={d["2_33r_dk"]} onVal={v=>set("2_33r",v)} onDk={v=>set("2_33r_dk",v)} hasDk/>
      <NumIn label="Quantos leads vieram de parcerias no último mês?" value={d["2_34r"]} dk={d["2_34r_dk"]} onVal={v=>set("2_34r",v)} onDk={v=>set("2_34r_dk",v)} hasDk/>
      <NumIn label="Quantos contratos vieram de parcerias nos últimos 3 meses?" value={d["2_35r"]} dk={d["2_35r_dk"]} onVal={v=>set("2_35r",v)} onDk={v=>set("2_35r_dk",v)} hasDk/>
      <NumIn label="Qual o valor total dos contratos de parcerias nos últimos 3 meses?" prefix="R$" value={d["2_36r"]} dk={d["2_36r_dk"]} onVal={v=>set("2_36r",v)} onDk={v=>set("2_36r_dk",v)} hasDk/>
      <Question q="O ticket médio dos contratos de parcerias é diferente dos outros canais?">{["Mesmo perfil e ticket","O ticket tende a ser menor","O ticket tende a ser maior"].map(o=><Opt key={o} label={o} active={d["2_36rt"]===o} onClick={()=>set("2_36rt",o)}/>)}</Question>
      {d["2_36rt"]?.includes("menor")&&<Insight icon="⚠️" type="warn">As parcerias geram leads com ticket médio menor. Mesmo com CPL baixo, o ROI real pode ser inferior ao de outros canais — vale avaliar se o custo operacional de processar esses casos compensa a receita gerada.</Insight>}
    </>}

    <Sep/><Question q="Descreva como um potencial cliente chega ao escritório hoje. Do primeiro contato até a primeira conversa com alguém do escritório, o que acontece? Quem faz o quê?"><TextArea value={d["2_open"]} onChange={v=>set("2_open",v)}/></Question>
  </>;
}

export function RenderD2Diag({ d, m, scores, setS }) {
  const channels = d["2_1"] || [];
  const sc = sugScore(1, d);
  const hasInd = channels.includes("Indicação"), hasTP = channels.includes("Tráfego pago") && d["2_11t"] && !d["2_11t"]?.includes("parei");
  const hasEv = channels.includes("Eventos e networking"), hasPar = channels.includes("Parcerias");
  return <Card glow>
    <Label>Diagnóstico · Geração de Demanda</Label>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:10,marginBottom:16}}>
      <Metric label="Leads/mês" value={has(d,"2_4")?fN(gn(d,"2_4")):"—"} sub="todas as fontes"/>
      <Metric label="Canais ativos" value={channels.length} sub={channels.length<=1?"risco alto":channels.length<=2?"diversificar":"boa diversidade"}/>
      {m.cplGeral!=null&&<Metric label="CPL geral" value={fR(m.cplGeral)} sub="custo por lead"/>}
    </div>
    {d["2_3d"]?.includes("tudo")&&<Insight icon="⚠️" type="warn">O escritório trata atração e conversão como "tudo é venda". Sem separar essas etapas, é impossível identificar onde o funil está vazando — se o problema é gerar contatos ou converter quem já chegou. Essa separação é uma das primeiras estruturas que vamos construir na mentoria.</Insight>}

    {/* ROI por canal table */}
    {(hasInd||hasTP||hasEv||hasPar)&&<><Label color={C.slate}>Eficiência por Canal</Label>
    <div style={{overflowX:"auto",marginBottom:12}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:"0.78rem"}}><thead><tr style={{borderBottom:`1px solid ${C.border}`}}>{["Canal","CAC","ROI"].map(h=><th key={h} style={{padding:"0.45rem 0.5rem",textAlign:"left",color:C.slate,fontWeight:600}}>{h}</th>)}</tr></thead><tbody>
      {[hasInd&&["Indicação",m.ind.cac,m.ind.roi],hasTP&&["Tráfego",m.tp.cac,m.tp.roi],hasEv&&["Eventos",m.ev.cac,m.ev.roi],hasPar&&["Parcerias",m.par.cac,m.par.roi]].filter(Boolean).map(([nm,cac,roi])=><tr key={nm} style={{borderBottom:`1px solid ${C.border}`}}><td style={{padding:"0.45rem 0.5rem",color:C.white,fontWeight:500}}>{nm}</td><td style={{padding:"0.45rem 0.5rem",color:C.muted}}>{fR(cac)}</td><td style={{padding:"0.45rem 0.5rem",color:roi!=null?(roi>=2?C.success:roi>=0?C.warn:C.error):C.muted,fontWeight:700}}>{roi!=null?`${roi.toFixed(1)}x`:"—"}</td></tr>)}
      </tbody></table>
    </div></>}

    <ScoreBar score={scores[1]} suggested={sc} justification={scoreJustification(1, sc, d)} onChange={v=>setS(1,v)}/>
  </Card>;
}

export function RenderD3({ d, set, scores, setS, m }) {
  const hasCRM = d["3_8"]?.includes("CRM");
  return <>
    <Label>Dimensão 3 de 6</Label><Heading sub={DIM_Q[2]}>{DIM[2]}</Heading>
    <Label color={C.slate}>Velocidade e Processo de Atendimento</Label>
    <Question q="Qual o tempo médio entre um novo lead demonstrar interesse e alguém do escritório fazer o primeiro contato?">
      {["Temos um processo automático que responde imediatamente (chatbot, mensagem automática)","Menos de 5 minutos durante o horário comercial","No mesmo dia, mas pode levar algumas horas","Pode levar 1 dia ou mais, dependendo da disponibilidade","Não temos um padrão — varia muito de caso a caso"].map(o=><Opt key={o} label={o} active={d["3_1s"]===o} onClick={()=>set("3_1s",o)}/>)}
    </Question>
    <Question q="Após o primeiro contato, se o lead não responde ou não avança, o que acontece?">
      {["Temos uma sequência definida de tentativas com timing e canais pré-determinados","Fazemos mais 1 ou 2 tentativas, mas sem um padrão definido","A lead fica registrada e quando alguém lembra, tenta contato novamente","Geralmente desistimos e partimos para o próximo lead"].map(o=><Opt key={o} label={o} active={d["3_2c"]===o} onClick={()=>set("3_2c",o)}/>)}
    </Question>
    <Question q="Quantas tentativas de contato o escritório faz com um lead antes de considerar como perdido?">
      {["1 a 2 tentativas","3 a 5 tentativas","6 ou mais tentativas","Não temos um padrão definido — depende de quem está atendendo"].map(o=><Opt key={o} label={o} active={d["3_3t"]===o} onClick={()=>set("3_3t",o)}/>)}
    </Question>
    <Question q="Quem realiza o primeiro filtro de qualificação antes do sócio ou responsável pelo fechamento investir tempo no lead?">
      {["Temos automação ou formulário que pré-qualifica antes do contato humano","Outra pessoa do escritório faz uma triagem inicial por telefone ou WhatsApp","O sócio é o primeiro ponto de contato com todos os leads — sem filtro prévio"].map(o=><Opt key={o} label={o} active={d["3_4f"]===o} onClick={()=>set("3_4f",o)}/>)}
    </Question>

    <Sep/><Label color={C.slate}>Critérios de Qualificação</Label>
    <Question q="O escritório possui critérios claros e definidos para avaliar se um lead vale o investimento de tempo?">
      {["Sim — critérios claros, documentados e aplicados por toda a equipe","Temos uma noção geral do que é um bom lead, mas não está formalizado","Não — atendemos todo mundo que entra em contato"].map(o=><Opt key={o} label={o} active={d["3_5"]===o} onClick={()=>set("3_5",o)}/>)}
    </Question>
    <Question q="O escritório diferencia a elegibilidade jurídica do caso (se enquadra na tese) da viabilidade comercial (se vale a pena operar)?">
      {["Sim — aplicamos os dois filtros separadamente","Fazemos a análise jurídica, mas não avaliamos a viabilidade comercial","Não temos essa distinção — se o caso se enquadra, aceitamos"].map(o=><Opt key={o} label={o} active={d["3_6e"]===o} onClick={()=>set("3_6e",o)}/>)}
    </Question>
    <Question q="As etapas entre o primeiro contato e o contrato assinado estão claramente definidas no escritório?">
      {["Sim — com critérios objetivos que determinam quando o lead avança de etapa","Temos etapas gerais, mas sem critérios formais de passagem","Não — cada caso segue um caminho diferente, sem etapas padronizadas"].map(o=><Opt key={o} label={o} active={d["3_7et"]===o} onClick={()=>set("3_7et",o)}/>)}
    </Question>

    <Sep/><Label color={C.slate}>Gestão do Pipeline</Label>
    <Question q="O escritório utiliza CRM ou alguma ferramenta para gerenciar as oportunidades comerciais?">
      {["CRM configurado e efetivamente utilizado pela equipe","Temos um CRM, mas o uso é inconsistente ou parcial","Utilizamos planilha para acompanhar","Gerenciamos por WhatsApp, email e memória"].map(o=><Opt key={o} label={o} active={d["3_8"]===o} onClick={()=>set("3_8",o)}/>)}
    </Question>
    {hasCRM&&<><Question q="O pipeline configurado no CRM reflete as etapas reais do processo comercial do escritório?">{["Sim — as etapas do CRM espelham nosso processo","Parcialmente — algumas etapas batem, outras não","Está desconfigurado ou com etapas genéricas que não usamos"].map(o=><Opt key={o} label={o} active={d["3_9crm"]===o} onClick={()=>set("3_9crm",o)}/>)}</Question>
    <Question q="A equipe registra todas as interações com leads no CRM como rotina?">{["Sim — faz parte do processo, todos registram","Às vezes — depende de quem está atendendo","Raramente ou nunca — as informações ficam dispersas"].map(o=><Opt key={o} label={o} active={d["3_10crm"]===o} onClick={()=>set("3_10crm",o)}/>)}</Question></>}
    <Question q="Neste momento, o escritório consegue dizer quantas oportunidades ativas existem e em que estágio cada uma se encontra?">
      {["Sim — consigo visualizar em tempo real no CRM","Mais ou menos — precisaria revisar mensagens e anotações","Não tenho essa visão consolidada"].map(o=><Opt key={o} label={o} active={d["3_11v"]===o} onClick={()=>set("3_11v",o)}/>)}
    </Question>

    <Sep/><Label color={C.slate}>Dados do Funil</Label>
    <NumIn label="Dos leads que entraram no último mês, quantos chegaram a uma conversa de diagnóstico ou avaliação com o escritório?" value={d["3_13"]} dk={d["3_13_dk"]} onVal={v=>set("3_13",v)} onDk={v=>set("3_13_dk",v)} hasDk/>
    <NumIn label="Quantas propostas comerciais o escritório enviou no último mês?" value={d["3_14"]} dk={d["3_14_dk"]} onVal={v=>set("3_14",v)} onDk={v=>set("3_14_dk",v)} hasDk/>
    <NumIn label="Do total de leads que entram, qual percentual estimado não tem perfil ou elegibilidade para a tese? (são 'perda de tempo')" value={d["3_15"]} dk={d["3_15_dk"]} onVal={v=>set("3_15",v)} onDk={v=>set("3_15_dk",v)} suffix="%" hasDk/>
    <Question q="Descreva o passo a passo real do que acontece quando chega um lead interessado, desde o primeiro contato até a decisão de enviar ou não uma proposta."><TextArea value={d["3_open"]} onChange={v=>set("3_open",v)} placeholder="Quem atende? Por onde? Quanto tempo? O que pergunta? Como decide se avança?"/></Question>
  </>;
}

export function RenderD3Diag({ d, m, scores, setS }) {
  const sc = sugScore(2, d);
  return <Card glow>
    <Label>Diagnóstico · Qualificação e Pipeline</Label>
    {d["3_1s"]&&<Insight icon="⏱️" type={d["3_1s"]?.includes("5 minutos")||d["3_1s"]?.includes("automático")?"success":"warn"}>
      {d["3_1s"]?.includes("5 minutos")||d["3_1s"]?.includes("automático")
        ?"O tempo de primeiro contato está dentro do padrão ideal. Estudos mostram que leads contatados em menos de 5 minutos têm 21x mais chance de conversão. Além disso, 78% dos clientes compram da primeira empresa que responde — independente de quem é tecnicamente melhor."
        :d["3_1s"]?.includes("horas")
        ?"O primeiro contato leva algumas horas. A probabilidade de qualificar um lead cai 100x entre 5 minutos e 30 minutos de espera. Após 1 hora, cai 60x. E o dado mais relevante: 78% dos clientes compram de quem responde primeiro. A velocidade do primeiro contato é uma das alavancas de maior impacto com menor custo de implementação."
        :"O primeiro contato pode levar mais de 1 dia. Nesse intervalo, a maioria dos leads já esfriou ou foi atendida por outro escritório. O dado é claro: 78% dos clientes compram de quem responde primeiro — não do melhor, do mais rápido. Estruturar o primeiro contato para menos de 5 minutos pode transformar a taxa de engajamento."}
    </Insight>}
    {d["3_2c"]&&(d["3_2c"]?.includes("desistimos")||d["3_2c"]?.includes("1 ou 2"))&&<Insight icon="🔄" type="warn">
      {d["3_2c"]?.includes("desistimos")
        ?"O escritório desiste após a primeira tentativa sem resposta. Os dados de mercado mostram que 80% dos fechamentos acontecem após o 5º contato. Cada lead abandonado prematuramente é receita deixada na mesa — não porque o lead não tinha interesse, mas porque não foi persistente o suficiente."
        :"O escritório faz 1 a 2 tentativas sem padrão definido. Sem uma cadência estruturada, o timing e a consistência ficam ao acaso. 80% dos fechamentos acontecem após o 5º contato — uma cadência com pelo menos 5-7 tentativas em canais diferentes pode mudar drasticamente a taxa de engajamento."}
    </Insight>}
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:10}}>
      <Metric label="Lead → Diagnóstico" value={fP(m.txLeadDiag)} sub={`bench: ${BENCH.lq.lo}-${BENCH.lq.hi}%`}/>
      <Metric label="Diagnóstico → Proposta" value={fP(m.txDiagProp)} sub={`bench: ${BENCH.qs.lo}-${BENCH.qs.hi}%`}/>
    </div>
    <ScoreBar score={scores[2]} suggested={sc} justification={scoreJustification(2, sc, d)} onChange={v=>setS(2,v)}/>
  </Card>;
}

export function RenderD4({ d, set, scores, setS, m }) {
  const hasReuniao = d["4_1c"]?.includes("dedicada");
  const toggle = (id, o) => { const c = d[id] || []; set(id, c.includes(o) ? c.filter(x => x !== o) : [...c, o]); };
  return <>
    <Label>Dimensão 4 de 6</Label><Heading sub={DIM_Q[3]}>{DIM[3]}</Heading>
    <Label color={C.slate}>Estrutura da Conversa Comercial</Label>
    <Question q="Como acontece hoje a conversa com o potencial cliente sobre o caso dele?">
      {["Fazemos uma reunião dedicada, com horário agendado especificamente para isso","A conversa acontece por WhatsApp ou telefone, conforme o assunto vai avançando","Depende — às vezes agendamos, às vezes resolvemos por mensagem no momento","Não temos um momento específico — o lead vai tirando dúvidas e eventualmente fecha ou não"].map(o=><Opt key={o} label={o} active={d["4_1c"]===o} onClick={()=>set("4_1c",o)}/>)}
    </Question>
    {hasReuniao&&<><Question q="Por qual canal essa reunião acontece?">{["Presencialmente no escritório","Por videocall (Zoom, Google Meet, etc.)","Por telefone","Por WhatsApp (áudio ou texto)"].map(o=><MultiOpt key={o} label={o} active={(d["4_2ch"]||[]).includes(o)} onClick={()=>toggle("4_2ch",o)}/>)}</Question>
    <Question q="Como essa reunião é agendada?">{["O lead agenda direto por link de agendamento (Calendly, etc.)","Alguém do escritório agenda por WhatsApp ou telefone","O próprio sócio agenda diretamente","Não é formalmente agendada — acontece quando dá"].map(o=><Opt key={o} label={o} active={d["4_3ag"]===o} onClick={()=>set("4_3ag",o)}/>)}</Question></>}
    {!hasReuniao&&d["4_1c"]&&<Insight icon="💡" type="warn">O processo de conversão acontece sem um momento dedicado de diagnóstico. Estruturar uma reunião específica — com horário reservado, pauta clara e objetivo definido — aumenta significativamente a taxa de fechamento porque o lead percebe profissionalismo, clareza e comprometimento.</Insight>}

    <Sep/><Label color={C.slate}>Processo de Venda</Label>
    <Question q="O escritório possui um roteiro ou estrutura definida para conduzir a conversa de diagnóstico com o potencial cliente?">{["Sim — seguimos um roteiro com etapas claras e objetivos definidos para cada bloco","Temos uma ideia geral do que cobrir, mas cada conversa sai diferente","Não — cada conversa é improvisada de acordo com o que o lead pergunta"].map(o=><Opt key={o} label={o} active={d["4_4"]===o} onClick={()=>set("4_4",o)}/>)}</Question>
    <Question q="A proposta comercial que o escritório envia aos potenciais clientes é padronizada?">{["Sim — temos um modelo padrão que adaptamos minimamente a cada caso","Temos uma base, mas na prática cada proposta sai bastante diferente","Não — cada proposta é elaborada do zero"].map(o=><Opt key={o} label={o} active={d["4_5"]===o} onClick={()=>set("4_5",o)}/>)}</Question>
    <Question q="O sócio ou responsável comercial consegue explicar, em 2 minutos, de forma clara e consistente, por que um cliente deveria contratar o escritório em vez de qualquer outro?">{["Sim — temos um pitch claro que usamos de forma consistente","Mais ou menos — a explicação varia dependendo do dia e do interlocutor","Não temos um discurso padronizado para isso"].map(o=><Opt key={o} label={o} active={d["4_6p"]===o} onClick={()=>set("4_6p",o)}/>)}</Question>
    <Question q="O escritório tem mapeadas as objeções mais comuns que os potenciais clientes levantam?">{["Sim — temos as objeções mapeadas com respostas estruturadas para cada uma","Sabemos quais são as objeções mais comuns, mas não temos respostas preparadas","Nunca paramos para mapear objeções de forma organizada"].map(o=><Opt key={o} label={o} active={d["4_7o"]===o} onClick={()=>set("4_7o",o)}/>)}</Question>
    <Question q="Quando o potencial cliente recebe a proposta e não dá retorno, o que o escritório faz?">{["Temos uma cadência de follow-up definida com timing, canais e mensagens pré-determinados","Fazemos follow-up, mas sem frequência ou estrutura definida — quando alguém lembra","A lead fica registrada e quando lembramos tentamos contato, sem controle de frequência","Geralmente não fazemos follow-up — se não respondeu, partimos para o próximo"].map(o=><Opt key={o} label={o} active={d["4_8"]===o} onClick={()=>set("4_8",o)}/>)}</Question>
    <Question q="Com que frequência o potencial cliente decide fechar contrato já na primeira conversa?">{["Na maioria das vezes (mais de 70% fecham na primeira)","Às vezes (entre 30% e 70% fecham na primeira)","Raramente (menos de 30% fecham na primeira conversa)"].map(o=><Opt key={o} label={o} active={d["4_9f"]===o} onClick={()=>set("4_9f",o)}/>)}</Question>

    <Sep/><Label color={C.slate}>Dados de Conversão</Label>
    <NumIn label="Quantos contratos o escritório fechou nos últimos 3 meses? (total, todas as teses)" value={d["4_10"]} onVal={v=>set("4_10",v)}/>
    <NumIn label="Quantas propostas comerciais foram enviadas nos últimos 3 meses? (total)" value={d["4_11"]} onVal={v=>set("4_11",v)}/>
    <NumIn label="Qual o tempo médio entre o primeiro contato com um lead e a assinatura do contrato?" value={d["4_12"]} dk={d["4_12_dk"]} onVal={v=>set("4_12",v)} onDk={v=>set("4_12_dk",v)} suffix="dias" hasDk/>
    <Question q="Quais são os motivos mais comuns pelos quais potenciais clientes não fecham contrato? (marque até 3)">{["O preço ou honorários são considerados altos","O lead não responde ou diz que 'vai pensar'","O lead já tem outro advogado ou escritório","O lead não entendeu o valor ou diferencial do serviço","O timing não é bom (não é prioridade agora)","A concorrência ofereceu algo melhor","Não acompanho os motivos de não fechamento"].map(o=><MultiOpt key={o} label={o} active={(d["4_13m"]||[]).includes(o)} onClick={()=>toggle("4_13m",o)}/>)}</Question>
    <Question q="Pense no último potencial cliente que não fechou contrato com o escritório. O que aconteceu nesse caso? O que poderia ter sido feito de diferente?"><TextArea value={d["4_open"]} onChange={v=>set("4_open",v)} placeholder="Descreva o caso: como chegou, o que aconteceu na conversa, por que não fechou, o que poderia ter sido diferente..."/></Question>
  </>;
}

export function RenderD4Diag({ d, m, scores, setS }) {
  const sc = sugScore(3, d);
  return <Card glow>
    <Label>Diagnóstico · Conversão e Fechamento</Label>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:10,marginBottom:16}}>
      <Metric label="Proposta → Contrato" value={fP(m.txPropContr)} sub={`bench: ${BENCH.os.lo}-${BENCH.os.hi}%`}/>
      {m.convGeral!=null&&<Metric label="Conversão geral" value={fP(m.convGeral)} sub={`bench: ${BENCH.e2e.lo}-${BENCH.e2e.hi}%`} color={m.convGeral>=BENCH.e2e.hi?C.success:m.convGeral>=BENCH.e2e.lo?C.warn:C.error}/>}
      <Metric label="Ciclo de venda" value={m.ciclo!=null?`${fN(m.ciclo)} dias`:"—"} sub="1º contato → assinatura"/>
    </div>
    {(d["4_13m"]||[]).includes("Não acompanho os motivos")&&<Insight icon="📋" type="warn">O escritório não acompanha os motivos de perda das propostas. Sem esse registro, cada proposta não fechada é uma lição desperdiçada — impossível identificar padrões e corrigir o processo. Comece a registrar o motivo de cada "não" a partir de agora.</Insight>}
    {d["4_8"]?.includes("não fazemos")&&<Insight icon="🔄" type="warn">Sem follow-up pós-proposta, o escritório está abrindo mão de uma parcela significativa dos fechamentos. 80% das vendas acontecem após o 5º contato — uma cadência estruturada de follow-up pode recuperar leads que já foram dados como perdidos.</Insight>}
    <ScoreBar score={scores[3]} suggested={sc} justification={scoreJustification(3, sc, d)} onChange={v=>setS(3,v)}/>
  </Card>;
}

export function RenderD5({ d, set, scores, setS, m }) {
  const toggle = (id, o) => { const c = d[id] || []; set(id, c.includes(o) ? c.filter(x => x !== o) : [...c, o]); };
  return <>
    <Label>Dimensão 5 de 6</Label><Heading sub={DIM_Q[4]}>{DIM[4]}</Heading>
    <Question q="O escritório acompanha métricas comerciais de forma recorrente?">{["Sim — temos métricas definidas que revisamos semanal ou mensalmente","Olhamos alguns números de vez em quando, mas sem rotina fixa","Não acompanhamos métricas comerciais de forma recorrente"].map(o=><Opt key={o} label={o} active={d["5_1"]===o} onClick={()=>set("5_1",o)}/>)}</Question>
    <Question q="Quais dessas métricas o escritório consegue responder hoje, sem precisar pesquisar? (marque todas que se aplicam)">{["Volume de honorários contratados por mês","Quantidade de novos contratos por mês","Quantidade de novos leads por mês","Quanto investe em aquisição de clientes","Taxa de conversão de lead a contrato","Tempo médio de fechamento"].map(o=><MultiOpt key={o} label={o} active={(d["5_2"]||[]).includes(o)} onClick={()=>toggle("5_2",o)}/>)}</Question>
    <Question q="O escritório possui algum dashboard, relatório ou painel onde essas informações ficam visíveis e acessíveis?">{["Atualizado e consultado regularmente pela equipe","Temos algo montado, mas está desatualizado ou pouco utilizado","Não temos nenhum painel ou relatório consolidado"].map(o=><Opt key={o} label={o} active={d["5_3"]===o} onClick={()=>set("5_3",o)}/>)}</Question>
    <Question q="Quando o escritório decide investir mais em alguma ação comercial (contratar alguém, aumentar tráfego, mudar abordagem), essa decisão é baseada em quê?">{["Em dados concretos e análise de resultados anteriores","Na experiência e intuição dos sócios","Na recomendação de alguém externo (agência, colega, evento)","Vai acontecendo — não há um processo de decisão claro"].map(o=><Opt key={o} label={o} active={d["5_4"]===o} onClick={()=>set("5_4",o)}/>)}</Question>
    <Question q="O escritório realiza alguma análise periódica dos resultados comerciais? (por que ganhamos e perdemos negócios, o que funcionou e o que não)">{["Sim — temos uma rotina de revisão semanal ou mensal","Fazemos de vez em quando, de forma informal","Não realizamos esse tipo de análise"].map(o=><Opt key={o} label={o} active={d["5_5"]===o} onClick={()=>set("5_5",o)}/>)}</Question>
    <Sep/>
    <NumIn label="Qual o valor em honorários contratados no mês mais recente?" prefix="R$" value={d["5_6a"]} dk={d["5_6a_dk"]} onVal={v=>set("5_6a",v)} onDk={v=>set("5_6a_dk",v)} hasDk/>
    <NumIn label="E no mês anterior?" prefix="R$" value={d["5_6b"]} dk={d["5_6b_dk"]} onVal={v=>set("5_6b",v)} onDk={v=>set("5_6b_dk",v)} hasDk/>
    <NumIn label="E dois meses atrás?" prefix="R$" value={d["5_6c"]} dk={d["5_6c_dk"]} onVal={v=>set("5_6c",v)} onDk={v=>set("5_6c_dk",v)} hasDk/>
    <NumIn label="Do faturamento total, qual percentual estimado vem de novos clientes? (versus clientes recorrentes ou carteira existente)" value={d["5_7n"]} dk={d["5_7n_dk"]} onVal={v=>set("5_7n",v)} onDk={v=>set("5_7n_dk",v)} suffix="%" hasDk/>
    <Question q="Se alguém perguntasse 'como está a operação comercial do escritório este mês?', o que você responderia? Como você sabe se as coisas estão indo bem ou mal?"><TextArea value={d["5_open"]} onChange={v=>set("5_open",v)} placeholder="Descreva como você avalia o momento comercial hoje..."/></Question>
  </>;
}

export function RenderD5Diag({ d, m, scores, setS }) {
  const sc = sugScore(4, d);
  return <Card glow>
    <Label>Diagnóstico · Métricas e Inteligência</Label>
    <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:16}}>
      <div style={{width:68,height:68,borderRadius:"50%",border:`3px solid ${m.consc>=70?C.success:m.consc>=40?C.warn:C.error}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
        <span style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:"1.15rem"}}>{m.consc.toFixed(0)}%</span>
      </div>
      <div>
        <p style={{fontWeight:600,fontSize:"0.9rem"}}>Índice de Consciência de Dados</p>
        <p style={{fontSize:"0.78rem",color:C.muted,lineHeight:1.5}}>
          {m.consc>=70 ? "A maioria dos indicadores numéricos foi respondida. O escritório tem boa visibilidade da própria operação — a base para decisões por dados está construída."
          : m.consc>=40 ? `${m.naoSei} indicadores ficaram sem resposta. Isso significa que parte da operação está invisível — decisões nessas áreas são baseadas em sensação, não em fatos. Cada dado que passar a coletar é visibilidade ganha.`
          : `${m.naoSei} indicadores ficaram sem resposta. A maior parte da operação comercial está invisível — as decisões são baseadas em intuição. Ao longo da mentoria, vamos construir a visibilidade que permite decidir por dados.`}
        </p>
      </div>
    </div>
    <Insight icon="📊" type="info">Das métricas-chave, o escritório sabe responder {(d["5_2"]||[]).length} de 6 sem pesquisar. {(d["5_2"]||[]).length<=2?"A operação comercial está essencialmente no escuro — é impossível otimizar o que não se mede.":"Há uma base de consciência. O próximo passo é estruturar o acompanhamento recorrente dessas métricas."}</Insight>
    {m.tend.length>=2&&<div style={{marginTop:12}}>
      <Label color={C.slate}>Tendência · Honorários Contratados</Label>
      <ResponsiveContainer width="100%" height={100}><BarChart data={m.tend.map((v,i)=>({m:["2 meses","Mês ant.","Atual"][i],v}))}><XAxis dataKey="m" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/><YAxis tick={{fill:C.slate,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>`${(v/1000).toFixed(0)}k`}/><Bar dataKey="v" radius={[4,4,0,0]}>{m.tend.map((_,i)=><Cell key={i} fill={i===m.tend.length-1?C.teal:C.light}/>)}</Bar></BarChart></ResponsiveContainer>
    </div>}
    <ScoreBar score={scores[4]} suggested={sc} justification={scoreJustification(4, sc, d)} onChange={v=>setS(4,v)}/>
  </Card>;
}

export function RenderD6({ d, set, scores, setS, m }) {
  const toggle = (id, o) => { const c = d[id] || []; set(id, c.includes(o) ? c.filter(x => x !== o) : [...c, o]); };
  return <>
    <Label>Dimensão 6 de 6</Label><Heading sub={DIM_Q[5]}>{DIM[5]}</Heading>
    <Question q="Quem atua na parte comercial do escritório hoje? (marque todos que se aplicam)">{["Apenas o(s) sócio(s)","Advogados do escritório, sem processo definido","Pessoa dedicada ao comercial (SDR, closer ou assistente)","Terceirizado (agência ou SDR externo)"].map(o=><MultiOpt key={o} label={o} active={(d["6_1"]||[]).includes(o)} onClick={()=>toggle("6_1",o)}/>)}</Question>
    <Question q="Se o sócio principal ficasse 2 semanas completamente fora da operação comercial, o que aconteceria?">{["Para tudo — nenhum lead seria atendido ou acompanhado","Alguém atenderia, mas sem qualidade ou processo claro","A operação continuaria funcionando, porém com menos eficiência","A operação continuaria normalmente — está estruturada para funcionar sem o sócio"].map(o=><Opt key={o} label={o} active={d["6_2"]===o} onClick={()=>set("6_2",o)}/>)}</Question>
    <Question q="Os processos comerciais do escritório estão documentados de forma que outra pessoa poderia executá-los?">{["Sim — temos playbooks ou documentos que um novo membro poderia seguir","Parcialmente — algumas coisas estão documentadas, outras só o sócio sabe fazer","Não — todos os processos estão na cabeça do sócio"].map(o=><Opt key={o} label={o} active={d["6_3"]===o} onClick={()=>set("6_3",o)}/>)}</Question>
    <Question q="O escritório possui rotinas de gestão comercial implementadas? (reunião de pipeline, revisão de metas, acompanhamento de atividades)">{["Sim — temos rituais definidos como reunião de pipeline semanal e revisão de metas","Fazemos reuniões quando surge um problema, mas sem rotina fixa","Não temos rotinas de gestão comercial"].map(o=><Opt key={o} label={o} active={d["6_4"]===o} onClick={()=>set("6_4",o)}/>)}</Question>
    <Question q="O escritório utiliza tecnologia para automatizar alguma parte do processo comercial?">{["Sim — temos automações no CRM, templates de mensagem, agendamento automático, etc.","Usamos algumas ferramentas, mas tudo é operado manualmente","Não utilizamos tecnologia no processo comercial"].map(o=><Opt key={o} label={o} active={d["6_5"]===o} onClick={()=>set("6_5",o)}/>)}</Question>
    <Question q="O escritório busca clientes de forma ativa e proativa ou espera que a demanda chegue espontaneamente?">{["Ativo — buscamos clientes de forma proativa e regular (prospecção diária, campanhas contínuas, ações recorrentes de geração de demanda)","Misto — fazemos algumas ações pontuais, mas a maioria dos clientes chega de forma espontânea (indicação, busca orgânica)","Passivo — não fazemos ações proativas de aquisição; os clientes chegam por indicação, Google ou redes sociais"].map(o=><Opt key={o} label={o} active={d["6_6"]===o} onClick={()=>set("6_6",o)}/>)}</Question>
    <Question q="Se o volume de leads dobrasse amanhã, o escritório teria capacidade de atender comercialmente? (qualificar, fazer diagnóstico, enviar proposta, fechar)">{["Sim — a estrutura comercial atual suporta mais volume","Parcialmente — precisaríamos fazer ajustes, mas daria para absorver","Não — já estamos no limite com o volume atual","Não sei — nunca paramos para avaliar isso"].map(o=><Opt key={o} label={o} active={d["6_7"]===o} onClick={()=>set("6_7",o)}/>)}</Question>
    <Sep/>
    <NumIn label="O escritório tem orçamento definido para investir em estrutura comercial nos próximos 6 meses? (contratação, ferramentas, treinamento)" prefix="R$" suffix="/mês" value={d["6_8"]} dk={d["6_8_dk"]} onVal={v=>set("6_8",v)} onDk={v=>set("6_8_dk",v)} hasDk/>
    <NumIn label="E para investir em marketing e aquisição de clientes? (tráfego pago, agência, conteúdo, eventos)" prefix="R$" suffix="/mês" value={d["6_9"]} dk={d["6_9_dk"]} onVal={v=>set("6_9",v)} onDk={v=>set("6_9_dk",v)} hasDk/>
    <NumIn label="Qual o custo operacional mensal total do escritório? (folha + aluguel + ferramentas + outros fixos)" prefix="R$" value={d["6_10"]} dk={d["6_10_dk"]} onVal={v=>set("6_10",v)} onDk={v=>set("6_10_dk",v)} hasDk/>
    <Question q="Se pudesse mudar uma única coisa na operação comercial do escritório hoje, o que seria e por quê?"><TextArea value={d["6_open"]} onChange={v=>set("6_open",v)} placeholder="Descreva a mudança mais importante que faria e o motivo..."/></Question>
  </>;
}

export function RenderD6Diag({ d, m, scores, setS }) {
  const sc = sugScore(5, d);
  return <Card glow>
    <Label>Diagnóstico · Operação e Escalabilidade</Label>
    {d["6_2"]&&<Insight icon={d["6_2"]?.includes("Para tudo")?"🚨":"💡"} type={d["6_2"]?.includes("Para tudo")?"warn":"info"}>
      {d["6_2"]?.includes("Para tudo")
        ?"Se o sócio sai, a operação comercial para completamente. Isso significa dependência total de uma pessoa — o escritório não tem uma operação comercial, tem um sócio que vende. Escalar nesse cenário é impossível sem antes construir processo e delegar."
        :d["6_2"]?.includes("sem qualidade")
        ?"Alguém absorveria, mas sem qualidade. Já existe uma estrutura embrionária — o próximo passo é documentar os processos e treinar para que a qualidade se mantenha independente de quem executa."
        :d["6_2"]?.includes("menos eficiência")
        ?"A operação continuaria com menos eficiência. A estrutura existe e funciona — o gap é de otimização e autonomia completa, não de construção."
        :"A operação funciona sem o sócio. Estrutura madura — a máquina roda de forma autônoma."}
    </Insight>}
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:10,marginBottom:12}}>
      {m.margem!=null&&<Metric label="Margem operacional" value={fP(m.margem)} color={m.margem>=30?C.success:m.margem>=10?C.warn:C.error} sub="receita - custos"/>}
      {m.capT!=null&&<Metric label="Cap. investimento" value={fP(m.capT)} sub="% do faturamento disponível para crescer"/>}
    </div>
    <ScoreBar score={scores[5]} suggested={sc} justification={scoreJustification(5, sc, d)} onChange={v=>setS(5,v)}/>
  </Card>;
}

export function RenderConsolidado({ d, scores, m, activeRound, roundsData, mesaStep, setMesaStep, saveDiag, onBack }) {
  const sorted = DIM.map((name, i) => ({ name, score: scores[i], i })).sort((a, b) => a.score - b.score);
  const avg = scores.reduce((a, b) => a + b, 0) / 6;
  const compRounds = Object.keys(roundsData).filter(r => r !== activeRound && roundsData[r]);
  const comp = compRounds.map(r => ({ r, s: roundsData[r].scores }));
  const leads = gn(d, "2_4");
  const channels = d["2_1"] || [];
  const hasInd = channels.includes("Indicação"), hasTP = channels.includes("Tráfego pago") && d["2_11t"] && !d["2_11t"]?.includes("parei");
  const hasEv = channels.includes("Eventos e networking"), hasProsp = channels.includes("Prospecção ativa"), hasPar = channels.includes("Parcerias");
  const funnel = [{ name: "Leads", vol: leads, rate: null }, { name: "Lead Qualificada", vol: gn(d, "3_13"), rate: m.txLeadDiag }, { name: "Proposta", vol: gn(d, "3_14"), rate: m.txDiagProp }, { name: "Contrato", vol: gn(d, "4_10") != null ? gn(d, "4_10") / 3 : null, rate: m.txPropContr }];
  const benchF = [{ rate: null }, { rate: BENCH.lq.hi }, { rate: BENCH.qs.hi }, { rate: BENCH.os.hi }];

  return <>
    <div style={{ textAlign: "center", marginBottom: 24 }}>
      <Label>Resultado Completo</Label>
      <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.8rem", fontWeight: 700 }}>Raio-X da Operação Comercial</h1>
      <p style={{ color: C.muted, fontSize: "0.85rem" }}>{RL[activeRound]} · {new Date().toLocaleDateString("pt-BR")}</p>
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 12 }} className="no-print">
        <Btn primary onClick={saveDiag}>Salvar</Btn>
        <Btn onClick={() => window.print()}>Exportar PDF</Btn>
        <Btn onClick={onBack}>Voltar</Btn>
      </div>
    </div>

    <Card><Label>Radar de Maturidade</Label>
      <ResponsiveContainer width="100%" height={300}><RadarChart data={DIM.map((dim, i) => { const p = { dim: dim.split(" ").slice(0,2).join(" "), atual: scores[i] }; comp.forEach(c => { p[RL[c.r]] = c.s[i]; }); return p; })}><PolarGrid stroke={C.border} /><PolarAngleAxis dataKey="dim" tick={{ fill: C.muted, fontSize: 9 }} /><PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fill: C.slate, fontSize: 9 }} /><Radar name={RL[activeRound]} dataKey="atual" stroke={C.teal} fill={C.teal} fillOpacity={0.2} strokeWidth={2} />{comp.map(c => <Radar key={c.r} name={RL[c.r]} dataKey={RL[c.r]} stroke={C.muted} fill="none" strokeWidth={1} strokeDasharray="5 5" />)}{comp.length > 0 && <Legend wrapperStyle={{ fontSize: 10 }} />}</RadarChart></ResponsiveContainer>
      <div style={{ textAlign: "center" }}><span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "2.2rem", fontWeight: 700, color: C.teal }}>{avg.toFixed(1)}</span><span style={{ color: C.muted }}> /5</span></div>
    </Card>

    <Card><Label>Funil de Conversão · Benchmarks</Label><FunnelViz stages={funnel} benchStages={benchF} />{m.convGeral != null && <Insight icon="📊" type={m.convGeral >= BENCH.e2e.lo ? "success" : "warn"}>Conversão end-to-end: {fP(m.convGeral)}. O benchmark para escritórios com operação estruturada é {BENCH.e2e.hi}%. {m.convGeral < BENCH.e2e.lo ? `O gap de ${(BENCH.e2e.hi - m.convGeral).toFixed(1)} pontos percentuais representa o espaço de otimização — e de receita inexplorada.` : "A conversão está dentro do benchmark — o foco agora é escalar volume."}</Insight>}</Card>

    {m.mesa && <Card>
      <Label>Potencial Inexplorado</Label>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }} className="no-print">{["Onde você está", "O que é possível", "Potencial completo"].map((t, i) => <button key={i} onClick={() => setMesaStep(i)} style={{ flex: 1, padding: "0.5rem", borderRadius: 8, border: `1px solid ${mesaStep === i ? C.teal : C.border}`, background: mesaStep === i ? `${C.teal}12` : "transparent", color: mesaStep === i ? C.teal : C.muted, fontSize: "0.73rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>{t}</button>)}</div>
      {mesaStep === 0 && <div style={{ animation: "fadeIn 0.5s" }}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 12 }}><Metric label="Leads/mês" value={fN(leads)} big /><Metric label="Conversão" value={fP(m.mesa.convAtual)} color={m.mesa.convAtual < BENCH.e2e.lo ? C.error : C.warn} big /><Metric label="Contratos/mês" value={fN(m.mesa.contrAtual)} big /></div><div style={{ textAlign: "center", padding: "1.2rem", background: C.navy, borderRadius: 10 }}><p style={{ color: C.slate, fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Receita contratada mensal</p><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "2rem", fontWeight: 700 }}>{fR(m.mesa.contrAtual * m.tick)}</p></div></div>}
      {mesaStep === 1 && <div style={{ animation: "fadeIn 0.5s" }}><p style={{ color: C.muted, fontSize: "0.82rem", marginBottom: 16 }}>Com os mesmos leads, otimizando a conversão para o benchmark:</p><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}><Card glow style={{ textAlign: "center", marginBottom: 0 }}><p style={{ fontSize: "0.65rem", fontWeight: 700, color: C.slate, letterSpacing: "0.1em", textTransform: "uppercase" }}>Potencial de Eficiência</p><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.5rem", fontWeight: 700, color: C.teal }}>+{fR(Math.max(0, m.mesa.eficiencia))}</p><p style={{ fontSize: "0.72rem", color: C.muted }}>/mês com os mesmos leads</p></Card><Card glow style={{ textAlign: "center", marginBottom: 0 }}><p style={{ fontSize: "0.65rem", fontWeight: 700, color: C.slate, letterSpacing: "0.1em", textTransform: "uppercase" }}>Potencial de Escala</p><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.5rem", fontWeight: 700, color: C.teal }}>+{fR(Math.max(0, m.mesa.escala))}</p><p style={{ fontSize: "0.72rem", color: C.muted }}>ampliando volume 3x</p></Card></div></div>}
      {mesaStep === 2 && <div style={{ animation: "fadeIn 0.5s", textAlign: "center" }}><div style={{ padding: "2rem", background: `linear-gradient(135deg, ${C.mid} 0%, ${C.tealBg} 100%)`, borderRadius: 16, marginBottom: 20 }}><p style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: C.teal, marginBottom: 8 }}>Potencial mensal inexplorado</p><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "2.8rem", fontWeight: 700, lineHeight: 1 }}>{fR(m.mesa.total)}</p><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.1rem", color: C.muted, marginTop: 8 }}>{fR(m.mesa.total * 12)} /ano</p></div><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 16 }}>{[["Hoje", fN(m.mesa.contrAtual), fR(m.mesa.contrAtual * m.tick)], ["Otimizado", fN(m.mesa.contrBench), fR(m.mesa.contrBench * m.tick)], ["Escala", fN(m.mesa.contrEscala), fR(m.mesa.contrEscala * m.tick)]].map(([l, c, r]) => <div key={l} style={{ background: C.mid, borderRadius: 10, padding: "0.8rem", border: `1px solid ${C.border}` }}><p style={{ fontSize: "0.62rem", color: C.slate, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</p><p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.1rem", fontWeight: 700 }}>{c} <span style={{ fontSize: "0.68rem", color: C.muted }}>contr.</span></p><p style={{ fontSize: "0.8rem", color: C.teal, fontWeight: 600 }}>{r}</p></div>)}</div><p style={{ fontSize: "0.82rem", color: C.muted, fontStyle: "italic" }}>Esse é o potencial que vamos construir juntos ao longo da mentoria.</p></div>}
    </Card>}

    <Card><Label>Suas Maiores Oportunidades</Label><p style={{ color: C.muted, fontSize: "0.82rem", marginBottom: 16 }}>Ordenadas por impacto — na sequência em que serão trabalhadas:</p>
      {sorted.slice(0, 3).map((g, i) => { const c = g.score <= 2 ? C.error : g.score <= 3 ? C.warn : C.success; return <div key={g.i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "0.8rem 1rem", background: C.mid, borderRadius: 10, borderLeft: `3px solid ${c}`, marginBottom: 8 }}><span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "1.5rem", color: C.teal, minWidth: 28 }}>{i + 1}</span><div style={{ flex: 1 }}><p style={{ fontWeight: 600, fontSize: "0.9rem" }}>{g.name}</p><p style={{ fontSize: "0.75rem", color: C.muted }}>{SL[g.score]} ({g.score}/5) — {SD[g.score]}</p></div><span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "1.3rem", color: c }}>{g.score}</span></div>; })}
    </Card>

    {m.acoes.length > 0 && <Card glow><Label>Ações para o Roadmap</Label><p style={{ color: C.muted, fontSize: "0.82rem", marginBottom: 12 }}>Dados que o escritório precisa começar a coletar e acompanhar:</p>{m.acoes.map((a, i) => <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}><span style={{ color: C.teal, fontWeight: 700, fontSize: "0.78rem", marginTop: 2 }}>→</span><p style={{ fontSize: "0.82rem", color: C.muted }}>{a}</p></div>)}</Card>}

    <Card glow><Label>Consciência de Dados</Label>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}><div style={{ width: 60, height: 60, borderRadius: "50%", border: `3px solid ${m.consc >= 70 ? C.success : m.consc >= 40 ? C.warn : C.error}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700 }}>{m.consc.toFixed(0)}%</span></div><p style={{ fontSize: "0.82rem", color: C.muted }}>{m.naoSei > 0 ? `${m.naoSei} indicadores ficaram sem resposta. Cada dado que o escritório passar a coletar é visibilidade ganha sobre a operação.` : "Todos os indicadores foram respondidos. O escritório tem visibilidade completa da operação comercial."}</p></div>
    </Card>

    {comp.length > 0 && <Card><Label>Evolução</Label>{comp.map(c => <div key={c.r} style={{ marginBottom: 12 }}><p style={{ fontWeight: 600, fontSize: "0.85rem", marginBottom: 8 }}>{RL[c.r]} → {RL[activeRound]}</p>{DIM.map((nm, i) => { const diff = scores[i] - c.s[i]; return diff !== 0 ? <span key={i} style={{ display: "inline-block", margin: "0 4px 4px 0", fontSize: "0.72rem", padding: "3px 10px", borderRadius: 4, background: diff > 0 ? `${C.success}15` : `${C.error}15`, color: diff > 0 ? C.success : C.error }}>{nm.split(" ")[0]} {diff > 0 ? `+${diff}` : diff}</span> : null; })}</div>)}</Card>}
  </>;
}
