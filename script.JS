const rotasViagem = {
    inicio: {
        titulo: "🇪🇸 Partida: Madrid, Espanha (Sede 1982 / Futura 2030)",
        texto: "Você é o diretor de logística de uma delegação jovem que vai cruzar a Europa até a Rússia para estudar a infraestrutura esportiva sustentável. Como vocês iniciarão o deslocamento rumo à França?",
        classeCor: "fase-espanha",
        urlImagem: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=600&auto=format&fit=crop", // Foto de Madrid
        alternativas: [
            { texto: "Viajar de trem de alta velocidade (AVE), reduzindo drasticamente a pegada de carbono.", destino: "franca_eco", reputacao: 15, eco: 20, log: "Deixou Madrid de trem rumo à França." },
            { texto: "Alugar jatos particulares fretados para chegar mais rápido.", destino: "franca_rapido", reputacao: 25, eco: -30, log: "Voou de jato de Madrid para a França." }
        ]
    },
    franca_eco: {
        titulo: "🇫🇷 Conexão: Paris, França (Sede 1998)",
        texto: "A viagem de trem foi relaxante e ecológica! Ao chegar em Paris, você precisa definir como a equipe vai se alimentar e se hospedar enquanto estuda o Stade de France de forma consciente.",
        classeCor: "fase-franca",
        urlImagem: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop", // Foto de Paris
        alternativas: [
            { texto: "Hospedar-se em uma vila ecológica e consumir apenas alimentos da agricultura familiar local.", destino: "alemanha_sucesso", reputacao: 20, eco: 25, log: "Apoiou a agricultura local em Paris." },
            { texto: "Ficar em um resort tradicional e comer em redes de fast-food globais.", destino: "alemanha_alerta", reputacao: 10, eco: -15, log: "Consumiu fast-food corporativo em Paris." }
        ]
    },
    franca_rapido: {
        titulo: "🇫🇷 Conexão: Paris sob Crise Climática",
        texto: "Os jatos economizaram tempo, mas geraram protestos de ativistas ambientais na porta do aeroporto Charles de Gaulle. Sua imagem ecológica está arranhada antes de partir para a Alemanha.",
        classeCor: "fase-franca",
        urlImagem: "https://images.unsplash.com/photo-1481267574835-3456fe48943c?w=600&auto=format&fit=crop", // Foto de Aeroporto/Protesto
        alternativas: [
            { texto: "Compensar as emissões comprando créditos de carbono florestais.", destino: "alemanha_alerta", reputacao: 15, eco: 15, log: "Compensou carbono na França." },
            { texto: "Ignorar os protestos e seguir de carro para Berlim.", destino: "fim_crise", reputacao: -30, eco: -20, log: "Ignorou as métricas ecológicas na França." }
        ]
    },
    alemanha_sucesso: {
        titulo: "🇩🇪 Berlim, Alemanha (Sede 1974 / 2006)",
        texto: "Fazendo grandes progressos! O comitê europeu premiou sua delegação pelas práticas verdes. Agora, cruzando as fronteiras finais em direção à Polônia e Rússia, qual transporte pesado usar para as malas e equipamentos?",
        classeCor: "fase-alemanha",
        urlImagem: "https://images.unsplash.com/photo-1599946347371-68eb71b16afc?w=600&auto=format&fit=crop", // Foto de Berlim
        alternativas: [
            { texto: "Contratar frotas de caminhões elétricos compartilhados.", destino: "fim_russia_perfeito", reputacao: 20, eco: 20, log: "Usou carga elétrica na Alemanha." },
            { texto: "Despachar tudo por cargueiros a diesel comuns.", destino: "fim_russia_regular", reputacao: -5, eco: -15, log: "Usou logística fóssil na Alemanha." }
        ]
    },
    alemanha_alerta: {
        titulo: "🇩🇪 Berlim sob Alerta Organizacional",
        texto: "Sua delegação acumulou resíduos e desperdícios nas etapas anteriores. O comitê alemão de sustentabilidade exige explicações antes de liberar a rota para o leste europeu.",
        classeCor: "fase-alemanha",
        urlImagem: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=600&auto=format&fit=crop", // Foto Industrial/Fiscalização
        alternativas: [
            { texto: "Apresentar um plano de reciclagem rigoroso para o restante do trajeto.", destino: "fim_russia_regular", reputacao: 15, eco: 15, log: "Ajustou a reciclagem em Berlim." },
            { texto: "Tentar burlar as fiscalizações de fronteira.", destino: "fim_crise", reputacao: -40, eco: 0, log: "Burlou regras ambientais." }
        ]
    },
    fim_russia_perfeito: {
        titulo: "🇷🇺 Destino Final: Moscou, Rússia (Sede 2018) | Vitória!",
        texto: "Incrível! Sua jornada da Espanha até a Rússia foi um modelo mundial de ecologia e logística. Vocês chegaram ao Estádio Luzhniki aclamados como os novos líderes do esporte sustentável global! 🏆⚽",
        classeCor: "fase-russia",
        urlImagem: "https://images.unsplash.com/photo-1513326738677-b964603b136d?w=600&auto=format&fit=crop", // Foto da Rússia (Moscou)
        alternativas: [{ texto: "Viajar Novamente", destino: "inicio", reputacao: 0, eco: 0, log: "RESET" }]
    },
    fim_russia_regular: {
        titulo: "🇷🇺 Destino Final: Moscou, Rússia | Concluído",
        texto: "Vocês completaram a viagem transcontinental e entregaram os relatórios na Rússia. No entanto, o saldo ecológico ficou apertado devido a decisões antigas. Valeu a experiência!",
        classeCor: "fase-russia",
        urlImagem: "https://images.unsplash.com/photo-1547448415-e9f5b28e570d?w=600&auto=format&fit=crop", // Foto da Praça Vermelha
        alternativas: [{ texto: "Refazer Rota", destino: "inicio", reputacao: 0, eco: 0, log: "RESET" }]
    },
    fim_crise: {
        titulo: "❌ Fim de Linha na Fronteira",
        texto: "Suas decisões causaram danos à reputação e desrespeito às metas ambientais da União Europeia. A viagem foi cancelada pelas autoridades de transporte e a delegação retornou. Estude a rota e tente de novo!",
        classeCor: "fase-espanha",
        urlImagem: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=600&auto=format&fit=crop", // Foto de cancelado/barreira
        alternativas: [{ texto: "Recomeçar Viagem", destino: "inicio", reputacao: 0, eco: 0, log: "RESET" }]
    }
};

// Seleção do DOM
const elTitulo = document.getElementById("titulo-fase");
const elNarrativa = document.getElementById("texto-narrativa");
const elContainerBotoes = document.getElementById("container-escolhas");
const elContainerImagem = document.getElementById("container-imagem");
const elReputacao = document.getElementById("pontos-reputacao");
const elEco = document.getElementById("pontos-eco");
const elListaHistorico = document.getElementById("lista-historico");
const elCaixaAventura = document.getElementById("caixa-aventura");

let reputacao = 100;
let ecoPoints = 100;
let historico = [];

// Função que renderiza a lógica Alura
function carregarEtapa(idEtapa) {
    if (idEtapa === "inicio") {
        reputacao = 100;
        ecoPoints = 100;
        historico = [];
        elListaHistorico.innerHTML = '<li class="item-vazio">Nenhum país visitado ainda.</li>';
    }

    const etapa = rotasViagem[idEtapa];

    elTitulo.textContent = etapa.titulo;
    elNarrativa.textContent = etapa.texto;
    
    // Altera a classe visual de cor dinamicamente pelo DOM
    elCaixaAventura.className = ""; 
    elCaixaAventura.classList.add(etapa.classeCor);

    // Injeção dinâmica da Imagem correspondente à fase usando o DOM
    elContainerImagem.innerHTML = `<img src="${etapa.urlImagem}" alt="${etapa.titulo}" class="imagem-fase">`;

    elContainerBotoes.innerHTML = "";

    // forEach para criar os recursos dinamicamente
    etapa.alternativas.forEach(opcao => {
        const botao = document.createElement("button");
        botao.textContent = opcao.texto;
        botao.classList.add("btn-escolha");

        // Atributos data-*
        botao.setAttribute("data-proximo", opcao.destino);
        botao.setAttribute("data-rep", opcao.reputacao);
        botao.setAttribute("data-eco", opcao.eco);
        botao.setAttribute("data-log", opcao.log);

        // addEventListener para criar interatividade
        botao.addEventListener("click", (e) => {
            const alvo = e.target;
            const proximaFase = alvo.getAttribute("data-proximo");
            const modRep = parseInt(alvo.getAttribute("data-rep"));
            const modEco = parseInt(alvo.getAttribute("data-eco"));
            const logTexto = alvo.getAttribute("data-log");

            if (logTexto !== "RESET") {
                reputacao += modRep;
                ecoPoints += modEco;

                elReputacao.textContent = reputacao;
                elEco.textContent = ecoPoints;

                if (historico.length === 0) elListaHistorico.innerHTML = "";
                historico.push(logTexto);

                const itemLi = document.createElement("li");
                itemLi.textContent = `✈️ ${logTexto} (Rep: ${modRep > 0 ? '+'+modRep : modRep} | Eco: ${modEco > 0 ? '+'+modEco : modEco})`;
                elListaHistorico.appendChild(itemLi);
            }

            carregarEtapa(proximaFase);
        });

        elContainerBotoes.appendChild(botao);
    });
}

carregarEtapa("inicio");