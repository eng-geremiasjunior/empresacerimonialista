// GERADO por ferramentas/sim/gerar-site-modelo2.mjs a partir do desenho do
// Claude Design (design_handoff_site_planos, Opção A). Não editar à mão:
// mudar o desenho ou o gerador e gerar de novo.
/* eslint-disable @next/next/no-img-element */
export function SiteModelo2Miolo(v: any) {
  const {
    menu,
    hrefConta,
    heroNotif,
    apresentacao,
    tourHoverOn,
    tourHoverOff,
    go1,
    tb1,
    tg1,
    to1,
    bar1,
    go2,
    tb2,
    tg2,
    to2,
    bar2,
    go3,
    tb3,
    tg3,
    to3,
    bar3,
    go4,
    tb4,
    tg4,
    to4,
    bar4,
    go5,
    tb5,
    tg5,
    to5,
    bar5,
    go6,
    tb6,
    tg6,
    to6,
    bar6,
    t1,
    t2,
    t3,
    t4,
    t5,
    t6,
    tourNext,
    tourNextLabel,
    dFormOpen,
    setCasamento,
    tCasBg,
    tCasC,
    setDebutante,
    tDebBg,
    tDebC,
    nameLabel,
    dName,
    onName,
    namePh,
    dDate,
    onDate,
    create,
    dCreated,
    evTitle,
    evDate,
    evDays,
    reset,
    evPlan,
    evRoteiro,
    precoEssencial,
    notaPromo,
    eventosEssencial,
    hrefPlano,
    precoProfissional,
    eventosProfissional,
    precoMaster,
    eventosMaster,
    sistemaPorDentro
  } = v;
  return (
<div style={{ "fontVariantNumeric": "lining-nums", "background": "#FAF8F5", "color": "#221E1B", "fontFamily": "var(--eo-sans)", "fontWeight": "300" }}>

<header style={{ "position": "sticky", "top": "0", "zIndex": "20", "background": "rgba(250,248,245,.94)", "backdropFilter": "blur(8px)", "borderBottom": "1px solid rgba(34,30,27,.1)" }}>
<div className="s2-g" style={{ "maxWidth": "1200px", "margin": "0 auto", "padding": "18px 32px", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "24px", "flexWrap": "wrap" }}>
<a href="/planos" style={{ "display": "flex", "alignItems": "center", "gap": "10px", "font": "500 26px/1 var(--eo-serif)", "letterSpacing": ".01em" }}><svg width="28" height="28" viewBox="0 0 64 64" style={{ "flex": "none" }}><rect width="64" height="64" rx="13" fill="#6E2E34"></rect><g fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round"><path d="M18 33H46"></path><path d="M46 33A14 14 0 1 0 41.9 42.9"></path></g></svg>eOrganizei</a>
<nav className="s2-nav" style={{ "display": "flex", "gap": "32px", "fontSize": "14px", "letterSpacing": ".02em", "flexWrap": "wrap" }}>
<a href="#a-como">Como funciona</a><a href="#a-demo">Experimente</a><a href="#a-planos">Planos</a><a href="#a-duvidas">Dúvidas</a>
</nav>
{menu}
<div style={{ "display": "flex", "gap": "20px", "alignItems": "center", "fontSize": "14px" }}>
<a href="/login">Entrar</a>
<a href={hrefConta} style={{ "background": "#6E2E34", "color": "#FAF8F5", "padding": "11px 20px", "borderRadius": "2px", "fontWeight": "400", "letterSpacing": ".03em" }}>Começar com 1 evento</a>
</div>
</div>
</header>

<section className="s2-g" style={{ "maxWidth": "1200px", "margin": "0 auto", "padding": "88px 32px 96px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(100%,440px),1fr))", "gap": "64px", "alignItems": "center" }}>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "28px" }}>
<p style={{ "fontSize": "12px", "letterSpacing": ".22em", "textTransform": "uppercase", "color": "#6E2E34", "fontWeight": "400" }}>Para cerimonialistas e assessorias</p>
<h1 style={{ "font": "400 clamp(44px,5.6vw,72px)/1.02 var(--eo-serif)", "letterSpacing": "-.01em" }}>A gestão dos seus eventos, <em style={{ "color": "#6E2E34" }}>em um só lugar.</em></h1>
<p style={{ "font": "400 clamp(22px,2.2vw,28px)/1.3 var(--eo-serif)", "color": "#221E1B" }}>No dia do evento, cada fornecedor sabe a hora dele. E você sabe de tudo.</p>
<div style={{ "display": "flex", "gap": "14px", "flexWrap": "wrap", "alignItems": "center" }}>
<a href={hrefConta} style={{ "background": "#6E2E34", "color": "#FAF8F5", "padding": "16px 28px", "borderRadius": "2px", "fontSize": "15px", "fontWeight": "400", "letterSpacing": ".03em" }}>Criar meu primeiro evento</a>
<a href="#a-como" style={{ "whiteSpace": "nowrap", "padding": "16px 4px", "fontSize": "15px", "borderBottom": "1px solid #221E1B" }}>Ver como funciona</a>
</div>
<p style={{ "fontSize": "13px", "color": "#928A81" }}>Para 1 evento, sem cartão de crédito.</p>
</div>

<div className="s2-visual" style={{ "position": "relative", "minHeight": "560px" }}>
<div style={{ "position": "absolute", "inset": "0 0 40px 60px", "borderRadius": "2px", "overflow": "hidden", "background": "#EAE2D6" }}>
<img src="/planos/cerimonialista-celular.webp" alt="Cerimonialista acompanhando o evento pelo celular" style={{ "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "40% 45%", "display": "block" }} />
</div>
<p style={{ "position": "absolute", "left": "4px", "top": "8px", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#6E2E34", "background": "#FAF8F5", "padding": "4px 10px 4px 0", "zIndex": "2" }}>O que o fornecedor vê</p>
<div style={{ "position": "absolute", "left": "0", "top": "40px", "width": "270px", "background": "#fff", "borderRadius": "34px", "padding": "10px", "boxShadow": "0 30px 60px rgba(34,30,27,.22)" }}>
<div style={{ "background": "#FBF9F5", "borderRadius": "26px", "padding": "22px 18px", "display": "flex", "flexDirection": "column", "gap": "14px", "fontFamily": "var(--eo-sans)" }}>
<div style={{ "display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "11px", "color": "#6B6259", "background": "#F2EEE9", "padding": "7px 10px", "borderRadius": "999px", "alignSelf": "flex-start" }}><span style={{ "width": "6px", "height": "6px", "borderRadius": "50%", "background": "#6E7F63" }}></span>Link recebido pelo WhatsApp</div>
<div><p style={{ "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#6E2E34", "fontWeight": "400" }}>Roteiro do evento</p><p style={{ "font": "500 22px/1.15 var(--eo-serif)", "marginTop": "4px" }}>Buffet Aurora</p><p style={{ "fontSize": "12px", "color": "#928A81", "marginTop": "2px" }}>Casamento Marina &amp; Téo · Villa Real</p></div>
<div style={{ "display": "flex", "flexDirection": "column", "borderTop": "1px solid #E6E0D8" }}>
<div style={{ "display": "flex", "gap": "12px", "padding": "10px 0", "borderBottom": "1px solid #E6E0D8", "fontSize": "13px" }}><span style={{ "width": "42px", "color": "#928A81" }}>14:00</span><span>Acesso ao salão</span></div>
<div style={{ "display": "flex", "gap": "12px", "padding": "10px 8px", "margin": "0 -8px", "background": "#F3E9E6", "fontSize": "13px", "fontWeight": "400" }}><span style={{ "width": "42px", "color": "#6E2E34" }}>16:30</span><span style={{ "display": "flex", "flexDirection": "column", "gap": "2px" }}>Entrada do buffet<span style={{ "fontSize": "11px", "color": "#6E2E34" }}>agora · em andamento</span></span></div>
<div style={{ "display": "flex", "gap": "12px", "padding": "10px 0", "borderBottom": "1px solid #E6E0D8", "fontSize": "13px" }}><span style={{ "width": "42px", "color": "#928A81" }}>20:15</span><span>Jantar servido</span></div>
<div style={{ "display": "flex", "gap": "12px", "padding": "10px 0", "fontSize": "13px" }}><span style={{ "width": "42px", "color": "#928A81" }}>23:30</span><span>Retirada</span></div>
</div>
<div style={{ "background": "#221E1B", "color": "#FAF8F5", "textAlign": "center", "padding": "12px", "borderRadius": "12px", "fontSize": "13px", "fontWeight": "400" }}>Confirmar</div>
</div>
</div>
<div style={{ "position": "absolute", "right": "-8px", "bottom": "0", "width": "280px", "minHeight": "92px", "overflow": "hidden", "background": "#fff", "borderRadius": "4px", "padding": "16px 18px", "boxShadow": "0 18px 40px rgba(34,30,27,.16)", "display": "flex", "gap": "12px", "alignItems": "flex-start" }}>
{heroNotif}
</div>
</div>
</section>

<div style={{ "borderTop": "1px solid rgba(34,30,27,.1)", "borderBottom": "1px solid rgba(34,30,27,.1)" }}>
<div className="s2-g s2-tipos" style={{ "maxWidth": "1200px", "margin": "0 auto", "padding": "22px 32px", "display": "flex", "justifyContent": "center", "gap": "40px", "flexWrap": "wrap", "font": "italic 400 20px/1 var(--eo-serif)", "color": "#6B6259" }}>
<span>Casamentos</span><span>·</span><span>Festas de 15 anos</span><span>·</span><span>Bodas</span><span>·</span><span>Eventos corporativos</span>
</div>
</div>

{apresentacao}
<section className="s2-g" id="a-como" onMouseEnter={tourHoverOn} onMouseLeave={tourHoverOff} style={{ "maxWidth": "1200px", "margin": "0 auto", "padding": "110px 32px", "display": "flex", "flexDirection": "column", "gap": "48px" }}>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "14px", "alignItems": "center", "textAlign": "center" }}>
<p style={{ "fontSize": "12px", "letterSpacing": ".22em", "textTransform": "uppercase", "color": "#6E2E34", "fontWeight": "400" }}>Como funciona</p>
<h2 style={{ "font": "400 clamp(36px,4vw,52px)/1.08 var(--eo-serif)" }}>Do contrato à prestação de contas, em 6 passos.</h2>
</div>
<div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(100%,340px),1fr))", "gap": "40px", "alignItems": "center" }}>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "4px" }}>
<button onClick={go1} style={{ "position": "relative", "overflow": "hidden", "cursor": "pointer", "textAlign": "left", "border": "0", "borderLeft": `2px solid ${tb1}`, "background": `${tg1}`, "padding": "18px 22px", "display": "grid", "gridTemplateColumns": "34px minmax(0,1fr)", "gap": "4px 14px", "fontFamily": "var(--eo-sans)", "color": "#221E1B" }}>
<span style={{ "gridRow": "span 2", "font": "italic 400 30px/1 var(--eo-serif)", "color": "#6E2E34" }}>1</span>
<span style={{ "font": "500 21px/1.2 var(--eo-serif)" }}>Crie o evento</span>
<span style={{ "fontSize": "14px", "fontWeight": "300", "color": "#6B6259", "opacity": `${to1}` }}>O planejamento mês a mês já vem pronto.</span>
{bar1}
</button>
<button onClick={go2} style={{ "position": "relative", "overflow": "hidden", "cursor": "pointer", "textAlign": "left", "border": "0", "borderLeft": `2px solid ${tb2}`, "background": `${tg2}`, "padding": "18px 22px", "display": "grid", "gridTemplateColumns": "34px minmax(0,1fr)", "gap": "4px 14px", "fontFamily": "var(--eo-sans)", "color": "#221E1B" }}>
<span style={{ "gridRow": "span 2", "font": "italic 400 30px/1 var(--eo-serif)", "color": "#6E2E34" }}>2</span>
<span style={{ "font": "500 21px/1.2 var(--eo-serif)" }}>Monte o roteiro</span>
<span style={{ "fontSize": "14px", "fontWeight": "300", "color": "#6B6259", "opacity": `${to2}` }}>Horários e fornecedores num lugar só.</span>
{bar2}
</button>
<button onClick={go3} style={{ "position": "relative", "overflow": "hidden", "cursor": "pointer", "textAlign": "left", "border": "0", "borderLeft": `2px solid ${tb3}`, "background": `${tg3}`, "padding": "18px 22px", "display": "grid", "gridTemplateColumns": "34px minmax(0,1fr)", "gap": "4px 14px", "fontFamily": "var(--eo-sans)", "color": "#221E1B" }}>
<span style={{ "gridRow": "span 2", "font": "italic 400 30px/1 var(--eo-serif)", "color": "#6E2E34" }}>3</span>
<span style={{ "font": "500 21px/1.2 var(--eo-serif)" }}>Envie para cada fornecedor</span>
<span style={{ "fontSize": "14px", "fontWeight": "300", "color": "#6B6259", "opacity": `${to3}` }}>Um link no WhatsApp. Sem senha, sem aplicativo.</span>
{bar3}
</button>
<button onClick={go4} style={{ "position": "relative", "overflow": "hidden", "cursor": "pointer", "textAlign": "left", "border": "0", "borderLeft": `2px solid ${tb4}`, "background": `${tg4}`, "padding": "18px 22px", "display": "grid", "gridTemplateColumns": "34px minmax(0,1fr)", "gap": "4px 14px", "fontFamily": "var(--eo-sans)", "color": "#221E1B" }}>
<span style={{ "gridRow": "span 2", "font": "italic 400 30px/1 var(--eo-serif)", "color": "#6E2E34" }}>4</span>
<span style={{ "font": "500 21px/1.2 var(--eo-serif)" }}>Acompanhe ao vivo</span>
<span style={{ "fontSize": "14px", "fontWeight": "300", "color": "#6B6259", "opacity": `${to4}` }}>Confirmações e ocorrências chegam para você.</span>
{bar4}
</button>
<button onClick={go5} style={{ "position": "relative", "overflow": "hidden", "cursor": "pointer", "textAlign": "left", "border": "0", "borderLeft": `2px solid ${tb5}`, "background": `${tg5}`, "padding": "18px 22px", "display": "grid", "gridTemplateColumns": "34px minmax(0,1fr)", "gap": "4px 14px", "fontFamily": "var(--eo-sans)", "color": "#221E1B" }}>
<span style={{ "gridRow": "span 2", "font": "italic 400 30px/1 var(--eo-serif)", "color": "#6E2E34" }}>5</span>
<span style={{ "font": "500 21px/1.2 var(--eo-serif)" }}>Sua cliente acompanha</span>
<span style={{ "fontSize": "14px", "fontWeight": "300", "color": "#6B6259", "opacity": `${to5}` }}>Ela vê o andamento sem precisar perguntar.</span>
{bar5}
</button>
<button onClick={go6} style={{ "position": "relative", "overflow": "hidden", "cursor": "pointer", "textAlign": "left", "border": "0", "borderLeft": `2px solid ${tb6}`, "background": `${tg6}`, "padding": "18px 22px", "display": "grid", "gridTemplateColumns": "34px minmax(0,1fr)", "gap": "4px 14px", "fontFamily": "var(--eo-sans)", "color": "#221E1B" }}>
<span style={{ "gridRow": "span 2", "font": "italic 400 30px/1 var(--eo-serif)", "color": "#6E2E34" }}>6</span>
<span style={{ "font": "500 21px/1.2 var(--eo-serif)" }}>Preste contas ao casal</span>
<span style={{ "fontSize": "14px", "fontWeight": "300", "color": "#6B6259", "opacity": `${to6}` }}>Com os comprovantes, em um clique.</span>
{bar6}
</button>
</div>
<div className="s2-painel" style={{ "background": "#F2EEE9", "minHeight": "440px", "padding": "40px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
{t1 && (<>
<div style={{ "background": "#fff", "width": "100%", "maxWidth": "440px", "padding": "28px", "boxShadow": "0 20px 50px rgba(34,30,27,.1)", "display": "flex", "flexDirection": "column", "gap": "6px" }}>
<p style={{ "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#6E2E34", "marginBottom": "10px" }}>Planejamento · Marina &amp; Téo</p>
<div style={{ "display": "grid", "gridTemplateColumns": "48px minmax(0,1fr) auto", "gap": "14px", "padding": "13px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "14px" }}><span style={{ "color": "#928A81" }}>12m</span><span>Salão, data e orçamento</span><span style={{ "color": "#6E7F63" }}>feito</span></div>
<div style={{ "display": "grid", "gridTemplateColumns": "48px minmax(0,1fr) auto", "gap": "14px", "padding": "13px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "14px" }}><span style={{ "color": "#928A81" }}>9m</span><span>Buffet, foto e banda</span><span style={{ "color": "#6E7F63" }}>feito</span></div>
<div style={{ "display": "grid", "gridTemplateColumns": "48px minmax(0,1fr) auto", "gap": "14px", "padding": "13px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "14px" }}><span style={{ "color": "#928A81" }}>6m</span><span>Decoração e papelaria</span><span style={{ "color": "#A5813C" }}>em andamento</span></div>
<div style={{ "display": "grid", "gridTemplateColumns": "48px minmax(0,1fr) auto", "gap": "14px", "padding": "13px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "14px" }}><span style={{ "color": "#928A81" }}>30d</span><span>Roteiro e equipe</span><span style={{ "color": "#928A81" }}>—</span></div>
</div>
</>)}
{t2 && (<>
<div style={{ "background": "#fff", "width": "100%", "maxWidth": "440px", "padding": "28px", "boxShadow": "0 20px 50px rgba(34,30,27,.1)", "display": "flex", "flexDirection": "column", "gap": "6px" }}>
<p style={{ "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#6E2E34", "marginBottom": "10px" }}>Roteiro do dia · 14/03</p>
<div style={{ "display": "grid", "gridTemplateColumns": "48px minmax(0,1fr) auto", "gap": "14px", "padding": "13px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "14px" }}><span style={{ "color": "#928A81" }}>14:00</span><span>Flor &amp; Casa · montagem</span><span style={{ "color": "#928A81" }}></span></div>
<div style={{ "display": "grid", "gridTemplateColumns": "48px minmax(0,1fr) auto", "gap": "14px", "padding": "13px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "14px" }}><span style={{ "color": "#928A81" }}>16:30</span><span>Buffet Aurora · entrada</span><span style={{ "color": "#928A81" }}></span></div>
<div style={{ "display": "grid", "gridTemplateColumns": "48px minmax(0,1fr) auto", "gap": "14px", "padding": "13px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "14px" }}><span style={{ "color": "#928A81" }}>18:30</span><span>Banda Lume · som</span><span style={{ "color": "#928A81" }}></span></div>
<div style={{ "display": "grid", "gridTemplateColumns": "48px minmax(0,1fr) auto", "gap": "14px", "padding": "13px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "14px" }}><span style={{ "color": "#928A81" }}>19:00</span><span>Cerimônia</span><span style={{ "color": "#928A81" }}></span></div>
<div style={{ "display": "grid", "gridTemplateColumns": "48px minmax(0,1fr) auto", "gap": "14px", "padding": "13px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "14px" }}><span style={{ "color": "#928A81" }}>20:15</span><span>Jantar servido</span><span style={{ "color": "#928A81" }}></span></div>
</div>
</>)}
{t3 && (<>
<div style={{ "width": "250px", "background": "#fff", "borderRadius": "32px", "padding": "9px", "boxShadow": "0 24px 50px rgba(34,30,27,.18)" }}>
<div style={{ "background": "#FBF9F5", "borderRadius": "24px", "padding": "20px 16px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
<p style={{ "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#6E2E34" }}>Roteiro do evento</p>
<p style={{ "font": "500 21px/1.15 var(--eo-serif)" }}>Buffet Aurora</p>
<div style={{ "display": "flex", "flexDirection": "column", "fontSize": "13px" }}>
<div style={{ "display": "flex", "gap": "12px", "padding": "9px 0", "borderTop": "1px solid #E6E0D8" }}><span style={{ "width": "40px", "color": "#928A81" }}>14:00</span>Acesso ao salão</div>
<div style={{ "display": "flex", "gap": "12px", "padding": "9px 8px", "margin": "0 -8px", "background": "#F3E9E6" }}><span style={{ "width": "40px", "color": "#6E2E34" }}>16:30</span>Entrada do buffet</div>
<div style={{ "display": "flex", "gap": "12px", "padding": "9px 0", "borderTop": "1px solid #E6E0D8" }}><span style={{ "width": "40px", "color": "#928A81" }}>23:30</span>Retirada</div>
</div>
<div style={{ "background": "#221E1B", "color": "#FAF8F5", "textAlign": "center", "padding": "11px", "borderRadius": "12px", "fontSize": "13px" }}>Iniciar</div>
<p style={{ "textAlign": "center", "fontSize": "11px", "color": "#928A81" }}>Esta página atualiza sozinha.</p>
</div>
</div>
</>)}
{t4 && (<>
<div style={{ "width": "100%", "maxWidth": "400px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
<div style={{ "background": "#fff", "padding": "16px 18px", "boxShadow": "0 12px 30px rgba(34,30,27,.1)", "display": "flex", "gap": "12px" }}><span style={{ "width": "8px", "height": "8px", "borderRadius": "50%", "background": "#6E7F63", "marginTop": "6px", "flex": "none" }}></span><div style={{ "display": "flex", "flexDirection": "column", "gap": "2px" }}><p style={{ "fontSize": "14px", "fontWeight": "400" }}>Buffet Aurora confirmou 16:30</p><p style={{ "fontSize": "12px", "color": "#928A81" }}>há 2 min</p></div></div>
<div style={{ "background": "#fff", "padding": "16px 18px", "boxShadow": "0 12px 30px rgba(34,30,27,.1)", "display": "flex", "gap": "12px" }}><span style={{ "width": "8px", "height": "8px", "borderRadius": "50%", "background": "#A5813C", "marginTop": "6px", "flex": "none" }}></span><div style={{ "display": "flex", "flexDirection": "column", "gap": "2px" }}><p style={{ "fontSize": "14px", "fontWeight": "400" }}>Problema · microfone da cerimônia</p><p style={{ "fontSize": "12px", "color": "#928A81" }}>Banda Lume · há 5 min</p></div></div>
<div style={{ "background": "#fff", "padding": "16px 18px", "boxShadow": "0 12px 30px rgba(34,30,27,.1)", "display": "flex", "gap": "12px" }}><span style={{ "width": "8px", "height": "8px", "borderRadius": "50%", "background": "#6E7F63", "marginTop": "6px", "flex": "none" }}></span><div style={{ "display": "flex", "flexDirection": "column", "gap": "2px" }}><p style={{ "fontSize": "14px", "fontWeight": "400" }}>Bia chegou ao posto do cortejo</p><p style={{ "fontSize": "12px", "color": "#928A81" }}>Equipe · há 9 min</p></div></div>
</div>
</>)}
{t5 && (<>
<div style={{ "background": "#fff", "width": "100%", "maxWidth": "360px", "padding": "26px", "boxShadow": "0 20px 50px rgba(34,30,27,.1)", "display": "flex", "flexDirection": "column", "gap": "16px" }}>
<p style={{ "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#6E2E34" }}>Portal da cliente</p>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "4px" }}><p style={{ "font": "500 19px/1.2 var(--eo-serif)" }}>Com vocês agora</p><p style={{ "fontSize": "13px", "color": "#6B6259" }}>Escolher a paleta · até 20/01</p></div>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "4px", "borderTop": "1px solid #E6E0D8", "paddingTop": "14px" }}><p style={{ "font": "500 19px/1.2 var(--eo-serif)" }}>A cerimonialista está cuidando</p><p style={{ "fontSize": "13px", "color": "#6B6259" }}>Confirmação do DJ</p></div>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "4px", "borderTop": "1px solid #E6E0D8", "paddingTop": "14px" }}><p style={{ "font": "500 19px/1.2 var(--eo-serif)" }}>Já resolvido</p><p style={{ "fontSize": "13px", "color": "#6B6259" }}>Buffet, fotografia e salão</p></div>
</div>
</>)}
{t6 && (<>
<div style={{ "background": "#fff", "width": "100%", "maxWidth": "440px", "padding": "26px", "boxShadow": "0 20px 50px rgba(34,30,27,.1)", "display": "flex", "flexDirection": "column", "gap": "18px" }}>
<p style={{ "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#6E2E34" }}>Prestação de contas · Marina &amp; Téo</p>
<div className="s2-contas" style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "12px" }}>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "4px" }}><span style={{ "fontSize": "12px", "color": "#928A81" }}>Contratado</span><span style={{ "font": "400 22px/1 var(--eo-serif)", "whiteSpace": "nowrap" }}>R$ 86.400</span></div>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "4px" }}><span style={{ "fontSize": "12px", "color": "#928A81" }}>Pago</span><span style={{ "font": "400 22px/1 var(--eo-serif)", "whiteSpace": "nowrap" }}>R$ 71.200</span></div>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "4px" }}><span style={{ "fontSize": "12px", "color": "#928A81" }}>Em aberto</span><span style={{ "font": "400 22px/1 var(--eo-serif)", "color": "#A5813C", "whiteSpace": "nowrap" }}>R$ 15.200</span></div>
</div>
<div style={{ "display": "flex", "flexDirection": "column" }}>
<div style={{ "display": "grid", "gridTemplateColumns": "minmax(0,1fr) auto auto", "gap": "14px", "padding": "0 0 8px", "fontSize": "11px", "letterSpacing": ".1em", "textTransform": "uppercase", "color": "#928A81" }}><span>Fornecedor</span><span style={{ "textAlign": "right" }}>Pago</span><span style={{ "textAlign": "right", "minWidth": "78px" }}>Em aberto</span></div>
<div style={{ "display": "grid", "gridTemplateColumns": "minmax(0,1fr) auto auto", "gap": "14px", "padding": "11px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "13px" }}><span>Buffet Aurora</span><span style={{ "color": "#6B6259", "textAlign": "right" }}>R$ 38.000</span><span style={{ "color": "#928A81", "textAlign": "right", "minWidth": "78px" }}>—</span></div>
<div style={{ "display": "grid", "gridTemplateColumns": "minmax(0,1fr) auto auto", "gap": "14px", "padding": "11px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "13px" }}><span>Flor &amp; Casa</span><span style={{ "color": "#6B6259", "textAlign": "right" }}>R$ 14.500</span><span style={{ "color": "#A5813C", "textAlign": "right", "minWidth": "78px" }}>R$ 6.500</span></div>
<div style={{ "display": "grid", "gridTemplateColumns": "minmax(0,1fr) auto auto", "gap": "14px", "padding": "11px 0", "borderTop": "1px solid #E6E0D8", "fontSize": "13px" }}><span>Banda Lume</span><span style={{ "color": "#6B6259", "textAlign": "right" }}>R$ 9.000</span><span style={{ "color": "#A5813C", "textAlign": "right", "minWidth": "78px" }}>R$ 3.000</span></div>
</div>
<div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "flexWrap": "wrap", "borderTop": "1px solid #E6E0D8", "paddingTop": "16px" }}>
<span style={{ "fontSize": "12px", "color": "#928A81" }}>12 comprovantes anexados</span>
<span style={{ "background": "#221E1B", "color": "#FAF8F5", "padding": "10px 16px", "fontSize": "13px", "whiteSpace": "nowrap" }}>Entregar ao casal</span>
</div>
</div>
</>)}
</div>
</div>
<div style={{ "display": "flex", "justifyContent": "center" }}><button onClick={tourNext} style={{ "whiteSpace": "nowrap", "cursor": "pointer", "background": "transparent", "border": "0", "borderBottom": "1px solid #221E1B", "padding": "6px 2px", "font": "300 15px var(--eo-sans)", "color": "#221E1B" }}>{tourNextLabel}</button></div>
</section>
<section id="a-demo" style={{ "background": "#FBF9F5", "borderTop": "1px solid rgba(34,30,27,.1)", "borderBottom": "1px solid rgba(34,30,27,.1)" }}>
<div className="s2-g" style={{ "maxWidth": "1200px", "margin": "0 auto", "padding": "110px 32px", "display": "flex", "flexDirection": "column", "gap": "40px" }}>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "14px", "textAlign": "center", "alignItems": "center" }}>
<p style={{ "fontSize": "12px", "letterSpacing": ".22em", "textTransform": "uppercase", "color": "#6E2E34", "fontWeight": "400" }}>Experimente</p>
<h2 style={{ "font": "400 clamp(36px,4vw,52px)/1.08 var(--eo-serif)" }}>Crie um evento agora e veja o que ele já traz pronto.</h2>
<p style={{ "fontSize": "15px", "color": "#928A81" }}>Leva 30 segundos, sem cadastro. É só uma demonstração.</p>
</div>
<div style={{ "background": "#fff", "border": "1px solid rgba(34,30,27,.1)", "boxShadow": "0 30px 60px rgba(34,30,27,.08)", "overflow": "hidden" }}>
<div style={{ "display": "flex", "alignItems": "center", "gap": "14px", "padding": "12px 18px", "borderBottom": "1px solid #E6E0D8", "background": "#FBF9F5" }}>
<div style={{ "display": "flex", "gap": "6px" }}><span style={{ "width": "9px", "height": "9px", "borderRadius": "50%", "background": "#E0D8CC" }}></span><span style={{ "width": "9px", "height": "9px", "borderRadius": "50%", "background": "#E0D8CC" }}></span><span style={{ "width": "9px", "height": "9px", "borderRadius": "50%", "background": "#E0D8CC" }}></span></div>
<span style={{ "font": "11px ui-monospace,Menlo,monospace", "color": "#928A81", "background": "#F3EEE6", "padding": "5px 12px", "borderRadius": "3px" }}>eorganizei.com.br/eventos/novo</span>
</div>
<div className="s2-app" style={{ "display": "grid", "gridTemplateColumns": "minmax(0,200px) minmax(0,1fr)" }}>
<div className="s2-side" style={{ "background": "#221E1B", "color": "#CFC6BE", "padding": "24px 18px", "display": "flex", "flexDirection": "column", "gap": "4px", "fontSize": "13px" }}>
<p style={{ "font": "500 20px/1 var(--eo-serif)", "color": "#FAF8F5", "marginBottom": "18px" }}>eOrganizei</p>
<span style={{ "padding": "8px 10px" }}>Painel</span>
<span style={{ "padding": "8px 10px", "background": "rgba(247,243,236,.08)", "color": "#FAF8F5", "borderRadius": "2px" }}>Eventos</span>
<span style={{ "padding": "8px 10px" }}>Fornecedores</span>
<span style={{ "padding": "8px 10px" }}>Roteiro do dia</span>
<span style={{ "padding": "8px 10px" }}>Financeiro</span>
<span style={{ "padding": "8px 10px" }}>Portal da cliente</span>
</div>
<div className="s2-miolo" style={{ "padding": "36px 40px", "minHeight": "420px" }}>
{dFormOpen && (<>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "22px", "maxWidth": "420px" }}>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "4px" }}><p style={{ "fontSize": "12px", "color": "#928A81" }}>Eventos / Novo evento</p><p style={{ "font": "500 28px/1.1 var(--eo-serif)" }}>Novo evento</p></div>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "8px" }}><span style={{ "fontSize": "13px", "color": "#6B6259" }}>Tipo</span>
<div style={{ "display": "flex", "gap": "8px", "flexWrap": "wrap" }}>
<button onClick={setCasamento} style={{ "cursor": "pointer", "padding": "10px 18px", "border": "1px solid #6E2E34", "borderRadius": "2px", "font": "400 14px var(--eo-sans)", "background": `${tCasBg}`, "color": `${tCasC}` }}>Casamento</button>
<button onClick={setDebutante} style={{ "cursor": "pointer", "padding": "10px 18px", "border": "1px solid #6E2E34", "borderRadius": "2px", "font": "400 14px var(--eo-sans)", "background": `${tDebBg}`, "color": `${tDebC}` }}>Debutante</button>
</div></div>
<label style={{ "display": "flex", "flexDirection": "column", "gap": "8px", "fontSize": "13px", "color": "#6B6259" }}>{nameLabel}
<input value={dName} onChange={onName} placeholder={namePh} style={{ "padding": "13px 14px", "border": "1px solid #E6E0D8", "borderRadius": "2px", "font": "300 15px var(--eo-sans)", "color": "#221E1B", "background": "#FBF9F5", "outline": "none" }} /></label>
<label style={{ "display": "flex", "flexDirection": "column", "gap": "8px", "fontSize": "13px", "color": "#6B6259" }}>Data
<input type="date" value={dDate} onChange={onDate} style={{ "padding": "12px 14px", "border": "1px solid #E6E0D8", "borderRadius": "2px", "font": "300 15px var(--eo-sans)", "color": "#221E1B", "background": "#FBF9F5", "outline": "none" }} /></label>
<button onClick={create} style={{ "cursor": "pointer", "alignSelf": "flex-start", "background": "#6E2E34", "color": "#FAF8F5", "border": "0", "padding": "15px 26px", "borderRadius": "2px", "font": "400 15px var(--eo-sans)", "letterSpacing": ".03em" }}>Criar evento</button>
</div>
</>)}
{dCreated && (<>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "28px" }}>
<div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "16px", "flexWrap": "wrap" }}>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "6px" }}><p style={{ "fontSize": "12px", "color": "#6E7F63" }}>Evento criado</p><p style={{ "font": "500 30px/1.1 var(--eo-serif)" }}>{evTitle}</p><p style={{ "fontSize": "14px", "color": "#928A81" }}>{evDate} · faltam {evDays} dias</p></div>
<button onClick={reset} style={{ "cursor": "pointer", "background": "transparent", "border": "0", "borderBottom": "1px solid #221E1B", "padding": "4px 0", "font": "300 14px var(--eo-sans)", "color": "#221E1B" }}>Criar outro</button>
</div>
<div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(100%,220px),1fr))", "gap": "16px" }}>
<div style={{ "background": "#FBF9F5", "border": "1px solid #E6E0D8", "padding": "20px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
<p style={{ "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#6E2E34" }}>Planejamento</p>
{evPlan.map((p: any, i: number) => (<div key={i} style={{ "display": "flex", "justifyContent": "space-between", "gap": "10px", "fontSize": "13px", "paddingBottom": "10px", "borderBottom": "1px solid #E6E0D8" }}><span>{p.t}</span><span style={{ "color": "#928A81", "whiteSpace": "nowrap" }}>até {p.d}</span></div>))}
</div>
<div style={{ "background": "#FBF9F5", "border": "1px solid #E6E0D8", "padding": "20px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
<p style={{ "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#6E2E34" }}>Roteiro do dia</p>
{evRoteiro.map((r: any, i: number) => (<div key={i} style={{ "display": "flex", "gap": "12px", "fontSize": "13px", "paddingBottom": "10px", "borderBottom": "1px solid #E6E0D8" }}><span style={{ "width": "40px", "color": "#928A81" }}>{r.h}</span><span>{r.t}</span></div>))}
</div>
<div style={{ "background": "#FBF9F5", "border": "1px solid #E6E0D8", "padding": "20px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
<p style={{ "fontSize": "11px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#6E2E34" }}>Financeiro</p>
<p style={{ "font": "400 32px/1 var(--eo-serif)" }}>R$ 0,00</p>
<p style={{ "fontSize": "13px", "lineHeight": "1.6", "color": "#6B6259" }}>Esperando o primeiro contrato. Quando você lançar a cliente e os fornecedores, o resultado do evento aparece aqui.</p>
</div>
</div>
<div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "flexWrap": "wrap", "background": "#F3E9E6", "padding": "18px 22px" }}>
<p style={{ "fontSize": "14px" }}>Na conta gratuita, você faz isso com um evento real, até o fim.</p>
<a href={hrefConta} style={{ "background": "#6E2E34", "color": "#FAF8F5", "padding": "12px 20px", "borderRadius": "2px", "fontSize": "14px", "fontWeight": "400" }}>Criar minha conta</a>
</div>
</div>
</>)}
</div>
</div>
</div>
</div>
</section>
<section id="a-lista" style={{ "background": "#F3E9E6" }}>
<div className="s2-g" style={{ "maxWidth": "900px", "margin": "0 auto", "padding": "96px 32px", "display": "flex", "flexDirection": "column", "gap": "18px", "textAlign": "center", "alignItems": "center" }}>
<p style={{ "fontSize": "12px", "letterSpacing": ".22em", "textTransform": "uppercase", "color": "#6E2E34", "fontWeight": "400" }}>Lista de presentes</p>
<h2 style={{ "font": "400 clamp(34px,4vw,48px)/1.1 var(--eo-serif)" }}>A lista do casal também paga você.</h2>
<p style={{ "fontSize": "16px", "lineHeight": "1.6", "color": "#6B6259", "maxWidth": "600px" }}>Os convidados presenteiam por Pix ou cartão em até 6 vezes. Metade do que o eOrganizei ganha na lista é sua, por Pix, todo mês.</p>
<p style={{ "fontSize": "13px", "color": "#928A81" }}>Taxa de 3,89% por presente · em todos os planos</p>
</div>
</section>
<section className="s2-g" id="a-planos" style={{ "maxWidth": "1200px", "margin": "0 auto", "padding": "110px 32px", "display": "flex", "flexDirection": "column", "gap": "44px" }}>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "14px", "textAlign": "center", "alignItems": "center" }}>
<p style={{ "fontSize": "12px", "letterSpacing": ".22em", "textTransform": "uppercase", "color": "#6E2E34", "fontWeight": "400" }}>Planos</p>
<h2 style={{ "font": "400 clamp(36px,4vw,52px)/1.08 var(--eo-serif)" }}>O dia do evento em todos os planos.</h2>
<p style={{ "fontSize": "15px", "color": "#928A81" }}>Roteiro, link do fornecedor e lista de presentes desde o Gratuito. Cancele quando quiser.</p>
</div>
<div className="s2-planos" style={{ "display": "grid", "gridTemplateColumns": "repeat(4,minmax(0,1fr))", "gap": "12px", "overflowX": "auto" }}>
<div style={{ "background": "#fff", "border": "1px solid rgba(34,30,27,.08)", "padding": "30px 22px", "display": "flex", "flexDirection": "column", "gap": "14px", "minWidth": "200px" }}>
<p style={{ "font": "500 24px/1 var(--eo-serif)" }}>Gratuito</p>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "6px" }}><p style={{ "font": "400 clamp(26px,2.4vw,34px)/1.1 var(--eo-serif)", "display": "flex", "flexWrap": "wrap", "alignItems": "baseline", "columnGap": "4px" }}>R$ 0</p></div>
<p style={{ "fontSize": "15px", "color": "#6B6259" }}>1 evento</p><p style={{ "fontSize": "13px", "lineHeight": "1.55", "color": "#928A81", "flex": "1" }}>Roteiro, planejamento, link do fornecedor, site, convite e lista de presentes</p>
<a href={hrefConta} style={{ "textAlign": "center", "padding": "13px", "border": "1px solid #221E1B", "fontSize": "14px" }}>Começar com 1 evento</a></div>
<div style={{ "background": "#fff", "border": "1px solid rgba(34,30,27,.08)", "padding": "30px 22px", "display": "flex", "flexDirection": "column", "gap": "14px", "minWidth": "200px" }}>
<p style={{ "font": "500 24px/1 var(--eo-serif)" }}>Essencial</p>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "6px" }}><p style={{ "font": "400 clamp(26px,2.4vw,34px)/1.1 var(--eo-serif)", "display": "flex", "flexWrap": "wrap", "alignItems": "baseline", "columnGap": "4px" }}>{precoEssencial}<span style={{ "font": "300 14px var(--eo-sans)", "color": "#928A81" }}> /mês</span></p>{notaPromo && (<><p style={{ "fontSize": "12px", "color": "#6E2E34" }}>{notaPromo}</p></>)}</div>
<p style={{ "fontSize": "15px", "color": "#6B6259" }}>{eventosEssencial}</p><p style={{ "fontSize": "13px", "lineHeight": "1.55", "color": "#928A81", "flex": "1" }}>Tudo do Gratuito, mais confirmação de presença, propostas, financeiro da empresa, impressão, estoque e Google Agenda</p>
<a href={`${hrefPlano}essencial`} style={{ "textAlign": "center", "padding": "13px", "border": "1px solid #221E1B", "fontSize": "14px" }}>Escolher</a></div>
<div style={{ "background": "#6E2E34", "color": "#FAF8F5", "padding": "30px 22px", "display": "flex", "flexDirection": "column", "gap": "14px", "minWidth": "200px" }}>
<div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "baseline", "gap": "8px", "flexWrap": "wrap" }}><p style={{ "font": "500 24px/1 var(--eo-serif)" }}>Profissional</p><span style={{ "whiteSpace": "nowrap", "fontSize": "10px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#E6CFC9" }}>mais escolhido</span></div>
<p style={{ "font": "400 clamp(26px,2.4vw,34px)/1.1 var(--eo-serif)", "display": "flex", "flexWrap": "wrap", "alignItems": "baseline", "columnGap": "4px" }}>{precoProfissional}<span style={{ "font": "300 14px var(--eo-sans)", "color": "#E6CFC9" }}> /mês</span></p>
<p style={{ "fontSize": "15px", "color": "#EBDCD8" }}>{eventosProfissional}</p><p style={{ "fontSize": "13px", "lineHeight": "1.55", "color": "#E6CFC9", "flex": "1" }}>Tudo do Essencial, mais o relatório comercial</p>
<a href={`${hrefPlano}profissional`} style={{ "textAlign": "center", "padding": "13px", "background": "#FAF8F5", "color": "#6E2E34", "fontSize": "14px", "fontWeight": "400" }}>Escolher</a></div>
<div style={{ "background": "#fff", "border": "1px solid rgba(34,30,27,.08)", "padding": "30px 22px", "display": "flex", "flexDirection": "column", "gap": "14px", "minWidth": "200px" }}>
<p style={{ "font": "500 24px/1 var(--eo-serif)" }}>Master</p>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "6px" }}><p style={{ "font": "400 clamp(26px,2.4vw,34px)/1.1 var(--eo-serif)", "display": "flex", "flexWrap": "wrap", "alignItems": "baseline", "columnGap": "4px" }}>{precoMaster}<span style={{ "font": "300 14px var(--eo-sans)", "color": "#928A81" }}> /mês</span></p></div>
<p style={{ "fontSize": "15px", "color": "#6B6259" }}>{eventosMaster}</p><p style={{ "fontSize": "13px", "lineHeight": "1.55", "color": "#928A81", "flex": "1" }}>Tudo do Profissional, mais o assistente do evento com IA e a sua marca no lugar da nossa</p>
<a href={`${hrefPlano}master`} style={{ "textAlign": "center", "padding": "13px", "border": "1px solid #221E1B", "fontSize": "14px" }}>Escolher</a></div>
</div>
</section>
<section className="s2-g" id="a-duvidas" style={{ "maxWidth": "900px", "margin": "0 auto", "padding": "40px 32px 110px", "display": "flex", "flexDirection": "column" }}>
<div style={{ "padding": "22px 0", "borderTop": "1px solid rgba(34,30,27,.15)", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(100%,300px),1fr))", "gap": "8px 40px" }}><h3 style={{ "font": "500 22px/1.25 var(--eo-serif)" }}>O fornecedor precisa baixar algo?</h3><p style={{ "fontSize": "15px", "lineHeight": "1.6", "color": "#6B6259" }}>Não. Ele abre o link no celular.</p></div>
<div style={{ "padding": "22px 0", "borderTop": "1px solid rgba(34,30,27,.15)", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(100%,300px),1fr))", "gap": "8px 40px" }}><h3 style={{ "font": "500 22px/1.25 var(--eo-serif)" }}>Preciso largar a planilha?</h3><p style={{ "fontSize": "15px", "lineHeight": "1.6", "color": "#6B6259" }}>Não. Comece por um evento.</p></div>
<div style={{ "padding": "22px 0", "borderTop": "1px solid rgba(34,30,27,.15)", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(100%,300px),1fr))", "gap": "8px 40px" }}><h3 style={{ "font": "500 22px/1.25 var(--eo-serif)" }}>E se eu não gostar?</h3><p style={{ "fontSize": "15px", "lineHeight": "1.6", "color": "#6B6259" }}>Cancele sem multa.</p></div>
</section>
{sistemaPorDentro}
<section style={{ "background": "#F2EEE9" }}>
<div className="s2-g" style={{ "maxWidth": "900px", "margin": "0 auto", "padding": "100px 32px", "textAlign": "center", "display": "flex", "flexDirection": "column", "gap": "26px", "alignItems": "center" }}>
<h2 style={{ "font": "400 clamp(40px,5vw,60px)/1.05 var(--eo-serif)" }}>Comece pelo seu próximo evento.</h2>
<a href={hrefConta} style={{ "background": "#6E2E34", "color": "#FAF8F5", "padding": "17px 32px", "borderRadius": "2px", "fontSize": "15px", "fontWeight": "400", "letterSpacing": ".03em" }}>Criar meu primeiro evento</a>
<p style={{ "fontSize": "13px", "color": "#928A81" }}>Para 1 evento · sem cartão</p>
</div>
</section>
<footer style={{ "background": "#221E1B", "color": "#CFC6BE" }}>
<div className="s2-g" style={{ "maxWidth": "1200px", "margin": "0 auto", "padding": "72px 32px 96px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(100%,180px),1fr))", "gap": "40px", "fontSize": "14px" }}>
<div className="s2-marca" style={{ "display": "flex", "flexDirection": "column", "gap": "14px", "gridColumn": "span 2", "minWidth": "0" }}><p style={{ "display": "flex", "alignItems": "center", "gap": "10px", "font": "500 28px/1 var(--eo-serif)", "color": "#FAF8F5" }}><svg width="30" height="30" viewBox="0 0 64 64" style={{ "flex": "none" }}><rect width="64" height="64" rx="13" fill="#6E2E34"></rect><g fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round"><path d="M18 33H46"></path><path d="M46 33A14 14 0 1 0 41.9 42.9"></path></g></svg>eOrganizei</p><p style={{ "lineHeight": "1.6", "maxWidth": "320px" }}>O sistema das cerimonialistas e assessorias de eventos.</p></div>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}><p style={{ "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase", "color": "#928A81" }}>Produto</p><a href="#a-como">Como funciona</a><a href="#a-demo">Experimente</a><a href="#a-planos">Planos</a><a href="#a-duvidas">Dúvidas</a></div>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}><p style={{ "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase", "color": "#928A81" }}>Contato</p><a href="https://instagram.com/eorganizei" target="_blank" rel="noopener noreferrer">Instagram</a><a href="/login">Entrar</a></div>
<div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}><p style={{ "fontSize": "11px", "letterSpacing": ".18em", "textTransform": "uppercase", "color": "#928A81" }}>Legal</p><a href="/termos">Termos e condições</a><a href="/privacidade">Privacidade</a></div>
</div>
<div className="s2-g" style={{ "borderTop": "1px solid rgba(247,243,236,.12)" }}><p style={{ "maxWidth": "1200px", "margin": "0 auto", "padding": "22px 32px 90px", "fontSize": "12px", "color": "#928A81" }}>© 2026 eOrganizei</p></div>
</footer>
</div>
  );
}
