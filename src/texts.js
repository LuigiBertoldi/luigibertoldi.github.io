// Textos do site nos quatro idiomas. Os cenarios sao ficticios.
export const T = {
  pt: {
    cv: "Currículo em PDF",
    demo: "Abrir a demonstração",
    skip: "Pular para o conteúdo",
    role: "Infraestrutura, acessos e segurança de TI",
    lead: "Cuido de redes, integrações, acessos e segurança de TI. Os cenários deste site são fictícios e mostram como eu trabalho.",
    hint: "O mouse é a sua lanterna.",
    hint2: "Arraste o dedo de lado: ele é a lanterna.",
    dn_h: "Caiu\ntudo.",
    dn_p: "E agora, quem resolve?",
    dn_b: "Chamar o Luigi",
    sim: "Cenário fictício. Nenhum dado de empresa.",
    menu: "Menu",
    nav: [
      "Segurança",
      "Redes",
      "Integrações",
      "Nuvem",
      "Suporte",
      "Experiência",
      "Contato"
    ],
    cases: [
      [
        "A pessoa saiu da empresa. O acesso também?",
        "Ana foi desligada às 14h. Ela tem e-mail, grupos, licenças, arquivos e sessões abertas em dois aparelhos.",
        "Um roteiro em ordem: bloquear a conta, encerrar as sessões, tirar grupos e licenças e passar os arquivos ao gestor.",
        "Bloquear vem antes de encerrar as sessões. Na ordem contrária, ela entraria de novo.",
        "A conta é lida outra vez no fim. Só termina quando a conferência não acha acesso aberto."
      ],
      [
        "O Wi-Fi está cheio ou caiu?",
        "Um escritório inventado só descobre a falha quando alguém abre chamado.",
        "Um painel que lê a rede e mostra os pontos de Wi-Fi e os links.",
        "A sobrecarga é medida por rádio, e o painel nunca age na rede sozinho.",
        "A falha aparece na tela do time antes do primeiro chamado."
      ],
      [
        "Um software com IA quer os dados fiscais. Aprovar?",
        "Uma área pede um sistema em nuvem que lê notas fiscais e usa IA. A compra está quase fechada.",
        "Matriz de risco com 42 itens: dados pessoais, uso dos dados pela IA, acesso, registros e contrato.",
        "Sem login único e sem MFA, não existe aprovação com ressalva. São itens críticos.",
        "Reprovado, com a lista do que o fornecedor precisa corrigir para uma nova análise."
      ],
      [
        "O link principal caiu no meio do expediente. E agora?",
        "O escritório depende de dois links de internet, e ninguém sabe se a reserva assume de verdade.",
        "Um teste planejado: avisar as áreas, derrubar o link principal, medir a troca e voltar.",
        "Repetir no sentido contrário. Testar só um lado não prova que a volta funciona.",
        "Nesta simulação a reserva assume em 10 segundos, e o passo a passo fica escrito para o time repetir."
      ],
      ["O cliente diz que não conecta. De quem é o problema?","O sistema de um cliente fictício recebe erro ao chamar a nossa API. Cada lado acha que a falha é do outro.","Uma chamada com o time técnico dele. Testo DNS, rota, porta e certificado, confiro IP e usuário no Zscaler e leio o erro.","Um 401 prova que a rede chegou. Paro de mexer no firewall e trato a credencial.","A credencial é trocada, o teste passa com o usuário do cliente e tudo fica registrado."]
    ],
    cam_h: "Onde uma integração para, e quem resolve",
    cam: [["DNS","O nome não vira IP","Dono do domínio"],["Rota","O IP não é alcançado","Time de rede"],["Porta","Fechada ou sem resposta","Firewall ou servidor"],["Certificado","Vencido ou de outro nome","Dono do servidor"],["Acesso","401 ou 403","Quem emite a credencial"],["API","404 ou 500","Time do sistema"]],
    skills: [
      [
        "Redes e integrações",
        "TCP/IP, DNS, rotas, portas, firewall, VLAN, VPN, Zscaler, APIs REST, códigos HTTP, UniFi, Ruijie Cloud"
      ],
      [
        "Segurança",
        "Zscaler, Acesso Condicional, MFA, SSO, análise de risco de software, LGPD"
      ],
      [
        "Nuvem e acessos",
        "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (máquinas virtuais, básico)"
      ],
      [
        "Automação",
        "Python, Flask, PowerShell, Shell, APIs REST, SQL, Git"
      ],
      [
        "Monitoramento",
        "NOC, Grafana, Zabbix, alertas e relatórios"
      ],
      [
        "Suporte N1 e N2",
        "Windows, Windows Server, Linux, macOS, Zendesk, Jira, Confluence"
      ]
    ],
    pj_h: "Projetos",
    pj: [
      [
        "Bot de monitoramento e alertas",
        "Roda 24 horas em um servidor Windows meu. Lê APIs em tempo real, avisa no Telegram e responde perguntas com IA. O código aberto é uma versão genérica.",
        "Python, APIs REST, Telegram, API do Claude",
        "https://github.com/LuigiBertoldi/bot-de-alertas",
        null,
        [
          "Uma API fora do ar não para as outras.",
          "O token nunca aparece no erro nem no log.",
          "Duas regras no mesmo endereço fazem um pedido só, para respeitar o limite da API."
        ]
      ],
      [
        "Painel de rede",
        "Mostra em uma TV se os pontos de Wi-Fi estão no ar ou cheios. A rede é inventada, e dá para derrubar um ponto e ver o aviso.",
        "Python, Flask, testes automáticos",
        "https://github.com/LuigiBertoldi/painel-de-rede",
        null,
        [
          "Só avisa depois de três leituras com falha, para não dar alarme falso.",
          "Conta os aparelhos por rádio, porque um ponto pode estar cheio só em uma faixa.",
          "As regras ficam separadas da rede e são testadas sem equipamento."
        ]
      ],
      [
        "Desligamento de usuário",
        "Bloqueia a conta, encerra as sessões, tira grupos e licenças e confere o resultado. Antes de mudar, mostra o que vai fazer. Testado com dados simulados.",
        "PowerShell, Entra ID, Microsoft Graph",
        "https://github.com/LuigiBertoldi/desligar-usuario-entra",
        null,
        [
          "Bloqueia antes de encerrar as sessões. Na ordem contrária, a pessoa entraria de novo.",
          "Lê a conta outra vez no fim, porque um comando sem erro não prova que o acesso saiu.",
          "Pode rodar de novo sem repetir o que já foi feito."
        ]
      ],
      [
        "Portal de chamados",
        "Organiza chamados de TI com busca, filtros e o mais urgente no topo. Nasceu em uma indústria e foi refeito com dados inventados.",
        "HTML, CSS, JavaScript, testes automáticos",
        "https://github.com/LuigiBertoldi/site-tickets",
        "https://luigibertoldi.com.br/site-tickets/",
        [
          "O texto do chamado entra como texto puro, então um chamado malicioso não executa código.",
          "O que está aberto e urgente vem primeiro, não a ordem da planilha."
        ]
      ],
      [
        "Este site",
        "Sem anúncio, sem cookie e sem rastreador. O corredor foi modelado no Blender e roda ao vivo no navegador.",
        "CSP, SPF, DMARC, Three.js, Blender",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        [
          "O navegador só roda código deste endereço. Um script de fora é bloqueado.",
          "O domínio tem SPF e DMARC, para barrar e-mail falso em nome do site.",
          "A página não abre dentro de outra, um golpe comum para roubar cliques."
        ]
      ],
      [
        "Diagnóstico de integração",
        "O cliente diz que não conecta. O teste segue uma ordem, para em quem falhou e diz com quem falar.",
        "DNS, rota, porta, TLS, HTTP, Python",
        "https://github.com/LuigiBertoldi/diagnostico-de-conexao",
        null,
        [
          "Testa a rede antes da API. Um 401 já prova que rede e porta funcionam.",
          "401 é credencial, 403 é permissão e 404 é endereço. Cada um tem um dono diferente.",
          "Porta sem resposta costuma ser firewall. Porta recusada costuma ser serviço parado."
        ]
      ]
    ],
    code: "Ver o código",
    ex_h: "Experiência",
    more: "Ver responsabilidades",
    jobs: [
      [
        "Analista de Infraestrutura Jr",
        "Empresa de software, Blumenau",
        "Março de 2026 até hoje",
        "Atuo com infraestrutura, dentro da área de Segurança.",
        [
          [
            "Integração com clientes",
            "Chamadas técnicas com o time do cliente, liberação de IPs, testes de porta, rota e usuário e leitura de erros de API."
          ],
          [
            "Redes",
            "Wi-Fi, VLANs, links de internet e testes de troca entre o principal e a reserva."
          ],
          [
            "Segurança",
            "Acesso seguro pelo Zscaler, avaliação de risco de software e proteção dos computadores."
          ],
          [
            "Identidade e acessos",
            "Contas, grupos, permissões e MFA no Entra ID e no Google Workspace, da entrada ao desligamento."
          ],
          [
            "Computadores",
            "Windows, macOS e Ubuntu pelo Intune, com aplicativos liberados por grupo."
          ],
          [
            "Monitoramento",
            "Painéis, alertas e relatórios de rede com Python, Grafana e Zabbix."
          ],
          [
            "Processos",
            "Mudanças planejadas, manuais, base de conhecimento e gestão da fila de chamados."
          ]
        ]
      ],
      [
        "Analista de Suporte de TI",
        "Sigamaq Industrial, Blumenau",
        "Julho de 2025 a fevereiro de 2026",
        "Indústria. Fui o único responsável por toda a TI da empresa.",
        [
          [
            "Servidores e estações",
            "Administração de máquinas Windows e Linux e acompanhamento das rotinas de backup."
          ],
          [
            "Active Directory",
            "Usuários, grupos, permissões e controle de acesso aos recursos da empresa."
          ],
          [
            "Suporte N1 e N2",
            "Atendimento presencial e remoto, com análise de incidentes até a causa raiz."
          ],
          [
            "Automação e ativos",
            "Scripts para tarefas repetidas, gestão de equipamentos, impressão e inventário."
          ]
        ]
      ],
      [
        "Estagiário de Customer Services",
        "Neogrid, remoto",
        "Novembro de 2024 a julho de 2025",
        "Apoiei as áreas de atendimento, sucesso do cliente e financeiro na gestão de contas. Documentei processos e apontei falhas nos fluxos de trabalho."
      ],
      [
        "Aprendiz de Atendimento ao Cliente",
        "Sicoob MaxiCrédito",
        "Outubro de 2022 a outubro de 2024",
        "Suporte a cooperados em sistemas e terminais de autoatendimento."
      ],
      [
        "Assistente Administrativo, Aprendiz",
        "Teka",
        "Janeiro de 2021 a janeiro de 2022",
        "Apoio ao RH e atendimento interno."
      ]
    ],
    ab_h: "Sobre mim",
    ab_p: "Moro em Blumenau, curso Ciência da Computação na UniSociesc e sou técnico em Desenvolvimento de Sistemas pelo SENAI. Vivi um ano na Itália. Fora do trabalho, esporte e e-sports: MMA, futebol e CS2.",
    langs: [
      [
        "Português",
        "nativo"
      ],
      [
        "Italiano",
        "avançado"
      ],
      [
        "Inglês",
        "intermediário"
      ],
      [
        "Espanhol",
        "básico"
      ]
    ],
    priv: "Privacidade, termos e licenças",
    ct_h: "Contato",
    ct_p: "Quer conversar sobre um projeto daqui ou sobre infraestrutura e segurança? É só me chamar.",
    who: "Analista de infraestrutura em Blumenau",
    mail: "E-mail",
    light: "Apagar a luz e usar a lanterna",
    run: {
      sup: [
        "Derrubar o link principal",
        "A luz laranja nos cabos do teto é o link principal.",
        "Sem internet há {} s. O link azul ainda não assumiu.",
        "A reserva assumiu em {} s. Agora a luz corre nos cabos azuis."
      ],
      acc: [
        "Desligar um usuário",
        "A porta está aberta para uma pessoa inventada.",
        "Cortando os acessos…",
        "A porta fechou e a conferência não achou acesso nenhum."
      ],
      hom: [
        "Avaliar o software",
        "Um rack tem 42 posições. A matriz de risco, 42 itens.",
        "Item {} de 42",
        "Reprovado. As duas posições vermelhas são o login único e o MFA."
      ]
    },
    w: {
      temp: "Temperatura em Blumenau",
      hour: "Passar 2 horas",
      rule: "Regra: avisar com 33 °C ou mais, e lembrar a cada 2 horas.",
      none: "Suba a temperatura para o bot avisar.",
      st: {
        ok: "Normal",
        atencao: "Atenção",
        fora: "Fora do ar"
      },
      up: "Tudo no ar",
      d1: "1 ponto fora do ar",
      dn: "{} pontos fora do ar",
      noresp: "Sem resposta, leitura {} de 3",
      drop: "Derrubar",
      back: "Voltar",
      sim: "Rodar com um usuário inventado",
      again: "Rodar de novo",
      open: "Usar o portal aqui",
      sec: {
        b: "Conferir este site agora",
        r: [
          "Conexão criptografada",
          "Cookies gravados",
          "Arquivos vindos de fora",
          "Regra contra código estranho",
          "Aberto dentro de outra página"
        ],
        ok: "Certo",
        no: "Atenção",
        wait: "A conferir",
        yes: "Sim",
        nao: "Não",
        on: "Ativa"
      },
      dg: {
        h: "O que o cliente relatou?",
        b: "Testar a conexão",
        it: [
          "Erro 401",
          "Erro 403",
          "Erro 404",
          "Erro 500",
          "Sem resposta",
          "Rede não alcança"
        ],
        st: [
          "DNS",
          "Rota",
          "Porta 443",
          "Certificado",
          "API"
        ],
        ok: "certo",
        no: "parou aqui",
        nt: "não testado",
        pr: "Escolha um erro e rode o teste.",
        r: [
          "Rede e porta estão certas. A API recusou a credencial. Conferir chave, validade e se é a do ambiente certo.",
          "A credencial é válida, mas sem permissão. Conferir o perfil da conta e se o IP está na lista liberada.",
          "O servidor respondeu que o endereço não existe. Conferir caminho, versão da API e ambiente.",
          "O pedido chegou e o servidor falhou. Mandar horário e identificador do pedido para o dono da API.",
          "A rota existe, mas a porta não responde. Conferir a liberação do IP de origem no firewall do cliente.",
          "O nome resolve, mas o caminho não chega. Conferir a rota, o túnel e o acesso do usuário."
        ]
      }
    },
    sound: "Som",
    map: "Áreas",
    pn: {
      up: [
        "LUIGI",
        "BERTOLDI"
      ],
      sup: [
        "LINK PRINCIPAL",
        "NO AR"
      ],
      off: "SEM INTERNET",
      sup2: [
        "RESERVA ASSUMIU",
        "{} S"
      ],
      acc: [
        "ANA EXEMPLO",
        "ACESSO LIBERADO"
      ],
      acc2: [
        "ANA EXEMPLO",
        "ACESSO ENCERRADO"
      ],
      end: [
        "VAMOS",
        "CONVERSAR"
      ],
      wall: [
        "NOC",
        "Tudo no ar",
        "1 ponto fora do ar",
        "Ponto"
      ]
    },
    cv_p: "Analista de infraestrutura com prática em redes, integrações com clientes, gestão de acessos, nuvem e segurança. Trabalho do atendimento N2 até a causa raiz e deixo o caminho documentado e, quando dá, automatizado.",
    do_h: "O que eu faço",
    tl_h: "Ferramentas",
    op: "Projeto com código aberto",
    lb: [
      "Problema",
      "O que faço",
      "Decisão",
      "Resultado"
    ],
    ar: {
      seg: {
        h: "Segurança",
        g: "Um software com IA quer os dados fiscais. Aprovar?",
        s: "Avalio o risco antes de liberar, protejo os computadores e controlo quem acessa o quê.",
        do: [
          [
            "Risco de software",
            "Matriz de 42 itens com pesos: LGPD, uso dos dados pela IA, MFA, login único, certificações e registros."
          ],
          [
            "Acesso protegido",
            "MFA, login único, Acesso Condicional e permissão conforme a função."
          ],
          [
            "Navegação e acesso remoto",
            "Regras de acesso pelo Zscaler, por usuário, grupo e aplicação."
          ],
          [
            "Proteção dos computadores",
            "Criptografia, antivírus, firewall e atualizações."
          ],
          [
            "Aparelhos desconhecidos",
            "Cruzar quem está na rede com o inventário, para achar o que ninguém gerencia."
          ],
          [
            "Senhas do time",
            "Cofre de senhas, com acesso só para quem precisa."
          ]
        ],
        tl: "Zscaler, Acesso Condicional, MFA, SSO, análise de risco, LGPD"
      },
      red: {
        h: "Redes",
        g: "O link principal caiu. Quanto tempo até voltar?",
        s: "Mantenho Wi-Fi e links funcionando e quero saber da falha antes do primeiro chamado.",
        do: [
          [
            "Wi-Fi",
            "Pontos de acesso, canais e sobrecarga medida por rádio."
          ],
          [
            "Redes separadas",
            "VLANs para computadores, celulares, visitantes e impressoras, sem uma enxergar a outra."
          ],
          [
            "Links de internet",
            "Testes planejados de troca entre o principal e a reserva, nos dois sentidos."
          ],
          [
            "Monitoramento",
            "Painel em Python e Flask, Grafana e Zabbix, com alerta só quando a situação muda."
          ],
          [
            "Relatórios",
            "Incidentes por semana e por mês, para mostrar onde a rede mais falha."
          ],
          [
            "Fornecedores",
            "Cabeamento, sinal e operadora, com teste antes de aceitar o serviço."
          ]
        ],
        tl: "UniFi, Ruijie Cloud, TCP/IP, VLAN, firewall, Grafana, Zabbix, Python, Flask"
      },
      int: {
        h: "Integrações",
        g: "401, 404 ou porta fechada? Descubra onde parou.",
        s: "Quando o sistema do cliente não conversa com o nosso, eu acho em que ponto parou e com quem resolver.",
        do: [
          [
            "Teste em camadas",
            "DNS, rota, porta, certificado e resposta da API, sempre nessa ordem."
          ],
          [
            "Leitura do erro",
            "401 de credencial, 403 de permissão, 404 de endereço, 500 do servidor."
          ],
          [
            "Liberação de acesso",
            "IPs de origem e destino, portas, aplicações e usuários no Zscaler e no firewall."
          ],
          [
            "Teste com usuário",
            "Confirmar com a conta certa, na rede certa, e não só no computador de quem configurou."
          ],
          [
            "Chamada com o cliente",
            "Reunião com o time técnico do outro lado, com evidência na tela em vez de opinião."
          ],
          [
            "Registro",
            "O que foi pedido, liberado, testado e aprovado, para dar para refazer e desfazer."
          ]
        ],
        tl: "TCP/IP, DNS, rotas, portas, TLS, firewall, Zscaler, APIs REST, códigos HTTP, PowerShell, curl"
      },
      nuv: {
        h: "Nuvem e acessos",
        g: "A pessoa saiu da empresa. O acesso também?",
        s: "Cuido de contas, grupos e computadores pela nuvem, da entrada ao desligamento.",
        do: [
          [
            "Contas e grupos",
            "Entra ID e Google Workspace, com a conta criada uma vez e replicada."
          ],
          [
            "Entrada e saída",
            "Roteiro com conferência item a item, da criação ao desligamento."
          ],
          [
            "Computadores",
            "Windows, macOS e Ubuntu no Intune, com aplicativos liberados por grupo."
          ],
          [
            "Portal de aplicativos",
            "A pessoa instala só o que o grupo dela permite, sem abrir chamado."
          ],
          [
            "Automação",
            "PowerShell e Microsoft Graph no lugar da configuração manual."
          ],
          [
            "Azure",
            "Máquinas virtuais, em nível básico."
          ]
        ],
        tl: "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, PowerShell, Azure (básico)"
      },
      sup: {
        h: "Suporte",
        g: "A fila encheu. O que atender primeiro?",
        s: "Atendo do primeiro contato à causa raiz e deixo o caminho escrito para o time.",
        do: [
          [
            "Atendimento N1 e N2",
            "Presencial e remoto, até a causa raiz."
          ],
          [
            "Fila de chamados",
            "Formulários, categorias e prioridade no Zendesk e no Jira."
          ],
          [
            "Mudanças planejadas",
            "Pedido, risco, aprovação, janela, teste e plano de volta."
          ],
          [
            "Documentação",
            "Manuais e base de conhecimento que outra pessoa consegue seguir."
          ],
          [
            "Servidores e backup",
            "Windows, Linux, Active Directory, impressão, inventário e rotina de cópias."
          ],
          [
            "IA no dia a dia",
            "Bots e painéis que leem dados e avisam, com aprovação humana antes de agir."
          ]
        ],
        tl: "Windows, Windows Server, Linux, macOS, Zendesk, Jira, Confluence, SQL, Git"
      }
    },
    snd_on: "Ligar o som",
    snd_off: "Desligar o som"
  },
  en: {
    cv: "Résumé (PDF)",
    demo: "Open the demo",
    skip: "Skip to content",
    role: "IT infrastructure, access and security",
    lead: "I look after networks, integrations, access and IT security. The scenarios on this site are fictional and show how I work.",
    hint: "Your mouse is the torch.",
    hint2: "Drag your finger sideways: it’s the torch.",
    dn_h: "It’s all\ndown.",
    dn_p: "So, who do you call?",
    dn_b: "Call Luigi",
    sim: "Fictional scenario. No company data.",
    menu: "Menu",
    nav: [
      "Security",
      "Networks",
      "Integrations",
      "Cloud",
      "Support",
      "Experience",
      "Contact"
    ],
    cases: [
      [
        "Someone left the company. Did their access leave too?",
        "Ana was let go at 2 pm. She has email, groups, licenses, files and open sessions on two devices.",
        "An ordered runbook: block the account, end the sessions, remove groups and licenses, hand the files to the manager.",
        "Blocking comes before ending sessions. The other way round, she could sign in again.",
        "The account is read again at the end. It is only done when the check finds no open access."
      ],
      [
        "Is the Wi-Fi crowded or down?",
        "A made-up office only finds out about a failure when someone opens a ticket.",
        "A dashboard that reads the network and shows access points and links.",
        "Load is measured per radio, and the dashboard never acts on the network by itself.",
        "The failure shows up on the team's screen before the first ticket."
      ],
      [
        "An AI tool wants the tax data. Approve it?",
        "A department asks for a cloud system that reads invoices and uses AI. The purchase is almost closed.",
        "A 42-item risk matrix: personal data, how the AI uses the data, access, logs and contract.",
        "Without single sign-on and MFA there is no conditional approval. Those are critical items.",
        "Rejected, with a list of what the vendor must fix for a new review."
      ],
      [
        "The main link went down mid-shift. Now what?",
        "The office depends on two internet links, and nobody knows if the backup really takes over.",
        "A planned test: warn the teams, take the main link down, time the switch and switch back.",
        "Repeat it the other way. Testing one side does not prove the return works.",
        "In this simulation the backup takes over in 10 seconds, and the steps are written down for the team to repeat."
      ],
      ["The client says it won't connect. Whose problem is it?","A fictional client's system gets an error when calling our API. Each side thinks the other one is at fault.","A call with their technical team. I test DNS, route, port and certificate, check IP and user in Zscaler, and read the error.","A 401 proves the network got through. I stop touching the firewall and deal with the credential.","The credential is replaced, the test passes with the client's user, and everything is recorded."]
    ],
    cam_h: "Where an integration stops, and who fixes it",
    cam: [["DNS","The name gives no IP","Domain owner"],["Route","The IP can't be reached","Network team"],["Port","Closed or no answer","Firewall or server"],["Certificate","Expired or wrong name","Server owner"],["Access","401 or 403","Whoever issues the credential"],["API","404 or 500","System team"]],
    skills: [
      [
        "Networks and integrations",
        "TCP/IP, DNS, routing, ports, firewall, VLAN, VPN, Zscaler, REST APIs, HTTP status codes, UniFi, Ruijie Cloud"
      ],
      [
        "Security",
        "Zscaler, Conditional Access, MFA, SSO, software risk review, LGPD (Brazilian data protection law)"
      ],
      [
        "Cloud and access",
        "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (virtual machines, basic)"
      ],
      [
        "Automation",
        "Python, Flask, PowerShell, Shell, REST APIs, SQL, Git"
      ],
      [
        "Monitoring",
        "NOC, Grafana, Zabbix, alerts and reports"
      ],
      [
        "Level 1 and 2 support",
        "Windows, Windows Server, Linux, macOS, Zendesk, Jira, Confluence"
      ]
    ],
    pj_h: "Projects",
    pj: [
      [
        "Monitoring and alert bot",
        "Runs 24 hours a day on my own Windows server. It reads live APIs, sends Telegram alerts and answers questions with AI. The open code is a generic version.",
        "Python, REST APIs, Telegram, Claude API",
        "https://github.com/LuigiBertoldi/bot-de-alertas",
        null,
        [
          "One API being down does not stop the others.",
          "The token never shows up in an error or in the log.",
          "Two rules on the same address make a single request, to respect the API limit."
        ]
      ],
      [
        "Network dashboard",
        "Shows on a TV whether Wi-Fi access points are up or crowded. The network is invented, and you can take a point down to see the alert.",
        "Python, Flask, automated tests",
        "https://github.com/LuigiBertoldi/painel-de-rede",
        null,
        [
          "It only alerts after three failed readings, to avoid false alarms.",
          "It counts devices per radio, because a point can be full on just one band.",
          "The rules are kept apart from the network and tested with no equipment."
        ]
      ],
      [
        "User offboarding",
        "Blocks the account, ends sessions, removes groups and licenses, then checks the result. It shows what it will do before changing anything. Tested with simulated data.",
        "PowerShell, Entra ID, Microsoft Graph",
        "https://github.com/LuigiBertoldi/desligar-usuario-entra",
        null,
        [
          "It blocks the account before ending the sessions. The other way round, the person could sign in again.",
          "It reads the account again at the end, because a command with no error does not prove the access is gone.",
          "It can run again without repeating what is already done."
        ]
      ],
      [
        "Ticket portal",
        "Organizes IT tickets with search, filters and the most urgent on top. It started at a manufacturer and was rebuilt with invented data.",
        "HTML, CSS, JavaScript, automated tests",
        "https://github.com/LuigiBertoldi/site-tickets",
        "https://luigibertoldi.com.br/site-tickets/",
        [
          "Ticket text goes in as plain text, so a malicious ticket cannot run code.",
          "Open and urgent tickets come first, not the spreadsheet order."
        ]
      ],
      [
        "This site",
        "No ads, no cookies and no trackers. The corridor was modelled in Blender and runs live in the browser.",
        "CSP, SPF, DMARC, Three.js, Blender",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        [
          "The browser only runs code from this address. Outside scripts are blocked.",
          "The domain has SPF and DMARC, to stop fake email sent in the site’s name.",
          "The page will not open inside another one, a common trick to steal clicks."
        ]
      ],
      [
        "Integration troubleshooting",
        "The client says it does not connect. The test follows an order, stops at what failed and says who to talk to.",
        "DNS, routing, ports, TLS, HTTP, Python",
        "https://github.com/LuigiBertoldi/diagnostico-de-conexao",
        null,
        [
          "It tests the network before the API. A 401 already proves network and port work.",
          "401 is the credential, 403 is permission and 404 is the address. Each one has a different owner.",
          "A silent port is usually a firewall. A refused port is usually a stopped service."
        ]
      ]
    ],
    code: "See the code",
    ex_h: "Experience",
    more: "See responsibilities",
    jobs: [
      [
        "Junior Infrastructure Analyst",
        "Software company, Blumenau",
        "March 2026 to present",
        "I work on infrastructure, inside the Security area.",
        [
          [
            "Client integrations",
            "Technical calls with the client's team, IP allowlisting, port, route and user tests, and reading API errors."
          ],
          [
            "Networks",
            "Wi-Fi, VLANs, internet links and failover tests between main and backup."
          ],
          [
            "Security",
            "Secure access through Zscaler, software risk review and device protection."
          ],
          [
            "Identity and access",
            "Accounts, groups, permissions and MFA in Entra ID and Google Workspace, from onboarding to offboarding."
          ],
          [
            "Devices",
            "Windows, macOS and Ubuntu through Intune, with apps released per group."
          ],
          [
            "Monitoring",
            "Network dashboards, alerts and reports with Python, Grafana and Zabbix."
          ],
          [
            "Processes",
            "Planned changes, manuals, knowledge base and ticket queue management."
          ]
        ]
      ],
      [
        "IT Support Analyst",
        "Sigamaq Industrial, Blumenau",
        "July 2025 to February 2026",
        "Manufacturer. I was solely responsible for all company IT.",
        [
          [
            "Servers and workstations",
            "Administration of Windows and Linux machines and oversight of backup routines."
          ],
          [
            "Active Directory",
            "Users, groups, permissions and access control for company resources."
          ],
          [
            "Tier 1 and 2 support",
            "On-site and remote support, with incidents analyzed down to the root cause."
          ],
          [
            "Automation and assets",
            "Scripts for repeated tasks, plus hardware, printing and inventory management."
          ]
        ]
      ],
      [
        "Customer Services Intern",
        "Neogrid, remote",
        "November 2024 to July 2025",
        "Supported the service, customer success and finance teams with account management. Documented processes and flagged workflow gaps."
      ],
      [
        "Customer Service Apprentice",
        "Sicoob MaxiCrédito",
        "October 2022 to October 2024",
        "Helped credit union members with systems and self-service terminals."
      ],
      [
        "Administrative Assistant, Apprentice",
        "Teka",
        "January 2021 to January 2022",
        "Supported HR and internal service."
      ]
    ],
    ab_h: "About me",
    ab_p: "I live in Blumenau, study Computer Science at UniSociesc and hold a technical degree in Systems Development from SENAI. I spent a year living in Italy. Off the clock it’s sports and esports: MMA, football and CS2.",
    langs: [
      [
        "Portuguese",
        "native"
      ],
      [
        "Italian",
        "advanced"
      ],
      [
        "English",
        "intermediate"
      ],
      [
        "Spanish",
        "basic"
      ]
    ],
    priv: "Privacy, terms and licenses",
    ct_h: "Contact",
    ct_p: "Want to talk about a project here, or about infrastructure and security? Just reach out.",
    who: "Infrastructure analyst in Blumenau, Brazil",
    mail: "Email",
    light: "Turn the lights off and use the torch",
    run: {
      sup: [
        "Cut the main link",
        "The orange light in the overhead cables is the main link.",
        "No internet for {} s. The blue link has not taken over yet.",
        "The backup took over in {} s. The light now runs through the blue cables."
      ],
      acc: [
        "Offboard a user",
        "The door is open for a made-up person.",
        "Removing access…",
        "The door closed and the final check found no access left."
      ],
      hom: [
        "Assess the software",
        "A rack has 42 units. The risk matrix has 42 items.",
        "Item {} of 42",
        "Rejected. The two red units are single sign-on and MFA."
      ]
    },
    w: {
      temp: "Temperature in Blumenau",
      hour: "Skip 2 hours",
      rule: "Rule: alert at 33 °C or more, and remind every 2 hours.",
      none: "Raise the temperature to make the bot speak.",
      st: {
        ok: "Normal",
        atencao: "Warning",
        fora: "Down"
      },
      up: "Everything is up",
      d1: "1 access point down",
      dn: "{} access points down",
      noresp: "No answer, reading {} of 3",
      drop: "Take down",
      back: "Bring back",
      sim: "Run it on a made-up user",
      again: "Run again",
      open: "Use the portal here",
      sec: {
        b: "Check this site now",
        r: [
          "Encrypted connection",
          "Cookies stored",
          "Files from elsewhere",
          "Rule against foreign code",
          "Opened inside another page"
        ],
        ok: "Good",
        no: "Attention",
        wait: "Not checked",
        yes: "Yes",
        nao: "No",
        on: "Active"
      },
      dg: {
        h: "What did the client report?",
        b: "Test the connection",
        it: [
          "Error 401",
          "Error 403",
          "Error 404",
          "Error 500",
          "No response",
          "Network unreachable"
        ],
        st: [
          "DNS",
          "Route",
          "Port 443",
          "Certificate",
          "API"
        ],
        ok: "fine",
        no: "stopped here",
        nt: "not tested",
        pr: "Pick an error and run the test.",
        r: [
          "Network and port are fine. The API refused the credential. Check the key, its expiry and whether it belongs to this environment.",
          "The credential is valid but lacks permission. Check the account role and whether the IP is on the allowlist.",
          "The server says the address does not exist. Check the path, API version and environment.",
          "The request arrived and the server failed. Send the time and request ID to the API owner.",
          "The route exists but the port is silent. Check if the source IP is allowed on the client's firewall.",
          "The name resolves but the path does not get there. Check the route, the tunnel and the user's access."
        ]
      }
    },
    sound: "Sound",
    map: "Areas",
    pn: {
      up: [
        "LUIGI",
        "BERTOLDI"
      ],
      sup: [
        "MAIN LINK",
        "ONLINE"
      ],
      off: "NO INTERNET",
      sup2: [
        "BACKUP TOOK OVER",
        "{} S"
      ],
      acc: [
        "ANA SAMPLE",
        "ACCESS GRANTED"
      ],
      acc2: [
        "ANA SAMPLE",
        "ACCESS REVOKED"
      ],
      end: [
        "LET’S",
        "TALK"
      ],
      wall: [
        "NOC",
        "All online",
        "1 access point down",
        "Point"
      ]
    },
    cv_p: "Infrastructure analyst with hands-on work in networks, client integrations, access management, cloud and security. I take level 2 support down to the root cause, document the path and automate it when possible.",
    do_h: "What I do",
    tl_h: "Tools",
    op: "Open source project",
    lb: [
      "Problem",
      "What I do",
      "Decision",
      "Result"
    ],
    ar: {
      seg: {
        h: "Security",
        g: "An AI tool wants the tax data. Approve it?",
        s: "I review risk before release, protect devices and control who can access what.",
        do: [
          [
            "Software risk",
            "A weighted 42-item matrix: data protection, AI use of data, MFA, single sign-on, certifications and logs."
          ],
          [
            "Protected access",
            "MFA, single sign-on, Conditional Access and permissions by role."
          ],
          [
            "Browsing and remote access",
            "Zscaler access rules by user, group and application."
          ],
          [
            "Device protection",
            "Encryption, antivirus, firewall and updates."
          ],
          [
            "Unknown devices",
            "Matching what is on the network with the inventory to find what nobody manages."
          ],
          [
            "Team passwords",
            "A password vault, open only to those who need it."
          ]
        ],
        tl: "Zscaler, Conditional Access, MFA, SSO, risk reviews, LGPD"
      },
      red: {
        h: "Networks",
        g: "The main link went down. How long until it is back?",
        s: "I keep Wi-Fi and links running, and I want to know about a failure before the first ticket.",
        do: [
          [
            "Wi-Fi",
            "Access points, channels and load measured per radio."
          ],
          [
            "Separate networks",
            "VLANs for computers, phones, guests and printers, with no view of each other."
          ],
          [
            "Internet links",
            "Planned failover tests between main and backup, both ways."
          ],
          [
            "Monitoring",
            "A Python and Flask dashboard, Grafana and Zabbix, alerting only when the state changes."
          ],
          [
            "Reports",
            "Incidents per week and per month, to show where the network fails most."
          ],
          [
            "Vendors",
            "Cabling, signal and carrier, tested before the work is accepted."
          ]
        ],
        tl: "UniFi, Ruijie Cloud, TCP/IP, VLANs, firewalls, Grafana, Zabbix, Python, Flask"
      },
      int: {
        h: "Integrations",
        g: "401, 404 or a closed port? Find where it stopped.",
        s: "When the client's system cannot talk to ours, I find where it stopped and who can fix it.",
        do: [
          [
            "Layered testing",
            "DNS, route, port, certificate and API response, always in that order."
          ],
          [
            "Reading the error",
            "401 credential, 403 permission, 404 address, 500 server."
          ],
          [
            "Access release",
            "Source and destination IPs, ports, applications and users in Zscaler and the firewall."
          ],
          [
            "User testing",
            "Confirm with the right account on the right network, not only on the computer that was set up."
          ],
          [
            "Client calls",
            "A meeting with the technical team on the other side, with evidence on screen instead of opinions."
          ],
          [
            "Records",
            "What was asked, released, tested and approved, so it can be redone or undone."
          ]
        ],
        tl: "TCP/IP, DNS, routing, ports, TLS, firewall, Zscaler, REST APIs, HTTP status codes, PowerShell, curl"
      },
      nuv: {
        h: "Cloud and access",
        g: "Someone left the company. Did their access leave too?",
        s: "I look after accounts, groups and devices in the cloud, from onboarding to offboarding.",
        do: [
          [
            "Accounts and groups",
            "Entra ID and Google Workspace, with the account created once and synced."
          ],
          [
            "Joining and leaving",
            "A runbook checked item by item, from creation to offboarding."
          ],
          [
            "Devices",
            "Windows, macOS and Ubuntu in Intune, with apps released per group."
          ],
          [
            "App portal",
            "People install only what their group allows, without opening a ticket."
          ],
          [
            "Automation",
            "PowerShell and Microsoft Graph instead of manual setup."
          ],
          [
            "Azure",
            "Virtual machines, at a basic level."
          ]
        ],
        tl: "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, PowerShell, Azure (basic)"
      },
      sup: {
        h: "Support",
        g: "The queue is full. What comes first?",
        s: "I take a ticket from first contact to root cause and leave the path written for the team.",
        do: [
          [
            "Level 1 and 2 support",
            "On site and remote, down to the root cause."
          ],
          [
            "Ticket queue",
            "Forms, categories and priority in Zendesk and Jira."
          ],
          [
            "Planned changes",
            "Request, risk, approval, window, test and rollback plan."
          ],
          [
            "Documentation",
            "Manuals and a knowledge base someone else can follow."
          ],
          [
            "Servers and backup",
            "Windows, Linux, Active Directory, printing, inventory and backup routines."
          ],
          [
            "AI at work",
            "Bots and dashboards that read data and warn, with human approval before acting."
          ]
        ],
        tl: "Windows, Windows Server, Linux, macOS, Zendesk, Jira, Confluence, SQL, Git"
      }
    },
    snd_on: "Turn sound on",
    snd_off: "Turn sound off"
  },
  es: {
    cv: "Currículum en PDF",
    demo: "Abrir la demostración",
    skip: "Saltar al contenido",
    role: "Infraestructura, accesos y seguridad de TI",
    lead: "Me ocupo de redes, integraciones, accesos y seguridad de TI. Los escenarios de este sitio son ficticios y muestran cómo trabajo.",
    hint: "El ratón es tu linterna.",
    hint2: "Arrastra el dedo de lado: es la linterna.",
    dn_h: "Se cayó\ntodo.",
    dn_p: "¿Y ahora quién lo arregla?",
    dn_b: "Llamar a Luigi",
    sim: "Escenario ficticio. Ningún dato de empresa.",
    menu: "Menú",
    nav: [
      "Seguridad",
      "Redes",
      "Integraciones",
      "Nube",
      "Soporte",
      "Experiencia",
      "Contacto"
    ],
    cases: [
      [
        "La persona dejó la empresa. ¿Y su acceso?",
        "Ana dejó la empresa a las 14 h. Tiene correo, grupos, licencias, archivos y sesiones abiertas en dos equipos.",
        "Un guion en orden: bloquear la cuenta, cerrar las sesiones, quitar grupos y licencias y pasar los archivos al responsable.",
        "Bloquear va antes de cerrar las sesiones. Al revés, podría volver a entrar.",
        "La cuenta se lee otra vez al final. Solo termina cuando la revisión no encuentra ningún acceso abierto."
      ],
      [
        "¿El Wi-Fi está lleno o caído?",
        "Una oficina inventada solo descubre la falla cuando alguien abre un ticket.",
        "Un panel que lee la red y muestra los puntos de acceso y los enlaces.",
        "La carga se mide por radio, y el panel nunca actúa solo sobre la red.",
        "La falla aparece en la pantalla del equipo antes del primer ticket."
      ],
      [
        "Un software con IA quiere los datos fiscales. ¿Aprobar?",
        "Un área pide un sistema en la nube que lee facturas y usa IA. La compra está casi cerrada.",
        "Matriz de riesgo con 42 puntos: datos personales, uso de los datos por la IA, acceso, registros y contrato.",
        "Sin inicio de sesión único y sin MFA no hay aprobación con reservas. Son puntos críticos.",
        "Rechazado, con la lista de lo que el proveedor debe corregir para una nueva revisión."
      ],
      [
        "El enlace principal cayó en plena jornada. ¿Y ahora?",
        "La oficina depende de dos enlaces de internet, y nadie sabe si la reserva responde de verdad.",
        "Una prueba planificada: avisar a las áreas, cortar el enlace principal, medir el cambio y volver.",
        "Repetir en sentido contrario. Probar un solo lado no demuestra que la vuelta funcione.",
        "En esta simulación la reserva entra en 10 segundos, y los pasos quedan escritos para que el equipo los repita."
      ],
      ["El cliente dice que no conecta. ¿De quién es el problema?","El sistema de un cliente ficticio recibe un error al llamar a nuestra API. Cada lado cree que la falla es del otro.","Una llamada con su equipo técnico. Pruebo DNS, ruta, puerto y certificado, reviso IP y usuario en Zscaler y leo el error.","Un 401 prueba que la red llegó. Dejo de tocar el firewall y trato la credencial.","Se cambia la credencial, la prueba pasa con el usuario del cliente y todo queda registrado."]
    ],
    cam_h: "Dónde se detiene una integración y quién lo resuelve",
    cam: [["DNS","El nombre no da una IP","Dueño del dominio"],["Ruta","No se llega a la IP","Equipo de red"],["Puerto","Cerrado o sin respuesta","Firewall o servidor"],["Certificado","Vencido o de otro nombre","Dueño del servidor"],["Acceso","401 o 403","Quien emite la credencial"],["API","404 o 500","Equipo del sistema"]],
    skills: [
      [
        "Redes e integraciones",
        "TCP/IP, DNS, rutas, puertos, firewall, VLAN, VPN, Zscaler, APIs REST, códigos HTTP, UniFi, Ruijie Cloud"
      ],
      [
        "Seguridad",
        "Zscaler, Acceso Condicional, MFA, SSO, análisis de riesgo de software, LGPD"
      ],
      [
        "Nube y accesos",
        "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (máquinas virtuales, básico)"
      ],
      [
        "Automatización",
        "Python, Flask, PowerShell, Shell, APIs REST, SQL, Git"
      ],
      [
        "Monitoreo",
        "NOC, Grafana, Zabbix, alertas e informes"
      ],
      [
        "Soporte N1 y N2",
        "Windows, Windows Server, Linux, macOS, Zendesk, Jira, Confluence"
      ]
    ],
    pj_h: "Proyectos",
    pj: [
      [
        "Bot de monitoreo y alertas",
        "Funciona 24 horas en un servidor Windows mío. Lee APIs en tiempo real, avisa por Telegram y responde preguntas con IA. El código abierto es una versión genérica.",
        "Python, APIs REST, Telegram, API de Claude",
        "https://github.com/LuigiBertoldi/bot-de-alertas",
        null,
        [
          "Una API caída no detiene a las demás.",
          "El token nunca aparece en el error ni en el registro.",
          "Dos reglas en la misma dirección hacen un solo pedido, para respetar el límite de la API."
        ]
      ],
      [
        "Panel de red",
        "Muestra en una TV si los puntos de Wi-Fi están activos o llenos. La red es inventada, y se puede apagar un punto para ver el aviso.",
        "Python, Flask, pruebas automáticas",
        "https://github.com/LuigiBertoldi/painel-de-rede",
        null,
        [
          "Solo avisa después de tres lecturas fallidas, para evitar falsas alarmas.",
          "Cuenta los equipos por radio, porque un punto puede estar lleno en una sola banda.",
          "Las reglas están separadas de la red y se prueban sin equipos."
        ]
      ],
      [
        "Baja de usuario",
        "Bloquea la cuenta, cierra las sesiones, quita grupos y licencias y comprueba el resultado. Antes de cambiar, muestra lo que hará. Probado con datos simulados.",
        "PowerShell, Entra ID, Microsoft Graph",
        "https://github.com/LuigiBertoldi/desligar-usuario-entra",
        null,
        [
          "Bloquea antes de cerrar las sesiones. Al revés, la persona podría entrar otra vez.",
          "Vuelve a leer la cuenta al final, porque un comando sin error no prueba que el acceso se quitó.",
          "Se puede ejecutar otra vez sin repetir lo ya hecho."
        ]
      ],
      [
        "Portal de tickets",
        "Organiza tickets de TI con búsqueda, filtros y lo más urgente arriba. Nació en una industria y se rehízo con datos inventados.",
        "HTML, CSS, JavaScript, pruebas automáticas",
        "https://github.com/LuigiBertoldi/site-tickets",
        "https://luigibertoldi.com.br/site-tickets/",
        [
          "El texto del ticket entra como texto plano, así un ticket malicioso no ejecuta código.",
          "Lo abierto y urgente va primero, no el orden de la planilla."
        ]
      ],
      [
        "Este sitio",
        "Sin anuncios, sin cookies y sin rastreadores. El pasillo se modeló en Blender y funciona en vivo en el navegador.",
        "CSP, SPF, DMARC, Three.js, Blender",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        [
          "El navegador solo ejecuta código de esta dirección. Un script de fuera queda bloqueado.",
          "El dominio tiene SPF y DMARC, para frenar correos falsos en nombre del sitio.",
          "La página no se abre dentro de otra, un engaño común para robar clics."
        ]
      ],
      [
        "Diagnóstico de integración",
        "El cliente dice que no conecta. La prueba sigue un orden, se detiene en lo que falló y dice con quién hablar.",
        "DNS, rutas, puertos, TLS, HTTP, Python",
        "https://github.com/LuigiBertoldi/diagnostico-de-conexao",
        null,
        [
          "Prueba la red antes que la API. Un 401 ya demuestra que red y puerto funcionan.",
          "401 es la credencial, 403 es el permiso y 404 es la dirección. Cada uno tiene un responsable distinto.",
          "Un puerto sin respuesta suele ser firewall. Un puerto rechazado suele ser un servicio detenido."
        ]
      ]
    ],
    code: "Ver el código",
    ex_h: "Experiencia",
    more: "Ver responsabilidades",
    jobs: [
      [
        "Analista de Infraestructura Jr",
        "Empresa de software, Blumenau",
        "Marzo de 2026 hasta hoy",
        "Trabajo en infraestructura, dentro del área de Seguridad.",
        [
          [
            "Integración con clientes",
            "Llamadas técnicas con el equipo del cliente, liberación de IP, pruebas de puerto, ruta y usuario y lectura de errores de API."
          ],
          [
            "Redes",
            "Wi-Fi, VLAN, enlaces de internet y pruebas de cambio entre el principal y la reserva."
          ],
          [
            "Seguridad",
            "Acceso seguro con Zscaler, evaluación de riesgo de software y protección de los equipos."
          ],
          [
            "Identidad y accesos",
            "Cuentas, grupos, permisos y MFA en Entra ID y Google Workspace, de la entrada a la salida."
          ],
          [
            "Equipos",
            "Windows, macOS y Ubuntu con Intune, con aplicaciones liberadas por grupo."
          ],
          [
            "Monitoreo",
            "Paneles, alertas e informes de red con Python, Grafana y Zabbix."
          ],
          [
            "Procesos",
            "Cambios planificados, manuales, base de conocimiento y gestión de la cola de tickets."
          ]
        ]
      ],
      [
        "Analista de Soporte de TI",
        "Sigamaq Industrial, Blumenau",
        "Julio de 2025 a febrero de 2026",
        "Industria. Fui el único responsable de toda la TI de la empresa.",
        [
          [
            "Servidores y equipos",
            "Administración de máquinas Windows y Linux y seguimiento de las copias de seguridad."
          ],
          [
            "Active Directory",
            "Usuarios, grupos, permisos y control de acceso a los recursos de la empresa."
          ],
          [
            "Soporte N1 y N2",
            "Atención presencial y remota, con análisis de incidentes hasta la causa raíz."
          ],
          [
            "Automatización y activos",
            "Scripts para tareas repetidas, gestión de equipos, impresión e inventario."
          ]
        ]
      ],
      [
        "Pasante de Customer Services",
        "Neogrid, remoto",
        "Noviembre de 2024 a julio de 2025",
        "Apoyé a atención, éxito del cliente y finanzas en la gestión de cuentas. Documenté procesos y señalé fallos en los flujos de trabajo."
      ],
      [
        "Aprendiz de Atención al Cliente",
        "Sicoob MaxiCrédito",
        "Octubre de 2022 a octubre de 2024",
        "Ayuda a socios de la cooperativa con sistemas y terminales de autoservicio."
      ],
      [
        "Asistente Administrativo, Aprendiz",
        "Teka",
        "Enero de 2021 a enero de 2022",
        "Apoyo a RR. HH. y atención interna."
      ]
    ],
    ab_h: "Sobre mí",
    ab_p: "Vivo en Blumenau, estudio Ciencias de la Computación en UniSociesc y soy técnico en Desarrollo de Sistemas por el SENAI. Viví un año en Italia. Fuera del trabajo, deporte y e-sports: MMA, fútbol y CS2.",
    langs: [
      [
        "Portugués",
        "nativo"
      ],
      [
        "Italiano",
        "avanzado"
      ],
      [
        "Inglés",
        "intermedio"
      ],
      [
        "Español",
        "básico"
      ]
    ],
    priv: "Privacidad, términos y licencias",
    ct_h: "Contacto",
    ct_p: "¿Quieres hablar de un proyecto de aquí o de infraestructura y seguridad? Escríbeme.",
    who: "Analista de infraestructura en Blumenau, Brasil",
    mail: "Correo",
    light: "Apagar la luz y usar la linterna",
    run: {
      sup: [
        "Cortar el enlace principal",
        "La luz naranja en los cables del techo es el enlace principal.",
        "Sin internet desde hace {} s. El enlace azul aún no entró.",
        "La reserva entró en {} s. Ahora la luz corre por los cables azules."
      ],
      acc: [
        "Dar de baja a un usuario",
        "La puerta está abierta para una persona inventada.",
        "Quitando los accesos…",
        "La puerta se cerró y la revisión no encontró ningún acceso."
      ],
      hom: [
        "Evaluar el software",
        "Un rack tiene 42 posiciones. La matriz de riesgo, 42 puntos.",
        "Punto {} de 42",
        "Rechazado. Las dos posiciones rojas son el inicio de sesión único y el MFA."
      ]
    },
    w: {
      temp: "Temperatura en Blumenau",
      hour: "Pasar 2 horas",
      rule: "Regla: avisar con 33 °C o más, y recordar cada 2 horas.",
      none: "Sube la temperatura para que el bot avise.",
      st: {
        ok: "Normal",
        atencao: "Atención",
        fora: "Caído"
      },
      up: "Todo en marcha",
      d1: "1 punto caído",
      dn: "{} puntos caídos",
      noresp: "Sin respuesta, lectura {} de 3",
      drop: "Tumbar",
      back: "Volver",
      sim: "Probar con un usuario inventado",
      again: "Probar otra vez",
      open: "Usar el portal aquí",
      sec: {
        b: "Comprobar este sitio ahora",
        r: [
          "Conexión cifrada",
          "Cookies guardadas",
          "Archivos de fuera",
          "Regla contra código ajeno",
          "Abierto dentro de otra página"
        ],
        ok: "Bien",
        no: "Atención",
        wait: "Sin comprobar",
        yes: "Sí",
        nao: "No",
        on: "Activa"
      },
      dg: {
        h: "¿Qué reportó el cliente?",
        b: "Probar la conexión",
        it: [
          "Error 401",
          "Error 403",
          "Error 404",
          "Error 500",
          "Sin respuesta",
          "La red no llega"
        ],
        st: [
          "DNS",
          "Ruta",
          "Puerto 443",
          "Certificado",
          "API"
        ],
        ok: "bien",
        no: "se detuvo aquí",
        nt: "sin probar",
        pr: "Elige un error y ejecuta la prueba.",
        r: [
          "La red y el puerto están bien. La API rechazó la credencial. Revisar la clave, su vencimiento y si es la de este entorno.",
          "La credencial es válida, pero sin permiso. Revisar el perfil de la cuenta y si la IP está en la lista permitida.",
          "El servidor respondió que la dirección no existe. Revisar la ruta, la versión de la API y el entorno.",
          "El pedido llegó y el servidor falló. Enviar la hora y el identificador del pedido al dueño de la API.",
          "La ruta existe, pero el puerto no responde. Revisar si la IP de origen está permitida en el firewall del cliente.",
          "El nombre resuelve, pero el camino no llega. Revisar la ruta, el túnel y el acceso del usuario."
        ]
      }
    },
    sound: "Sonido",
    map: "Áreas",
    pn: {
      up: [
        "LUIGI",
        "BERTOLDI"
      ],
      sup: [
        "ENLACE PRINCIPAL",
        "EN LÍNEA"
      ],
      off: "SIN INTERNET",
      sup2: [
        "ENTRÓ LA RESERVA",
        "{} S"
      ],
      acc: [
        "ANA EJEMPLO",
        "ACCESO PERMITIDO"
      ],
      acc2: [
        "ANA EJEMPLO",
        "ACCESO CERRADO"
      ],
      end: [
        "¿HABLAMOS?"
      ],
      wall: [
        "NOC",
        "Todo en línea",
        "1 punto caído",
        "Punto"
      ]
    },
    cv_p: "Analista de infraestructura con práctica en redes, integraciones con clientes, gestión de accesos, nube y seguridad. Trabajo desde el soporte N2 hasta la causa raíz y dejo el camino documentado y, cuando se puede, automatizado.",
    do_h: "Lo que hago",
    tl_h: "Herramientas",
    op: "Proyecto de código abierto",
    lb: [
      "Problema",
      "Qué hago",
      "Decisión",
      "Resultado"
    ],
    ar: {
      seg: {
        h: "Seguridad",
        g: "Un software con IA quiere los datos fiscales. ¿Aprobar?",
        s: "Evalúo el riesgo antes de liberar, protejo los equipos y controlo quién accede a qué.",
        do: [
          [
            "Riesgo de software",
            "Matriz de 42 puntos con pesos: protección de datos, uso de los datos por la IA, MFA, inicio único, certificaciones y registros."
          ],
          [
            "Acceso protegido",
            "MFA, inicio de sesión único, Acceso Condicional y permisos según la función."
          ],
          [
            "Navegación y acceso remoto",
            "Reglas de acceso en Zscaler por usuario, grupo y aplicación."
          ],
          [
            "Protección de los equipos",
            "Cifrado, antivirus, firewall y actualizaciones."
          ],
          [
            "Equipos desconocidos",
            "Cruzar lo que está en la red con el inventario para hallar lo que nadie gestiona."
          ],
          [
            "Contraseñas del equipo",
            "Bóveda de contraseñas, abierta solo a quien la necesita."
          ]
        ],
        tl: "Zscaler, Acceso Condicional, MFA, SSO, análisis de riesgo, LGPD"
      },
      red: {
        h: "Redes",
        g: "El enlace principal cayó. ¿Cuánto tarda en volver?",
        s: "Mantengo Wi-Fi y enlaces funcionando y quiero saber de la falla antes del primer ticket.",
        do: [
          [
            "Wi-Fi",
            "Puntos de acceso, canales y carga medida por radio."
          ],
          [
            "Redes separadas",
            "VLAN para computadoras, celulares, visitas e impresoras, sin que una vea a la otra."
          ],
          [
            "Enlaces de internet",
            "Pruebas planificadas de cambio entre el principal y la reserva, en ambos sentidos."
          ],
          [
            "Monitoreo",
            "Panel en Python y Flask, Grafana y Zabbix, con alerta solo cuando cambia la situación."
          ],
          [
            "Informes",
            "Incidentes por semana y por mes, para mostrar dónde falla más la red."
          ],
          [
            "Proveedores",
            "Cableado, señal y operadora, con prueba antes de aceptar el servicio."
          ]
        ],
        tl: "UniFi, Ruijie Cloud, TCP/IP, VLAN, firewall, Grafana, Zabbix, Python, Flask"
      },
      int: {
        h: "Integraciones",
        g: "¿401, 404 o puerto cerrado? Descubre dónde se detuvo.",
        s: "Cuando el sistema del cliente no habla con el nuestro, encuentro dónde se detuvo y quién puede resolverlo.",
        do: [
          [
            "Prueba por capas",
            "DNS, ruta, puerto, certificado y respuesta de la API, siempre en ese orden."
          ],
          [
            "Lectura del error",
            "401 de credencial, 403 de permiso, 404 de dirección, 500 del servidor."
          ],
          [
            "Liberación de acceso",
            "IP de origen y destino, puertos, aplicaciones y usuarios en Zscaler y en el firewall."
          ],
          [
            "Prueba con usuario",
            "Confirmar con la cuenta correcta, en la red correcta, y no solo en el equipo de quien configuró."
          ],
          [
            "Llamada con el cliente",
            "Reunión con el equipo técnico del otro lado, con evidencia en pantalla en vez de opinión."
          ],
          [
            "Registro",
            "Lo pedido, liberado, probado y aprobado, para poder rehacer y deshacer."
          ]
        ],
        tl: "TCP/IP, DNS, rutas, puertos, TLS, firewall, Zscaler, APIs REST, códigos HTTP, PowerShell, curl"
      },
      nuv: {
        h: "Nube y accesos",
        g: "La persona dejó la empresa. ¿Y su acceso?",
        s: "Me ocupo de cuentas, grupos y equipos en la nube, de la entrada a la salida.",
        do: [
          [
            "Cuentas y grupos",
            "Entra ID y Google Workspace, con la cuenta creada una vez y replicada."
          ],
          [
            "Entrada y salida",
            "Guion con revisión punto por punto, de la creación a la baja."
          ],
          [
            "Equipos",
            "Windows, macOS y Ubuntu en Intune, con aplicaciones liberadas por grupo."
          ],
          [
            "Portal de aplicaciones",
            "Cada persona instala solo lo que permite su grupo, sin abrir un ticket."
          ],
          [
            "Automatización",
            "PowerShell y Microsoft Graph en lugar de configuración manual."
          ],
          [
            "Azure",
            "Máquinas virtuales, en nivel básico."
          ]
        ],
        tl: "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, PowerShell, Azure (básico)"
      },
      sup: {
        h: "Soporte",
        g: "La cola se llenó. ¿Qué atender primero?",
        s: "Atiendo del primer contacto a la causa raíz y dejo el camino escrito para el equipo.",
        do: [
          [
            "Soporte N1 y N2",
            "Presencial y remoto, hasta la causa raíz."
          ],
          [
            "Cola de tickets",
            "Formularios, categorías y prioridad en Zendesk y Jira."
          ],
          [
            "Cambios planificados",
            "Pedido, riesgo, aprobación, ventana, prueba y plan de vuelta."
          ],
          [
            "Documentación",
            "Manuales y base de conocimiento que otra persona puede seguir."
          ],
          [
            "Servidores y copias",
            "Windows, Linux, Active Directory, impresión, inventario y rutina de copias."
          ],
          [
            "IA en el día a día",
            "Bots y paneles que leen datos y avisan, con aprobación humana antes de actuar."
          ]
        ],
        tl: "Windows, Windows Server, Linux, macOS, Zendesk, Jira, Confluence, SQL, Git"
      }
    },
    snd_on: "Activar el sonido",
    snd_off: "Quitar el sonido"
  },
  it: {
    cv: "Curriculum in PDF",
    demo: "Apri la demo",
    skip: "Vai al contenuto",
    role: "Infrastruttura, accessi e sicurezza IT",
    lead: "Mi occupo di reti, integrazioni, accessi e sicurezza IT. Gli scenari di questo sito sono di fantasia e mostrano come lavoro.",
    hint: "Il mouse è la tua torcia.",
    hint2: "Trascina il dito di lato: è la torcia.",
    dn_h: "È caduto\ntutto.",
    dn_p: "E adesso, chi lo risolve?",
    dn_b: "Chiama Luigi",
    sim: "Scenario di fantasia. Nessun dato aziendale.",
    menu: "Menu",
    nav: [
      "Sicurezza",
      "Reti",
      "Integrazioni",
      "Cloud",
      "Supporto",
      "Esperienza",
      "Contatti"
    ],
    cases: [
      [
        "La persona ha lasciato l'azienda. E il suo accesso?",
        "Ana ha lasciato l'azienda alle 14. Ha posta, gruppi, licenze, file e sessioni aperte su due dispositivi.",
        "Una procedura in ordine: bloccare l'account, chiudere le sessioni, togliere gruppi e licenze e passare i file al responsabile.",
        "Il blocco viene prima della chiusura delle sessioni. Al contrario, potrebbe rientrare.",
        "L'account viene riletto alla fine. Si chiude solo quando il controllo non trova accessi aperti."
      ],
      [
        "Il Wi-Fi è pieno o è caduto?",
        "Un ufficio inventato scopre il guasto solo quando qualcuno apre un ticket.",
        "Un pannello che legge la rete e mostra punti di accesso e linee.",
        "Il carico si misura per radio, e il pannello non agisce mai da solo sulla rete.",
        "Il guasto appare sullo schermo del team prima del primo ticket."
      ],
      [
        "Un software con IA vuole i dati fiscali. Approvare?",
        "Un reparto chiede un sistema cloud che legge fatture e usa l'IA. L'acquisto è quasi chiuso.",
        "Matrice di rischio con 42 voci: dati personali, uso dei dati da parte dell'IA, accesso, registri e contratto.",
        "Senza accesso unico e senza MFA non esiste approvazione con riserva. Sono voci critiche.",
        "Respinto, con l'elenco di ciò che il fornitore deve correggere per una nuova analisi."
      ],
      [
        "La linea principale è caduta in piena giornata. E adesso?",
        "L'ufficio dipende da due linee internet, e nessuno sa se la riserva subentra davvero.",
        "Un test pianificato: avvisare i reparti, staccare la linea principale, misurare il cambio e tornare.",
        "Ripetere al contrario. Provare un solo lato non dimostra che il ritorno funzioni.",
        "In questa simulazione la riserva subentra in 10 secondi, e i passaggi restano scritti per il team."
      ],
      ["Il cliente dice che non si connette. Di chi è il problema?","Il sistema di un cliente fittizio riceve un errore quando chiama la nostra API. Ogni parte pensa che la colpa sia dell'altra.","Una chiamata con il suo team tecnico. Provo DNS, rotta, porta e certificato, controllo IP e utente su Zscaler e leggo l'errore.","Un 401 prova che la rete è arrivata. Smetto di toccare il firewall e mi occupo della credenziale.","La credenziale viene cambiata, il test passa con l'utente del cliente e tutto resta registrato."]
    ],
    cam_h: "Dove si ferma un'integrazione, e chi la risolve",
    cam: [["DNS","Il nome non dà un IP","Proprietario del dominio"],["Rotta","L'IP non si raggiunge","Team di rete"],["Porta","Chiusa o senza risposta","Firewall o server"],["Certificato","Scaduto o di altro nome","Proprietario del server"],["Accesso","401 o 403","Chi emette la credenziale"],["API","404 o 500","Team del sistema"]],
    skills: [
      [
        "Reti e integrazioni",
        "TCP/IP, DNS, rotte, porte, firewall, VLAN, VPN, Zscaler, API REST, codici HTTP, UniFi, Ruijie Cloud"
      ],
      [
        "Sicurezza",
        "Zscaler, Accesso Condizionale, MFA, SSO, analisi del rischio software, LGPD"
      ],
      [
        "Cloud e accessi",
        "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (macchine virtuali, base)"
      ],
      [
        "Automazione",
        "Python, Flask, PowerShell, Shell, API REST, SQL, Git"
      ],
      [
        "Monitoraggio",
        "NOC, Grafana, Zabbix, avvisi e report"
      ],
      [
        "Supporto N1 e N2",
        "Windows, Windows Server, Linux, macOS, Zendesk, Jira, Confluence"
      ]
    ],
    pj_h: "Progetti",
    pj: [
      [
        "Bot di monitoraggio e avvisi",
        "Attivo 24 ore su 24 su un mio server Windows. Legge API in tempo reale, avvisa su Telegram e risponde alle domande con l’IA. Il codice aperto è una versione generica.",
        "Python, API REST, Telegram, API di Claude",
        "https://github.com/LuigiBertoldi/bot-de-alertas",
        null,
        [
          "Se un’API non risponde, le altre continuano.",
          "Il token non compare mai negli errori né nel log.",
          "Due regole sullo stesso indirizzo fanno una sola richiesta, per rispettare il limite dell’API."
        ]
      ],
      [
        "Pannello di rete",
        "Mostra su una TV se i punti Wi-Fi sono attivi o pieni. La rete è inventata, e si può spegnere un punto per vedere l’avviso.",
        "Python, Flask, test automatici",
        "https://github.com/LuigiBertoldi/painel-de-rede",
        null,
        [
          "Avvisa solo dopo tre letture fallite, per evitare falsi allarmi.",
          "Conta i dispositivi per radio, perché un punto può essere pieno su una sola banda.",
          "Le regole sono separate dalla rete e si testano senza apparati."
        ]
      ],
      [
        "Disattivazione utente",
        "Blocca l’account, chiude le sessioni, toglie gruppi e licenze e controlla il risultato. Prima di cambiare, mostra cosa farà. Testato con dati simulati.",
        "PowerShell, Entra ID, Microsoft Graph",
        "https://github.com/LuigiBertoldi/desligar-usuario-entra",
        null,
        [
          "Blocca l’account prima di chiudere le sessioni. Al contrario, la persona potrebbe rientrare.",
          "Alla fine rilegge l’account, perché un comando senza errori non prova che l’accesso sia stato tolto.",
          "Si può eseguire di nuovo senza ripetere ciò che è già fatto."
        ]
      ],
      [
        "Portale dei ticket",
        "Organizza i ticket IT con ricerca, filtri e i più urgenti in alto. È nato in un’industria ed è stato rifatto con dati inventati.",
        "HTML, CSS, JavaScript, test automatici",
        "https://github.com/LuigiBertoldi/site-tickets",
        "https://luigibertoldi.com.br/site-tickets/",
        [
          "Il testo del ticket entra come testo semplice, così un ticket malevolo non esegue codice.",
          "Prima ciò che è aperto e urgente, non l’ordine del foglio."
        ]
      ],
      [
        "Questo sito",
        "Niente pubblicità, cookie o tracciamento. Il corridoio è stato modellato in Blender e gira dal vivo nel browser.",
        "CSP, SPF, DMARC, Three.js, Blender",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        [
          "Il browser esegue solo codice di questo indirizzo. Uno script esterno viene bloccato.",
          "Il dominio ha SPF e DMARC, per fermare le email false a nome del sito.",
          "La pagina non si apre dentro un’altra, un trucco comune per rubare clic."
        ]
      ],
      [
        "Diagnosi di integrazione",
        "Il cliente dice che non si collega. Il test segue un ordine, si ferma su ciò che non va e dice con chi parlare.",
        "DNS, rotte, porte, TLS, HTTP, Python",
        "https://github.com/LuigiBertoldi/diagnostico-de-conexao",
        null,
        [
          "Prova la rete prima dell'API. Un 401 dimostra già che rete e porta funzionano.",
          "401 è la credenziale, 403 è il permesso e 404 è l'indirizzo. Ognuno ha un responsabile diverso.",
          "Una porta che non risponde di solito è il firewall. Una porta rifiutata di solito è un servizio fermo."
        ]
      ]
    ],
    code: "Vedi il codice",
    ex_h: "Esperienza",
    more: "Vedi responsabilità",
    jobs: [
      [
        "Analista di Infrastruttura Jr",
        "Azienda di software, Blumenau",
        "Da marzo 2026 a oggi",
        "Lavoro sull'infrastruttura, nell'area Sicurezza.",
        [
          [
            "Integrazione con i clienti",
            "Chiamate tecniche con il team del cliente, apertura di IP, test di porta, rotta e utente e lettura degli errori API."
          ],
          [
            "Reti",
            "Wi-Fi, VLAN, linee internet e test di passaggio tra principale e riserva."
          ],
          [
            "Sicurezza",
            "Accesso sicuro con Zscaler, valutazione del rischio software e protezione dei computer."
          ],
          [
            "Identità e accessi",
            "Account, gruppi, permessi e MFA in Entra ID e Google Workspace, dall'ingresso all'uscita."
          ],
          [
            "Computer",
            "Windows, macOS e Ubuntu con Intune, con applicazioni rilasciate per gruppo."
          ],
          [
            "Monitoraggio",
            "Pannelli, avvisi e report di rete con Python, Grafana e Zabbix."
          ],
          [
            "Processi",
            "Modifiche pianificate, manuali, base di conoscenza e gestione della coda dei ticket."
          ]
        ]
      ],
      [
        "Analista di Supporto IT",
        "Sigamaq Industrial, Blumenau",
        "Da luglio 2025 a febbraio 2026",
        "Industria. Ero l’unico responsabile di tutta l’IT aziendale.",
        [
          [
            "Server e postazioni",
            "Amministrazione di macchine Windows e Linux e controllo dei backup."
          ],
          [
            "Active Directory",
            "Utenti, gruppi, permessi e controllo degli accessi alle risorse aziendali."
          ],
          [
            "Supporto di 1º e 2º livello",
            "Assistenza in sede e da remoto, con analisi degli incidenti fino alla causa."
          ],
          [
            "Automazione e risorse",
            "Script per attività ripetute, gestione di hardware, stampa e inventario."
          ]
        ]
      ],
      [
        "Stagista in Customer Services",
        "Neogrid, da remoto",
        "Da novembre 2024 a luglio 2025",
        "Ho supportato assistenza, successo del cliente e finanza nella gestione dei clienti. Ho documentato i processi e segnalato problemi nei flussi di lavoro."
      ],
      [
        "Apprendista in Assistenza Clienti",
        "Sicoob MaxiCrédito",
        "Da ottobre 2022 a ottobre 2024",
        "Aiuto ai soci della cooperativa con sistemi e terminali self-service."
      ],
      [
        "Assistente Amministrativo, Apprendista",
        "Teka",
        "Da gennaio 2021 a gennaio 2022",
        "Supporto alle risorse umane e assistenza interna."
      ]
    ],
    ab_h: "Su di me",
    ab_p: "Vivo a Blumenau, studio Informatica alla UniSociesc e ho un diploma tecnico in Sviluppo di Sistemi del SENAI. Ho vissuto un anno in Italia. Fuori dal lavoro, sport ed e-sport: MMA, calcio e CS2.",
    langs: [
      [
        "Portoghese",
        "madrelingua"
      ],
      [
        "Italiano",
        "avanzato"
      ],
      [
        "Inglese",
        "intermedio"
      ],
      [
        "Spagnolo",
        "base"
      ]
    ],
    priv: "Privacy, termini e licenze",
    ct_h: "Contatti",
    ct_p: "Vuoi parlare di un progetto o di infrastruttura e sicurezza? Scrivimi.",
    who: "Analista di infrastruttura a Blumenau, Brasile",
    mail: "Email",
    light: "Spegni la luce e usa la torcia",
    run: {
      sup: [
        "Stacca la linea principale",
        "La luce arancione nei cavi in alto è la linea principale.",
        "Senza internet da {} s. La linea blu non è ancora entrata.",
        "La riserva è entrata in {} s. Ora la luce corre nei cavi blu."
      ],
      acc: [
        "Disattiva un utente",
        "La porta è aperta per una persona inventata.",
        "Rimozione degli accessi…",
        "La porta si è chiusa e il controllo non ha trovato nessun accesso."
      ],
      hom: [
        "Valuta il software",
        "Un rack ha 42 posizioni. La matrice di rischio, 42 voci.",
        "Voce {} di 42",
        "Respinto. Le due posizioni rosse sono l’accesso unico e la MFA."
      ]
    },
    w: {
      temp: "Temperatura a Blumenau",
      hour: "Passano 2 ore",
      rule: "Regola: avvisare da 33 °C in su, e ricordare ogni 2 ore.",
      none: "Alza la temperatura per far parlare il bot.",
      st: {
        ok: "Normale",
        atencao: "Attenzione",
        fora: "Fuori servizio"
      },
      up: "Tutto attivo",
      d1: "1 punto fuori servizio",
      dn: "{} punti fuori servizio",
      noresp: "Nessuna risposta, lettura {} di 3",
      drop: "Spegni",
      back: "Riattiva",
      sim: "Prova con un utente inventato",
      again: "Prova di nuovo",
      open: "Usa il portale qui",
      sec: {
        b: "Controlla questo sito ora",
        r: [
          "Connessione cifrata",
          "Cookie salvati",
          "File dall’esterno",
          "Regola contro codice estraneo",
          "Aperto dentro un’altra pagina"
        ],
        ok: "Bene",
        no: "Attenzione",
        wait: "Da controllare",
        yes: "Sì",
        nao: "No",
        on: "Attiva"
      },
      dg: {
        h: "Cosa ha segnalato il cliente?",
        b: "Prova la connessione",
        it: [
          "Errore 401",
          "Errore 403",
          "Errore 404",
          "Errore 500",
          "Nessuna risposta",
          "La rete non arriva"
        ],
        st: [
          "DNS",
          "Rotta",
          "Porta 443",
          "Certificato",
          "API"
        ],
        ok: "a posto",
        no: "si è fermato qui",
        nt: "non provato",
        pr: "Scegli un errore e avvia il test.",
        r: [
          "Rete e porta sono a posto. L'API ha rifiutato la credenziale. Controllare chiave, scadenza e se è quella di questo ambiente.",
          "La credenziale è valida, ma senza permesso. Controllare il profilo dell'account e se l'IP è nella lista consentita.",
          "Il server risponde che l'indirizzo non esiste. Controllare percorso, versione dell'API e ambiente.",
          "La richiesta è arrivata e il server ha fallito. Inviare ora e identificativo della richiesta al proprietario dell'API.",
          "La rotta esiste, ma la porta non risponde. Controllare se l'IP di origine è consentito nel firewall del cliente.",
          "Il nome si risolve, ma il percorso non arriva. Controllare la rotta, il tunnel e l'accesso dell'utente."
        ]
      }
    },
    sound: "Suono",
    map: "Aree",
    pn: {
      up: [
        "LUIGI",
        "BERTOLDI"
      ],
      sup: [
        "LINEA PRINCIPALE",
        "ATTIVA"
      ],
      off: "SENZA INTERNET",
      sup2: [
        "RISERVA ATTIVA",
        "{} S"
      ],
      acc: [
        "ANA ESEMPIO",
        "ACCESSO CONSENTITO"
      ],
      acc2: [
        "ANA ESEMPIO",
        "ACCESSO CHIUSO"
      ],
      end: [
        "PARLIAMONE"
      ],
      wall: [
        "NOC",
        "Tutto attivo",
        "1 punto non attivo",
        "Punto"
      ]
    },
    cv_p: "Analista di infrastruttura con pratica in reti, integrazioni con i clienti, gestione degli accessi, cloud e sicurezza. Lavoro dal supporto N2 fino alla causa radice e lascio il percorso documentato e, quando possibile, automatizzato.",
    do_h: "Cosa faccio",
    tl_h: "Strumenti",
    op: "Progetto open source",
    lb: [
      "Problema",
      "Cosa faccio",
      "Decisione",
      "Risultato"
    ],
    ar: {
      seg: {
        h: "Sicurezza",
        g: "Un software con IA vuole i dati fiscali. Approvare?",
        s: "Valuto il rischio prima del rilascio, proteggo i computer e controllo chi accede a cosa.",
        do: [
          [
            "Rischio software",
            "Matrice di 42 voci con pesi: protezione dei dati, uso dei dati da parte dell'IA, MFA, accesso unico, certificazioni e registri."
          ],
          [
            "Accesso protetto",
            "MFA, accesso unico, Accesso Condizionale e permessi in base al ruolo."
          ],
          [
            "Navigazione e accesso remoto",
            "Regole di accesso in Zscaler per utente, gruppo e applicazione."
          ],
          [
            "Protezione dei computer",
            "Cifratura, antivirus, firewall e aggiornamenti."
          ],
          [
            "Dispositivi sconosciuti",
            "Confrontare ciò che è in rete con l'inventario, per trovare ciò che nessuno gestisce."
          ],
          [
            "Password del team",
            "Cassaforte delle password, aperta solo a chi ne ha bisogno."
          ]
        ],
        tl: "Zscaler, Accesso condizionale, MFA, SSO, analisi del rischio, LGPD"
      },
      red: {
        h: "Reti",
        g: "La linea principale è caduta. Quanto manca al ritorno?",
        s: "Tengo in funzione Wi-Fi e linee e voglio sapere del guasto prima del primo ticket.",
        do: [
          [
            "Wi-Fi",
            "Punti di accesso, canali e carico misurato per radio."
          ],
          [
            "Reti separate",
            "VLAN per computer, telefoni, ospiti e stampanti, senza che una veda l'altra."
          ],
          [
            "Linee internet",
            "Test pianificati di passaggio tra principale e riserva, nei due sensi."
          ],
          [
            "Monitoraggio",
            "Pannello in Python e Flask, Grafana e Zabbix, con avviso solo quando la situazione cambia."
          ],
          [
            "Report",
            "Incidenti per settimana e per mese, per mostrare dove la rete cede di più."
          ],
          [
            "Fornitori",
            "Cablaggio, segnale e operatore, con test prima di accettare il lavoro."
          ]
        ],
        tl: "UniFi, Ruijie Cloud, TCP/IP, VLAN, firewall, Grafana, Zabbix, Python, Flask"
      },
      int: {
        h: "Integrazioni",
        g: "401, 404 o porta chiusa? Scopri dove si è fermato.",
        s: "Quando il sistema del cliente non parla con il nostro, trovo dove si è fermato e chi può risolvere.",
        do: [
          [
            "Test a livelli",
            "DNS, rotta, porta, certificato e risposta dell'API, sempre in quest'ordine."
          ],
          [
            "Lettura dell'errore",
            "401 credenziale, 403 permesso, 404 indirizzo, 500 server."
          ],
          [
            "Apertura degli accessi",
            "IP di origine e destinazione, porte, applicazioni e utenti in Zscaler e nel firewall."
          ],
          [
            "Test con l'utente",
            "Confermare con l'account giusto, nella rete giusta, e non solo sul computer di chi ha configurato."
          ],
          [
            "Chiamata con il cliente",
            "Riunione con il team tecnico dall'altra parte, con prove sullo schermo invece di opinioni."
          ],
          [
            "Registro",
            "Cosa è stato chiesto, aperto, provato e approvato, per poter rifare e annullare."
          ]
        ],
        tl: "TCP/IP, DNS, rotte, porte, TLS, firewall, Zscaler, API REST, codici HTTP, PowerShell, curl"
      },
      nuv: {
        h: "Cloud e accessi",
        g: "La persona ha lasciato l'azienda. E il suo accesso?",
        s: "Mi occupo di account, gruppi e computer nel cloud, dall'ingresso all'uscita.",
        do: [
          [
            "Account e gruppi",
            "Entra ID e Google Workspace, con l'account creato una volta e replicato."
          ],
          [
            "Ingresso e uscita",
            "Procedura controllata voce per voce, dalla creazione alla chiusura."
          ],
          [
            "Computer",
            "Windows, macOS e Ubuntu in Intune, con applicazioni rilasciate per gruppo."
          ],
          [
            "Portale delle applicazioni",
            "Ognuno installa solo ciò che il suo gruppo permette, senza aprire ticket."
          ],
          [
            "Automazione",
            "PowerShell e Microsoft Graph al posto della configurazione manuale."
          ],
          [
            "Azure",
            "Macchine virtuali, a livello base."
          ]
        ],
        tl: "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, PowerShell, Azure (base)"
      },
      sup: {
        h: "Supporto",
        g: "La coda è piena. Da dove si comincia?",
        s: "Seguo il ticket dal primo contatto alla causa radice e lascio il percorso scritto per il team.",
        do: [
          [
            "Supporto N1 e N2",
            "In sede e da remoto, fino alla causa radice."
          ],
          [
            "Coda dei ticket",
            "Moduli, categorie e priorità in Zendesk e Jira."
          ],
          [
            "Modifiche pianificate",
            "Richiesta, rischio, approvazione, finestra, test e piano di ritorno."
          ],
          [
            "Documentazione",
            "Manuali e base di conoscenza che un'altra persona riesce a seguire."
          ],
          [
            "Server e backup",
            "Windows, Linux, Active Directory, stampa, inventario e copie di sicurezza."
          ],
          [
            "IA nel lavoro",
            "Bot e pannelli che leggono dati e avvisano, con approvazione umana prima di agire."
          ]
        ],
        tl: "Windows, Windows Server, Linux, macOS, Zendesk, Jira, Confluence, SQL, Git"
      }
    },
    snd_on: "Attiva l’audio",
    snd_off: "Disattiva l’audio"
  }
};
