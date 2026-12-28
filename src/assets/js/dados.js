/* NEXUS TECH: edite aqui preços, descrições e o número do WhatsApp.
   O site inteiro lê estes dados. */
const EMPRESA = {
  whatsapp: "5564984317319",
  telefone: "(64) 98431-7319",
};

const CATEGORIAS = [
  { id: "sistemas", nome: "Formatação e sistemas", resumo: "Windows, Office, drivers e programas." },
  { id: "desempenho", nome: "Otimização e desempenho", resumo: "Lentidão, vírus e limpeza do sistema." },
  { id: "redes", nome: "Redes e conectividade", resumo: "Roteador, impressoras e rede local." },
  { id: "suporte", nome: "Suporte técnico", resumo: "Atendimento remoto ou presencial." },
  { id: "empresas", nome: "Serviços para empresas", resumo: "Computadores, impressoras e rede da empresa." },
];

/* tipo: "fixo" | "partir" (a partir de) | "orcamento" */
const s = (cat, nome, preco, descricao, palavras, extra = {}) =>
  ({ cat, nome, preco, tipo: preco === null ? "orcamento" : "fixo", descricao, palavras, ...extra });
const partir = { tipo: "partir" };
const inclusos = ["Reinstalação do Windows", "Instalação dos drivers necessários", "Instalação e configuração do Microsoft Office", "Configuração inicial do Windows"];
const backup = "Faça backup dos seus arquivos antes do serviço.";

const SERVICOS = [
  s("sistemas", "Formatação de computador", 120, "Reinstalação do Windows para renovar o sistema, corrigir problemas de software e preparar o computador para uso.", "formatar pc desktop lento windows", { inclusos, aviso: backup, destaque: true }),
  s("sistemas", "Formatação de notebook", 130, "Reinstalação do Windows em notebooks, com drivers, Microsoft Office e configuração inicial.", "formatar laptop lento windows", { inclusos, aviso: backup, destaque: true }),
  s("sistemas", "Instalação do Windows", 80, "Instalação do Windows com configuração básica. Ideal para quem precisa instalar ou reinstalar o sistema sem contratar a formatação completa.", "reinstalar sistema operacional", { aviso: backup }),
  s("sistemas", "Instalação de drivers", 45, "Instalação e atualização dos drivers de áudio, vídeo, rede e dispositivos conectados.", "driver som video placa internet"),
  s("sistemas", "Instalação e configuração do pacote Office", 60, "Instalação e configuração do Microsoft Office (Word, Excel, PowerPoint). A ativação é feita durante o serviço, conforme a licença válida disponível.", "word excel powerpoint"),
  s("sistemas", "Instalação e configuração de programas e softwares", 40, "Instalação e ajustes dos programas que você precisa, com verificação de funcionamento.", "aplicativos software suporte"),

  s("desempenho", "Otimização do Windows", 70, "Ajustes no sistema para melhorar o desempenho, reduzir processos desnecessários e deixar o uso mais fluido.", "lento travando rapidez pc"),
  s("desempenho", "Remoção de programas indesejados", 45, "Desinstalação de programas desnecessários e aplicativos indesejados que ocupam espaço ou atrapalham o sistema.", "desinstalar propaganda"),
  s("desempenho", "Remoção de vírus e malwares", 100, "Análise do computador e remoção de vírus, malwares, adwares e outros softwares maliciosos, quando tecnicamente possível.", "antivirus virus hacker propaganda", { destaque: true }),
  s("desempenho", "Limpeza de arquivos desnecessários", 40, "Remoção de arquivos temporários, caches e outros dados para liberar espaço e organizar o sistema.", "espaço disco hd cheio cache"),

  s("redes", "Configuração de roteador", 80, "Conexão com a internet, nome e senha do Wi-Fi e configurações básicas de segurança.", "wifi wi-fi internet senha sinal", { destaque: true }),
  s("redes", "Configuração de impressora Wi-Fi", 80, "Conexão sem fio da impressora com computadores e notebooks para imprimir pela rede.", "wireless imprimir"),
  s("redes", "Compartilhamento de impressora em rede", 90, "Permite que vários computadores da mesma rede usem a mesma impressora.", "compartilhar imprimir"),
  s("redes", "Configuração de rede local", 120, "Comunicação entre computadores e dispositivos para compartilhar recursos e integrar equipamentos.", "lan cabo compartilhamento", partir),

  s("suporte", "Suporte remoto", 60, "Solução de problemas de software, configurações e dificuldades de uso por ferramentas de acesso remoto.", "online distancia acesso remoto", { atendimento: "Remoto", duracao: "Até 45 minutos", destaque: true }),
  s("suporte", "Suporte presencial", 90, "Análise e solução de problemas em computadores, notebooks, sistemas e programas.", "tecnico visita assistencia manutencao", { atendimento: "Presencial", duracao: "Até 1 hora", destaque: true }),
  s("suporte", "Configuração de e-mail", 35, "Configuração de contas de e-mail em computadores e aplicativos, com envio e recebimento.", "email outlook gmail correio"),
  s("suporte", "Resolução de problemas do Windows", 60, "Correção de erros, travamentos, falhas de atualização e configurações incorretas.", "erro tela azul travando update"),
  s("suporte", "Configuração de periféricos", 40, "Instalação de teclados, mouses, webcams, headsets e outros acessórios.", "teclado mouse camera fone"),

  s("empresas", "Manutenção de computadores empresariais", null, "Suporte e manutenção para manter os computadores da empresa em boas condições de funcionamento.", "empresa escritorio conserto"),
  s("empresas", "Configuração de computadores para funcionários", 70, "Preparação de computadores para novos funcionários, com programas necessários e ajustes de uso.", "empresa colaborador novo", partir),
  s("empresas", "Instalação e configuração de impressoras", 80, "Instalação de impressoras nos computadores da empresa, com drivers e ajustes para o ambiente de trabalho.", "empresa imprimir", partir),
  s("empresas", "Manutenção preventiva periódica", null, "Acompanhamento programado para verificar os computadores, identificar falhas e prevenir problemas.", "empresa revisao preventiva"),
  s("empresas", "Suporte técnico mensal", null, "Atendimento recorrente com assistência contínua e suporte aos funcionários.", "empresa plano contrato mensalidade"),
  s("empresas", "Organização e configuração de rede empresarial", 150, "Organização da infraestrutura de rede, com conexão entre dispositivos, compartilhamento de recursos e conectividade.", "empresa cabeamento internet", partir),
];
