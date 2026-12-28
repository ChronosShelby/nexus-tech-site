(() => {
  const raiz = document.body.dataset.raiz || "";
  const pagina = document.body.dataset.pagina;
  const link = (p) => window.PAGINA_UNICA ? "#" + (p.replace("/", "") || "inicio")
    : raiz + p + (location.protocol === "file:" ? "index.html" : "") || "./";
  const zap = (msg) => `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(msg)}`;
  const GERAL = "Olá! Acessei o site da NEXUS TECH e gostaria de solicitar atendimento.";
  const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const precoTexto = (x) => x.tipo === "orcamento" ? "Sob orçamento" : (x.tipo === "partir" ? "A partir de " : "") + reais(x.preco);
  const mensagem = (x) => {
    const base = `Olá! Acessei o site da NEXUS TECH e gostaria de solicitar informações sobre o serviço de ${x.nome}`;
    if (x.tipo === "orcamento") return base + " e pedir um orçamento.";
    return base + (x.tipo === "partir" ? `, com valor a partir de ${reais(x.preco)}.` : `, no valor de ${reais(x.preco)}.`);
  };
  const externo = 'target="_blank" rel="noopener"';

  const menu = [["inicio", "", "Início"], ["servicos", "servicos/", "Serviços"], ["sobre", "sobre/", "Sobre"], ["contato", "contato/", "Contato"]];
  const nav = menu.map(([id, url, nome]) => `<a href="${link(url)}"${id === pagina ? ' aria-current="page"' : ""}>${nome}</a>`).join("");
  const marca = `<a class="marca" href="${link("")}"><img src="${raiz}src/assets/img/logo.svg" alt="" width="36" height="36"><span>NEXUS <b>TECH</b></span></a>`;

  document.querySelector("header").innerHTML = `<div class="faixa topo">${marca}<button type="button" id="menu" aria-expanded="false" aria-controls="nav-p">Menu</button><nav id="nav-p" aria-label="Principal">${nav}</nav></div>`;
  const menuB = document.getElementById("menu");
  const fecharMenu = () => { menuB.setAttribute("aria-expanded", "false"); menuB.textContent = "Menu"; };
  menuB.addEventListener("click", () => { const abrir = menuB.getAttribute("aria-expanded") !== "true"; menuB.setAttribute("aria-expanded", abrir); menuB.textContent = abrir ? "Fechar" : "Menu"; });
  document.getElementById("nav-p").addEventListener("click", fecharMenu);
  addEventListener("hashchange", fecharMenu);
  document.body.insertAdjacentHTML("beforeend", `<a id="zap-fixo" href="${zap(GERAL)}" ${externo} aria-label="Falar no WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 0 1-13 8l-5 1 1.5-4.5A9 9 0 1 1 21 12zM8 12h.01M12 12h.01M16 12h.01"/></svg></a>`);
  document.querySelector("footer").innerHTML = `<div class="faixa rodape">
    <div class="r-marca">${marca}<p>Informática e soluções tecnológicas.</p>
      <a class="botao claro" href="${zap(GERAL)}" ${externo}>WhatsApp ${EMPRESA.telefone}</a></div>
    <div><h2>Navegação</h2><nav aria-label="Rodapé">${nav}</nav></div>
    <div><h2>Atendimento</h2><p>São Simão – Goiás<br>Presencial e remoto<br>Pix, dinheiro e cartão</p></div>
    <p class="direitos">© ${new Date().getFullYear()} NEXUS TECH. Todos os direitos reservados.</p></div>`;

  document.querySelectorAll("[data-zap]").forEach((a) => { a.href = zap(a.dataset.zap || GERAL); a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll("[data-telefone]").forEach((e) => (e.textContent = EMPRESA.telefone));

  const cartao = (x) => `<article class="cartao">
    <p class="categoria">${CATEGORIAS.find((c) => c.id === x.cat).nome}</p>
    <h3>${x.nome}</h3>
    <details><summary>Ver detalhes</summary>
    <p>${x.descricao}</p>
    ${x.inclusos ? `<p class="info">Itens inclusos:</p><ul>${x.inclusos.map((i) => `<li>${i}</li>`).join("")}</ul>` : ""}
    ${x.atendimento ? `<p class="info">Atendimento ${x.atendimento.toLowerCase()}. ${x.duracao}.</p>` : ""}
    </details>
    <div class="pe"><strong class="preco">${precoTexto(x)}</strong>
    <button type="button" class="add" data-add="${x.nome}"></button>
    <a class="botao" href="${zap(mensagem(x))}" ${externo} aria-label="Solicitar ${x.nome} pelo WhatsApp">Solicitar</a></div>
  </article>`;

  /* ---- orçamento ---- */
  const CHAVE = "nexus-orcamento";
  let itens = [];
  try { itens = JSON.parse(localStorage.getItem(CHAVE) || "[]").filter((n) => SERVICOS.some((x) => x.nome === n)); } catch (e) { itens = []; }

  document.body.insertAdjacentHTML("beforeend", `<div id="barra" hidden><button type="button" class="botao" id="abrir"></button></div>
    <dialog id="orcamento" aria-labelledby="t-orc"><div class="topo-d"><h2 id="t-orc">Meu orçamento</h2><button type="button" id="fechar">Fechar</button></div>
    <ul id="escolhidos"></ul><p id="soma" class="numero"></p><p id="nota" class="info"></p>
    <a id="enviar" class="botao" ${externo}>Enviar pelo WhatsApp</a></dialog>`);
  const $ = (id) => document.getElementById(id);
  const janela = $("orcamento");

  function atualizar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch (e) { /* segue sem salvar */ }
    const sel = itens.map((n) => SERVICOS.find((x) => x.nome === n));
    const soma = sel.reduce((t, x) => t + (x.preco || 0), 0);
    const minimo = sel.some((x) => x.tipo !== "fixo");
    const total = !soma ? "Sob orçamento" : (minimo ? "A partir de " : "") + reais(soma);
    document.querySelectorAll("[data-add]").forEach((b) => {
      const dentro = itens.includes(b.dataset.add);
      b.textContent = dentro ? "✓ No orçamento" : "+ Orçamento";
      b.setAttribute("aria-pressed", dentro);
    });
    $("barra").hidden = !sel.length;
    document.body.classList.toggle("com-barra", sel.length > 0);
    $("abrir").textContent = `Ver orçamento (${sel.length}) · ${total}`;
    $("escolhidos").innerHTML = sel.map((x) => `<li><span>${x.nome}<br><small>${precoTexto(x)}</small></span><button type="button" data-tirar="${x.nome}" aria-label="Remover ${x.nome}">Remover</button></li>`).join("");
    $("soma").textContent = sel.length ? total : "Nenhum serviço escolhido";
    const repetido = itens.some((n) => n.startsWith("Formatação de")) && ["Instalação do Windows", "Instalação de drivers", "Instalação e configuração do pacote Office"].some((n) => itens.includes(n));
    $("nota").textContent = (repetido ? "A formatação já inclui Windows, drivers e Office. Se for para o mesmo aparelho, remova o item repetido. " : "")
      + (sel.some((x) => x.tipo === "orcamento") && soma ? "A soma não inclui os itens sob orçamento. " : "")
      + (itens.some((n) => n.startsWith("Formatação de") || n === "Instalação do Windows") ? "Faça backup dos seus arquivos antes do serviço. " : "")
      + "Estimativa de mão de obra. Peças e licenças não estão inclusas.";
    $("enviar").hidden = !sel.length;
    $("enviar").href = zap("Olá! Acessei o site da NEXUS TECH e gostaria de um orçamento para:\n" + sel.map((x) => `• ${x.nome} (${precoTexto(x)})`).join("\n") + `\nEstimativa: ${total}`);
  }

  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    const tirar = e.target.closest("[data-tirar]");
    if (add) { const n = add.dataset.add; itens = itens.includes(n) ? itens.filter((i) => i !== n) : [...itens, n]; atualizar(); }
    if (tirar) { itens = itens.filter((i) => i !== tirar.dataset.tirar); atualizar(); }
    if (e.target.id === "abrir") janela.showModal();
    if (e.target.id === "fechar" || e.target === janela) janela.close();
  });

  /* ---- qual serviço eu preciso ---- */
  const PROBLEMAS = {
    "Formatação": ["Formatação de computador", "Formatação de notebook"],
    "Computador lento": ["Otimização do Windows", "Limpeza de arquivos desnecessários", "Remoção de programas indesejados"],
    "Suspeita de vírus": ["Remoção de vírus e malwares"],
    "Erro ou travamento": ["Resolução de problemas do Windows", "Formatação de computador", "Formatação de notebook"],
    "Internet ou Wi-Fi": ["Configuração de roteador", "Configuração de rede local"],
    "Impressora": ["Configuração de impressora Wi-Fi", "Compartilhamento de impressora em rede"],
    "Instalar programas": ["Instalação e configuração de programas e softwares", "Instalação e configuração do pacote Office", "Instalação de drivers"],
    "Minha empresa": SERVICOS.filter((x) => x.cat === "empresas").map((x) => x.nome),
  };
  const problemas = $("problemas");
  if (problemas) {
    problemas.innerHTML = Object.keys(PROBLEMAS).map((p) => `<button type="button" aria-pressed="false">${p}</button>`).join("");
    problemas.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      problemas.querySelectorAll("button").forEach((o) => o.setAttribute("aria-pressed", o === b));
      $("sugestoes").innerHTML = PROBLEMAS[b.textContent].map((n) => cartao(SERVICOS.find((x) => x.nome === n))).join("");
      atualizar();
    });
  }

  const destaques = document.getElementById("destaques");
  if (destaques) destaques.innerHTML = SERVICOS.filter((x) => x.destaque).map((x) => `<li><span>${x.nome}<strong>${precoTexto(x)}</strong></span><a class="botao" href="${zap(mensagem(x))}" ${externo} aria-label="Solicitar ${x.nome} pelo WhatsApp">Solicitar</a></li>`).join("");

  const inicial = document.getElementById("busca-inicial");
  if (inicial) inicial.addEventListener("submit", (e) => {
    e.preventDefault();
    const termo = document.getElementById("q").value.trim();
    if (!window.PAGINA_UNICA) { location.href = link("servicos/") + "?q=" + encodeURIComponent(termo); return; }
    const campo = document.getElementById("busca");
    campo.value = termo;
    location.hash = "servicos";
    campo.dispatchEvent(new Event("input"));
  });

  const ICONES = {
    sistemas: "M3 5h18v11H3zM8 20h8M12 16v4",
    desempenho: "M4 17a8 8 0 1 1 16 0M12 17l4-5",
    redes: "M2 9a15 15 0 0 1 20 0M6 13a9 9 0 0 1 12 0M12 18h.01",
    suporte: "M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H4zM17 13h3v6h-3z",
    empresas: "M4 21V4h10v17M14 9h6v12M2 21h20M8 8h2M8 12h2M8 16h2",
  };
  const icone = (id) => `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONES[id]}"/></svg>`;
  const da = (id) => SERVICOS.filter((x) => x.cat === id);
  const menor = (id) => reais(Math.min(...da(id).filter((x) => x.preco).map((x) => x.preco)));

  const categorias = document.getElementById("categorias");
  if (categorias) categorias.innerHTML = CATEGORIAS.map((c) => `<a href="${link("servicos/")}${window.PAGINA_UNICA ? "-" : "#"}${c.id}">${icone(c.id)}<span><strong>${c.nome}</strong>${c.resumo}<small>${da(c.id).length} serviços, a partir de ${menor(c.id)}</small></span></a>`).join("");

  const lista = document.getElementById("lista");
  if (!lista) { atualizar(); return; }
  const limpar = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/wi-fi/g, "wifi");
  const busca = document.getElementById("busca");
  const filtros = document.getElementById("filtros");
  const total = document.getElementById("total");
  const daUrl = () => { const h = location.hash.slice(1).replace("servicos-", ""); return CATEGORIAS.some((c) => c.id === h) ? h : "todos"; };
  let atual = daUrl();
  busca.value = new URLSearchParams(location.search).get("q") || "";

  filtros.innerHTML = [{ id: "todos", nome: "Todos" }, ...CATEGORIAS].map((c) => `<button type="button" data-id="${c.id}">${c.nome} <small>${c.id === "todos" ? SERVICOS.length : da(c.id).length}</small></button>`).join("");

  function mostrar() {
    const termos = limpar(busca.value).split(/\s+/).filter(Boolean).map((w) => w.length > 3 ? w.replace(/s$/, "") : w);
    const achados = SERVICOS.filter((x) => {
      const texto = limpar([x.nome, x.palavras, CATEGORIAS.find((c) => c.id === x.cat).nome].join(" "));
      return (atual === "todos" || x.cat === atual) && termos.every((t) => texto.includes(t));
    });
    lista.className = "";
    lista.innerHTML = achados.length ? CATEGORIAS.map((c, i) => {
      const g = achados.filter((x) => x.cat === c.id);
      if (!g.length) return "";
      const aberto = termos.length || atual !== "todos" || i === 0;
      return `<details class="grupo"${aberto ? " open" : ""}><summary>${icone(c.id)}<span>${c.nome}</span><small>${g.length}</small></summary><div class="grade">${g.map(cartao).join("")}</div></details>`;
    }).join("") : `<p class="vazio">Nenhum serviço encontrado. Tente outra palavra ou escolha “Todos”.</p>`;
    total.textContent = `${achados.length} ${achados.length === 1 ? "serviço" : "serviços"}`;
    filtros.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === atual));
    atualizar();
  }
  filtros.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { atual = b.dataset.id; mostrar(); } });
  busca.addEventListener("input", mostrar);
  addEventListener("hashchange", () => { atual = daUrl(); mostrar(); });
  mostrar();
})();
