/* ==========================================================================
   365 DIAS CONTIGO — Ficheiro de Personalização
   --------------------------------------------------------------------------
   Podes editar TODOS os textos, nomes, razões, estrelas, perguntas do jogo,
   sonhos e mensagens secretas diretamente aqui, sem precisares de mexer no
   HTML, CSS ou no resto do código.

   Dica: guarda o ficheiro em UTF-8 depois de editares para manter os acentos.
   ========================================================================== */

window.CONFIG = {
  /* ------------------------------------------------------------------------
     1. IDENTIDADE E NOMES
     ------------------------------------------------------------------------ */
  identidade: {
    tituloSite: "365 dias contigo",
    nomeDela: "meu bem", // Podes trocar pelo nome dela ou por uma alcunha carinhosa
    meuNome: "Quem te guarda com carinho", // A tua assinatura na carta e no final
    anoNovo: 2027, // Ano para a contagem decrescente na secção final
    frasePrincipal:
      "Um novo ano começa, mas há coisas que espero que nunca mudem.",
    fraseSecundaria:
      "Preparei um pequeno lugar onde escondi algumas coisas que gostava que descobrisses.",
  },

  /* ------------------------------------------------------------------------
     2. PÁGINA DE ENTRADA
     ------------------------------------------------------------------------ */
  entrada: {
    etiqueta: "uma surpresa de Ano Novo",
    mensagemCentral: "Tenho uma pequena surpresa para ti...",
    subMensagem: "Preparei isto com muito carinho. Espero que gostes.",
    avisoSom: "Esta experiência fica ainda mais especial com som.",
    botaoPrincipal: "Descobrir a surpresa ♡",
    botaoSemSom: "continuar em silêncio",
  },

  /* ------------------------------------------------------------------------
     3. MÚSICA OPCIONAL
     ------------------------------------------------------------------------
     Por defeito, o website cria uma melodia suave ao piano/caixa de música
     diretamente no navegador (não precisa de ficheiros externos).
     Se quiseres usar uma música tua em MP3, coloca o ficheiro na mesma pasta
     (ex.: "nossa-musica.mp3") e preenche o campo `urlAudio`.
     ------------------------------------------------------------------------ */
  musica: {
    urlAudio: "", // Exemplo: "nossa-musica.mp3" (deixa vazio para usar a melodia suave integrada)
    volume: 0.32, // Entre 0.05 e 0.6
  },

  /* ------------------------------------------------------------------------
     4. A CARTA ESPECIAL (Envelope + Texto com efeito de escrita)
     ------------------------------------------------------------------------ */
  carta: {
    etiqueta: "capítulo I",
    titulo: "Uma carta antes da meia-noite",
    dicaEnvelope: "Toca no selo para abrir o envelope",
    destinatario: "Para ti,",
    data: "31 de dezembro",
    despedida: "Com todo o carinho,",
    paragrafos: [
      "Antes de começar este novo ano, queria reservar um bocadinho de tempo para te dizer algumas coisas.",
      "Às vezes, há pessoas que aparecem na nossa vida e, sem darmos por isso, começam a tornar os nossos dias diferentes.",
      "E tu és uma dessas pessoas.",
      "Mesmo com a distância entre nós, há conversas, momentos e pequenos detalhes que conseguem fazer a diferença.",
      "Não sei exatamente o que este novo ano nos reserva, mas sei que gostava de continuar a construir momentos contigo.",
      "Espero que este ano te traga muitas razões para sorrir, sonhos realizados e momentos verdadeiramente felizes.",
      "E espero também poder fazer parte de alguns deles.",
      "Feliz Ano Novo. ❤️",
    ],
    textoContinuar: "Guardar esta carta e continuar",
  },

  /* ------------------------------------------------------------------------
     5. 12 RAZÕES PELAS QUAIS ÉS ESPECIAL
     ------------------------------------------------------------------------
     `simbolo` aceita um destes nomes de ícone delicado:
     spark, chat, feather, horizon, compass, sun, star, wave, pearl, bloom,
     moon, heart
     `nota` é uma linha curta e íntima que aparece por baixo da razão.
     ------------------------------------------------------------------------ */
  razoes: {
    etiqueta: "capítulo II",
    titulo: "12 razões pelas quais és especial",
    subtitulo:
      "Uma por cada mês do ano que aí vem. Toca em cada cartão para virar — e fecha quando quiseres.",
    mensagemCompleta:
      "Doze razões abertas — e mesmo assim, ainda ficaram tantas por escrever.",
    itens: [
      {
        simbolo: "sun",
        frase: "Porque consegues fazer-me sorrir.",
        nota: "Mesmo quando o dia começou torto e eu achava que nada ia mudar.",
        tom: "blush",
      },
      {
        simbolo: "chat",
        frase: "Porque adoro falar contigo.",
        nota: "Basta uma mensagem tua e dou por mim a sorrir para o ecrã feito parvo.",
        tom: "ivory",
      },
      {
        simbolo: "feather",
        frase: "Porque tens uma maneira única de ser.",
        nota: "Essa mistura de doçura, leveza e personalidade que não existe em mais lado nenhum.",
        tom: "lilac",
      },
      {
        simbolo: "pearl",
        frase: "Porque até os pequenos momentos contigo valem ouro.",
        nota: "Um áudio curto, uma parvoíce solta ou um «bom dia» teu já me ganham a semana.",
        tom: "champagne",
      },
      {
        simbolo: "compass",
        frase: "Porque adoro a tua maneira de pensar.",
        nota: "Tens um olhar bonito sobre o mundo e uma calma que sabe mesmo bem ouvir.",
        tom: "ivory",
      },
      {
        simbolo: "spark",
        frase: "Porque transformas um dia normal num dia bom.",
        nota: "É tipo um superpoder discreto: apareces e tudo fica logo mais leve.",
        tom: "blush",
      },
      {
        simbolo: "star",
        frase: "Porque adoro descobrir coisas novas sobre ti.",
        nota: "Cada detalhe fofo ou mania gira que fico a saber vai direto para os meus favoritos.",
        tom: "lilac",
      },
      {
        simbolo: "wave",
        frase: "Porque as nossas conversas são o meu refúgio.",
        nota: "Daquelas que saltam do riso até ao sincero sem sequer darmos pelo tempo passar.",
        tom: "champagne",
      },
      {
        simbolo: "bloom",
        frase: "Porque és genuinamente uma pessoa linda.",
        nota: "No cuidado que tens, na forma como tratas os outros e na luz que trazes sem tentar.",
        tom: "blush",
      },
      {
        simbolo: "horizon",
        frase: "Porque não há nada melhor do que ver-te feliz.",
        nota: "Quando estás bem e a rir, parece que o mundo inteiro acerta o ritmo.",
        tom: "ivory",
      },
      {
        simbolo: "moon",
        frase: "Porque mesmo à distância estás sempre presente.",
        nota: "Os quilómetros até podem existir no mapa, mas nunca no carinho que sinto por ti.",
        tom: "lilac",
      },
      {
        simbolo: "heart",
        frase: "Simplesmente porque és tu.",
        nota: "E, sinceramente, meu bem, essa é de longe a melhor razão de todas. ♡",
        tom: "rose",
      },
    ],
    textoContinuar: "Olhar para o céu comigo",
  },

  /* ------------------------------------------------------------------------
     6. O NOSSO UNIVERSO (Céu estrelado interativo)
     ------------------------------------------------------------------------
     Coordenadas `x` e `y` em percentagem (0 a 100) dentro do mapa celeste.
     `brilho`: "soft" | "bright" | "radiant" | "secret"
     `conexoes`: índices de outras estrelas ligadas por uma linha subtil.
     ------------------------------------------------------------------------ */
  universo: {
    etiqueta: "capítulo III",
    titulo: "O nosso universo",
    subtitulo:
      "Neste céu, cada estrela guarda uma pequena confissão. Toca nelas para iluminar a constelação.",
    dicaFinal:
      "Há uma estrela dourada mais tímida que guarda uma surpresa final…",
    estrelas: [
      {
        id: "estrela-1",
        x: 16,
        y: 34,
        brilho: "bright",
        tamanho: 1.15,
        tipo: "Uma qualidade que admiro",
        titulo: "A tua doçura discreta",
        mensagem:
          "Admiro a forma natural como te importas e como trazes calma aos outros sem fazeres alarido nenhum. É raro encontrar alguém assim.",
        conexoes: [1, 2],
      },
      {
        id: "estrela-2",
        x: 29,
        y: 22,
        brilho: "soft",
        tamanho: 0.95,
        tipo: "Nas nossas conversas",
        titulo: "Quando o relógio desaparece",
        mensagem:
          "Gosto especialmente daqueles momentos em que começamos a falar de uma coisa banal e, sem darmos por isso, já partilhámos metade do dia e dos pensamentos.",
        conexoes: [3],
      },
      {
        id: "estrela-3",
        x: 24,
        y: 62,
        brilho: "bright",
        tamanho: 1.05,
        tipo: "Algo que me lembra de ti",
        titulo: "O céu ao fim da tarde",
        mensagem:
          "Sempre que o céu fica com aqueles tons de rosa pastel e dourado antes de anoitecer, o meu primeiro pensamento vai inevitavelmente para ti.",
        conexoes: [4],
      },
      {
        id: "estrela-4",
        x: 45,
        y: 38,
        brilho: "radiant",
        tamanho: 1.35,
        tipo: "Uma experiência que quero viver",
        titulo: "Rir contigo sem um ecrã pelo meio",
        mensagem:
          "Imagino um fim de tarde tranquilo, sem pressas, sem notificações e sem distância — só o tempo a correr devagarinho enquanto rimos de qualquer coisa.",
        conexoes: [4, 5],
      },
      {
        id: "estrela-5",
        x: 56,
        y: 66,
        brilho: "soft",
        tamanho: 1.0,
        tipo: "Mensagem inesperada",
        titulo: "Só para não te esqueceres",
        mensagem:
          "Se hoje duvidaste de ti por um segundo sequer, aponta para esta estrela: há alguém deste lado a torcer genuinamente por tudo o que fazes.",
        conexoes: [6],
      },
      {
        id: "estrela-6",
        x: 69,
        y: 26,
        brilho: "bright",
        tamanho: 1.15,
        tipo: "Uma pequena declaração",
        titulo: "Gosto mesmo muito de ti",
        mensagem:
          "Sem exageros nem frases decoradas: ter-te na minha vida faz os dias parecerem mais leves, mais bonitos e mais cheios de sentido.",
        conexoes: [6, 7],
      },
      {
        id: "estrela-7",
        x: 82,
        y: 50,
        brilho: "soft",
        tamanho: 1.05,
        tipo: "Um desejo para o novo ano",
        titulo: "Que a vida te trate com ternura",
        mensagem:
          "Desejo-te noites tranquilas, planos que ganhem asas, pessoas que te cuidem bem e centenas de pequenos motivos para sorrires todos os dias.",
        conexoes: [7],
      },
      {
        id: "estrela-8",
        x: 78,
        y: 76,
        brilho: "secret",
        tamanho: 1.45,
        tipo: "Surpresa final",
        titulo: "O meu pedido de meia-noite",
        mensagem:
          "Quando o relógio bater as doze badaladas e olhares para o céu, lembra-te de que o meu pedido para este novo ano é simples: continuar a partilhar céu, risos e histórias contigo. ✨",
        conexoes: [],
        secreta: true,
      },
    ],
    textoContinuar: "Um pequeno desafio para ti",
  },

  /* ------------------------------------------------------------------------
     7. PEQUENO JOGO: "Quanto me conheces?"
     ------------------------------------------------------------------------
     Não existe pontuação severa — cada opção traz uma reação carinhosa e
     divertida! Marca `melhor: true` na opção mais próxima da realidade.
     ------------------------------------------------------------------------ */
  jogo: {
    etiqueta: "capítulo IV",
    titulo: "Quanto me conheces?",
    subtitulo:
      "Sem testes a sério, sem notas nem pressões — só um bocadinho de riso e cumplicidade.",
    mensagemFinal:
      "Independentemente das respostas, há uma coisa que já sei: gosto muito de te conhecer cada vez mais.",
    subMensagemFinal:
      "E se alguma resposta te apanhou desprevenida… ótimo: mais um motivo para ficarmos à conversa mais tempo.",
    perguntas: [
      {
        pergunta: "Quando estou cansado ao fim do dia, o que me melhora o humor mais depressa?",
        opcoes: [
          {
            texto: "Uma mensagem ou conversa contigo",
            melhor: true,
            etiqueta: "Acertaste em cheio ♡",
            reacao: "Nem vale a pena disfarçar — funciona sempre melhor do que café.",
          },
          {
            texto: "Uma sesta de três horas seguidas",
            etiqueta: "Quase! Tentador…",
            reacao: "Dormir é bom, claro, mas um «olá» teu ganha sem esforço nenhum.",
          },
          {
            texto: "Fingir que a lista de tarefas não existe",
            etiqueta: "Riso garantido",
            reacao: "Essa técnica também tem fãs, confesso… mas a conversa contigo vence.",
          },
        ],
      },
      {
        pergunta: "O que é mais provável que eu faça antes de me deitar?",
        opcoes: [
          {
            texto: "Rever uma conversa ou pensar num momento nosso",
            melhor: true,
            etiqueta: "Culpado!",
            reacao: "Um sorriso discreto para o telemóvel antes de apagar a luz. Já me apanhaste.",
          },
          {
            texto: "Resolver sudokus até às três da manhã",
            etiqueta: "Boa tentativa!",
            reacao: "Não sou assim tão corajoso — a minha cabeça desliga logo com números.",
          },
          {
            texto: "Fazer uma promessa épica de acordar cedo amanhã",
            etiqueta: "Um clássico!",
            reacao: "Por acaso às vezes acontece… mas pensar em ti ganha de longe.",
          },
        ],
      },
      {
        pergunta: "Qual é o meu momento favorito de uma chamada ou conversa nossa?",
        opcoes: [
          {
            texto: "Aquele riso espontâneo que dura segundos demais",
            melhor: true,
            etiqueta: "Sem dúvida!",
            reacao: "Não há melodia mais bonita do que quando nos perdemos a rir de uma parvoíce.",
          },
          {
            texto: "O silêncio confortável sem termos pressa de desligar",
            melhor: true,
            etiqueta: "Também conta!",
            reacao: "Quando não é preciso preencher o silêncio, sabes que é mesmo especial.",
          },
          {
            texto: "O momento em que dizemos «só mais 5 minutos»",
            etiqueta: "A mentira mais doce!",
            reacao: "Todos sabemos que «5 minutos» na verdade significam pelo menos mais meia hora.",
          },
          {
            texto: "Discutir seriamente o que vamos comer um dia",
            etiqueta: "Assunto urgente!",
            reacao: "Adorável e estrategicamente importante. Prometo que vamos testar tudo.",
          },
        ],
      },
      {
        pergunta: "Se pudéssemos teletransportar-nos agora para qualquer cenário, qual escolheria eu?",
        opcoes: [
          {
            texto: "Uma praia tranquila ao pôr do sol",
            melhor: true,
            etiqueta: "Leste-me o pensamento",
            reacao: "Barulho de ondas, luz dourada e tempo parado só para nós. Perfeito.",
          },
          {
            texto: "Um café acolhedor num dia de chuva",
            melhor: true,
            etiqueta: "Adoro essa ideia!",
            reacao: "Duas chávenas quentinhas, janela embaciada e conversa infinita. Aceito!",
          },
          {
            texto: "Uma cidade nova para nos perdermos sem mapa",
            etiqueta: "Espírito aventureiro!",
            reacao: "Se nos perdermos, desde que seja contigo, parece-me o melhor destino.",
          },
        ],
      },
      {
        pergunta: "Que tipo de detalhe pequeno teu é que eu nunca deixo passar?",
        opcoes: [
          {
            texto: "Quando mudas ligeiramente o tom da voz ou a forma de escrever",
            melhor: true,
            etiqueta: "Atenção máxima",
            reacao: "Sim — reparo sempre quando estás mesmo feliz ou a precisar de um mimo extra.",
          },
          {
            texto: "Uma música que partilhaste sem pensar duas vezes",
            etiqueta: "Quase sempre!",
            reacao: "Se me mandas uma música, podes ter a certeza que vai parar à minha playlist mental.",
          },
          {
            texto: "O teu entusiasmo quando falas de algo que gostas",
            melhor: true,
            etiqueta: "O meu favorito",
            reacao: "Podia ficar horas a ouvir-te falar de qualquer assunto só para sentir essa energia.",
          },
        ],
      },
      {
        pergunta: "Em uma noite de filme juntos, quem escolheria o filme?",
        opcoes: [
          {
            texto: "Passaríamos 40 minutos a escolher e riríamos do trailer",
            melhor: true,
            etiqueta: "100% realista!",
            reacao: "Vamos ser honestos: escolher o filme já é metade do entretenimento.",
          },
          {
            texto: "Tu escolhes — confio totalmente no teu gosto",
            etiqueta: "Ponto para ti",
            reacao: "Mas depois não te assustes se eu comentar metade das cenas pelo meio.",
          },
          {
            texto: "Um filme confortável onde ambos acabamos a conversar",
            etiqueta: "Plano perfeito!",
            reacao: "E no fim nenhum de nós sabe bem como acabou o filme — mas valeu a pena.",
          },
        ],
      },
      {
        pergunta: "Qual é a coisa que mais quero garantir no novo ano que começa?",
        opcoes: [
          {
            texto: "Mais memórias, risos e momentos ao teu lado",
            melhor: true,
            etiqueta: "Em cheio",
            reacao: "Sem precisar de grandes promessas — só vontade sincera de construir contigo.",
          },
          {
            texto: "Descobrir o segredo para acordar feliz às segundas",
            etiqueta: "Lenda urbana!",
            reacao: "Isso talvez nem a ciência consiga, mas uma mensagem tua ajuda muito.",
          },
          {
            texto: "Fazer uma coleção de boas histórias para contar",
            etiqueta: "Gosto dessa meta",
            reacao: "Comecemos já hoje com este cantinho escondido no meio da noite.",
          },
        ],
      },
      {
        pergunta: "Última pergunta: sabes que isto foi feito mesmo só para te ver sorrir?",
        opcoes: [
          {
            texto: "Sim, e já estou a sorrir ♡",
            melhor: true,
            etiqueta: "Missão cumprida!",
            reacao: "Então cada estrela e cada linha deste site já valeu mil vezes a pena.",
          },
          {
            texto: "Talvez tenha escapado um pequeno sorriso…",
            melhor: true,
            etiqueta: "Eu sabia!",
            reacao: "Um pequeno sorriso já ilumina o meu Ano Novo inteiro.",
          },
          {
            texto: "Estou a guardar o sorriso maior para a próxima parte",
            etiqueta: "Muito justo!",
            reacao: "Prepara o coração então — ainda faltam os nossos sonhos e a caixa secreta.",
          },
        ],
      },
    ],
    textoContinuar: "Ver os nossos sonhos",
  },

  /* ------------------------------------------------------------------------
     8. A NOSSA LISTA DE SONHOS — "Coisas que ainda quero viver contigo"
     ------------------------------------------------------------------------
     `icone`: sunset, walk, film, laugh, call, compass, camera, hug
     ------------------------------------------------------------------------ */
  sonhos: {
    etiqueta: "capítulo V",
    titulo: "Coisas que ainda quero viver contigo",
    subtitulo:
      "Não são promessas nem obrigações — são só pequenos sonhos que me fazem sorrir quando imagino o futuro. Toca nos que também gostavas de viver.",
    itens: [
      {
        icone: "sunset",
        titulo: "Ver um pôr do sol juntos",
        mensagem:
          "Ficar em silêncio a ver o céu mudar de cor, sem pressas nem telemóveis — só a guardar aquele instante na memória.",
      },
      {
        icone: "walk",
        titulo: "Dar um passeio sem destino",
        mensagem:
          "Sem Google Maps, sem horários rígidos: só escolher uma rua bonita, caminhar devagar e ver onde vamos parar.",
      },
      {
        icone: "film",
        titulo: "Ver um filme juntos",
        mensagem:
          "Com uma manta confortável, pipocas a acabar antes do meio e comentários discretos nas cenas mais engraçadas.",
      },
      {
        icone: "laugh",
        titulo: "Rir até nos doer a barriga",
        mensagem:
          "Daqueles ataques de riso sem motivo lógico, em que olhamos um para o outro e já não conseguimos parar.",
      },
      {
        icone: "call",
        titulo: "Fazer uma chamada que dure horas",
        mensagem:
          "Das que começam com «só um minuto» e acabam quando o céu já está a pensar em clarear.",
      },
      {
        icone: "compass",
        titulo: "Conhecer lugares novos",
        mensagem:
          "Um café escondido, um miradouro qualquer ou uma viagem maior — o sítio importa menos do que ir contigo.",
      },
      {
        icone: "camera",
        titulo: "Criar memórias inesquecíveis",
        mensagem:
          "Histórias que daqui a muito tempo ainda nos façam sorrir só de lembrar «lembras-te daquele dia?».",
      },
      {
        icone: "hug",
        titulo: "Ter finalmente um momento sem a distância pelo meio",
        mensagem:
          "Trocar os ecrãs e os quilómetros por presença real — daqueles abraços demorados que não precisam de palavras.",
      },
    ],
    textoContinuar: "Abrir a caixa secreta",
  },

  /* ------------------------------------------------------------------------
     9. CAIXA DE MENSAGENS SECRETAS
     ------------------------------------------------------------------------ */
  caixaSecreta: {
    etiqueta: "capítulo VI",
    titulo: "Caixa de mensagens secretas",
    subtitulo:
      "Guardei pequenos envelopes aqui dentro. Abre um agora — ou guarda-os para voltares sempre que o teu coração pedir.",
    envelopes: [
      {
        etiqueta: "Abre quando tiveres saudades minhas.",
        subtitulo: "Para os dias em que a distância pesa mais",
        cor: "rose",
        mensagem: [
          "Fecha os olhos um segundo e respira fundo. A distância pode até deixar o ecrã mais frio, mas não apaga nem um bocadinho do carinho que sinto por ti.",
          "Se estás a ler isto com saudades, sabe que é muito provável que deste lado eu também esteja a pensar em ti e a sorrir com alguma lembrança nossa.",
          "Manda-me uma mensagem qualquer — nem precisa de assunto. Estou sempre por perto.",
        ],
      },
      {
        etiqueta: "Abre quando precisares de sorrir.",
        subtitulo: "Uma dose pequena de leveza",
        cor: "champagne",
        mensagem: [
          "Lembrete oficial e totalmente científico: tu ficas infinitamente mais bonita quando te esqueces de ser séria e ris com vontade.",
          "Pensa agora na coisa mais aleatória que já te fez rir nos últimos meses — pronto, já te roubei pelo menos meio sorriso, não foi?",
          "E se ainda faltar um bocadinho, imagina-me a fazer uma careta ridícula só para te animar.",
        ],
      },
      {
        etiqueta: "Abre quando tiveres um dia difícil.",
        subtitulo: "Um abraço em forma de papel",
        cor: "lilac",
        mensagem: [
          "Respira devagar e larga o peso dos ombros. Não precisas de ser forte, brilhante ou impecável todos os dias — hoje basta atravessares o dia com calma.",
          "Nenhuma nuvem fica parada para sempre. Dá-te o direito de descansar, de ficar mais quieta e de seres gentil contigo própria.",
          "E nunca te esqueças: não tens de carregar nada sozinha.",
        ],
      },
      {
        etiqueta: "Abre quando quiseres saber o que mais gosto em ti.",
        subtitulo: "Uma verdade simples e sincera",
        cor: "ivory",
        mensagem: [
          "Gosto da forma como consegues ser suave e genuína ao mesmo tempo. Gosto do cuidado que pões nas pequenas coisas — mesmo naquelas que ninguém nota.",
          "Gosto da tua voz, do teu ritmo, da forma como vês o mundo e de como tornas até as conversas mais simples em algo especial.",
          "Não é só uma característica: é o conjunto todo de quem tu és.",
        ],
      },
      {
        etiqueta: "Abre quando não conseguires dormir.",
        subtitulo: "Para a quietude da madrugada",
        cor: "midnight",
        mensagem: [
          "O mundo já abrandou cá fora — deixa a cabeça abrandar também. Amanhã não precisa de ser resolvido às duas da manhã.",
          "Lembra-te que o mesmo céu estrelado que estás a ver é o mesmo céu que cobre o meu lado daqui. Estamos sempre debaixo das mesmas estrelas.",
          "Vira a almofada para o lado fresco, inspira devagar e descansa bem. Amanhã é um novo dia.",
        ],
      },
      {
        etiqueta: "Abre quando fores entrar no novo ano.",
        subtitulo: "Um brinde silencioso só nosso",
        cor: "blush",
        mensagem: [
          "Três, dois, um… feliz novo ano, meu bem.",
          "Que estes próximos 365 dias te tragam paz onde houve dúvida, luz onde houve cansaço e sorrisos sinceros nos sítios onde menos esperares.",
          "Obrigado por tornares o meu ano mais bonito — e por me deixares celebrar a entrada neste novo contigo.",
        ],
      },
    ],
    textoContinuar: "Um último momento antes da meia-noite",
  },

  /* ------------------------------------------------------------------------
     10. SEGREDO ESCONDIDO (Easter egg na lua do canto / emblema 365)
     ------------------------------------------------------------------------ */
  segredoEscondido: {
    titulo: "Encontraste um segredo escondido ✨",
    mensagem:
      "Sabia que eras curiosa! Só queria deixar aqui mais uma nota pequenina fora de todos os mapas: obrigado por seres exatamente quem és. E… sim, estou mesmo muito contente por te ter na minha vida.",
    rodape: "um segredo só para quem olha com atenção ♡",
  },

  /* ------------------------------------------------------------------------
     11. FINAL EMOCIONAL — 365 dias à frente
     ------------------------------------------------------------------------ */
  final: {
    etiqueta: "epílogo",
    titulo: "365 dias à frente",
    mensagem:
      "Obrigado por teres percorrido este pequeno universo devagarinho comigo. Guarda este lugar sempre que quiseres voltar — as estrelas, as cartas e os envelopes não vão sair daqui.",
    etiquetaDesejo: "Deixa um desejo no nosso céu",
    placeholderDesejo: "Escreve um pequeno desejo para este novo ano…",
    botaoDesejo: "Lançar às estrelas",
    desejoGuardado:
      "O teu desejo foi guardado no céu deste novo ano. Espero que ele encontre o caminho certo. ✨",
    assinatura: "Para um novo ano bonito, juntos ou mais perto.",
  },
};
