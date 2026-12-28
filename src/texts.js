// Textos do site nos quatro idiomas.
export const T = {
  pt: {
    flow: [
      [
        "Conta bloqueada",
        "Sessões encerradas",
        "Grupos e licenças fora",
        "+Conferência no fim"
      ],
      [
        "Equipamentos de rede",
        "API",
        "NOC em Python e Flask",
        "+Tela do time"
      ],
      [
        "Pedido da área",
        "42 itens de risco",
        [
          "-Sem login único",
          "-Sem MFA"
        ],
        "-Reprovado, com lista de correções"
      ],
      [
        "Escritório",
        [
          "-Link principal desligado",
          "+Link reserva assume"
        ],
        "+Internet de volta em cerca de 10 segundos"
      ]
    ],
    figs: [
      "Avisos do bot no Telegram",
      "Tela do painel de rede com um ponto fora do ar",
      "Trecho do script",
      "Tela do portal com chamados inventados",
      "Este site, com o rack montado"
    ],
    cv: "Currículo em PDF",
    demo: "Abrir a demonstração",
    tools: "Ferramentas",
    ct_tools: [
      "Entra ID, PowerShell, Microsoft Graph",
      "Python, Flask, API REST",
      "Matriz de risco, SSO, MFA",
      "Dois links de internet, teste planejado de troca"
    ],
    skip: "Pular para o conteúdo",
    role: "Infraestrutura, acessos e segurança de TI",
    lead: "Cuido dos acessos, da rede e da segurança dos computadores. Antes, fui o único responsável pela TI de uma indústria.",
    hint: "O rack funciona. Puxe um cabo, gire um botão ou aperte o power.",
    dn_h: "Caiu\ntudo.",
    dn_p: "E agora, quem resolve?",
    dn_b: "Chamar o Luigi",
    sim: "Simulação. Nenhum dado real da empresa.",
    menu: "Menu",
    nav: [
      "Casos",
      "Projetos",
      "Experiência",
      "Sobre",
      "Contato"
    ],
    cases: [
      [
        "Contas na entrada e na saída de pessoas",
        "Cada pessoa que entra precisa de conta, grupos e gestor corretos. Cada pessoa que sai não pode deixar acesso aberto.",
        "Documentei a criação de contas no Entra ID com PowerShell e Microsoft Graph e escrevi o roteiro de desligamento.",
        "Revisei o código antes de documentar, procurando falhas de segurança e o que acontece se ele parar no meio.",
        "Um procedimento com conferência item a item, que qualquer pessoa autorizada do time consegue seguir."
      ],
      [
        "O painel que vigia a rede",
        "O time precisava saber que um ponto de Wi-Fi falhou antes de alguém abrir chamado.",
        "Criei um NOC em Python e Flask que lê a API dos equipamentos e mostra pontos de acesso e links.",
        "A sobrecarga é medida por rádio, não por aparelho, para evitar alarme falso. Nenhuma ação na rede roda sem autorização.",
        "O painel fica ligado 24 horas e a falha aparece na tela do time."
      ],
      [
        "Por que reprovei um software com IA",
        "Uma área pediu um sistema em nuvem que teria acesso a dados fiscais da empresa.",
        "Avaliei os 42 itens da matriz de risco e escrevi o parecer.",
        "Não aprovei com ressalvas porque faltavam login único e MFA, e as permissões eram altas demais. Pela política, isso reprova.",
        "Risco quase três vezes acima do teto, software reprovado e uma lista do que o fornecedor precisa corrigir para nova análise."
      ],
      [
        "Desliguei a internet do escritório para testar a reserva",
        "O escritório depende de dois links de internet, e era preciso provar que um assume quando o outro falha.",
        "Desliguei o link principal em um teste planejado com o fornecedor e medi a troca.",
        "Repeti no sentido contrário, porque cada rede do escritório usa um link principal diferente.",
        "A conexão voltou em cerca de 10 segundos. Agora o próprio time sabe repetir o teste."
      ]
    ],
    sk_h: "Ferramentas",
    skills: [
      [
        "Suporte N1 e N2",
        "Windows, Linux, macOS, Windows Server, Zendesk, Jira, Confluence"
      ],
      [
        "Nuvem e acessos",
        "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (máquinas virtuais, básico)"
      ],
      [
        "Segurança",
        "Zscaler, Acesso Condicional, MFA, SSO, análise de risco, LGPD"
      ],
      [
        "Automação",
        "Python, Flask, PowerShell, Shell, APIs REST, SQL, Git"
      ],
      [
        "Monitoramento e redes",
        "NOC, UniFi, Ruijie Cloud, Grafana, Zabbix (em implantação), TCP/IP, firewall, VLAN, conexão com clientes"
      ]
    ],
    pj_h: "Projetos",
    dec: "Decisões técnicas",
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
        "Este portfólio",
        "O rack em 3D foi montado em código, sem modelo pronto. Funciona no celular, em quatro idiomas e com as animações desligadas.",
        "Three.js, JavaScript, CSS",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        [
          "Site e currículos em PDF saem do mesmo arquivo de textos, então nunca ficam diferentes.",
          "Se o aparelho não tem 3D, a página continua completa."
        ]
      ]
    ],
    code: "Ver o código",
    ex_h: "Experiência",
    more: "Ver responsabilidades",
    jobs: [
      [
        "Analista de Infraestrutura Jr",
        "Paytrack, Blumenau",
        "Março de 2026 até hoje",
        "Empresa de software. Atuo no time de infraestrutura, dentro da área de Segurança.",
        [
          [
            "Identidade e acessos",
            "Administração do Entra ID e do Google Workspace: contas, grupos, permissões e MFA, da entrada ao desligamento."
          ],
          [
            "Computadores",
            "Windows, macOS e Ubuntu no Intune, com aplicativos liberados por grupo. Script que acabou com a configuração manual e piloto de entrada dos Macs."
          ],
          [
            "Segurança",
            "Administração do Zscaler, avaliação de risco de software e correção de falhas de criptografia, antivírus e firewall nos notebooks."
          ],
          [
            "Redes",
            "UniFi e Ruijie Cloud no dia a dia: pontos de acesso, VLANs, sobrecarga de Wi-Fi e testes de troca de link."
          ],
          [
            "Monitoramento",
            "NOC criado em Python e Flask, com alertas e relatórios. Cruza os aparelhos da rede com o Intune para achar o que a empresa não gerencia. Zabbix em implantação."
          ],
          [
            "Conexão com clientes",
            "Liberação de IPs, validação de rotas e análise de regras de firewall junto ao time de Integração."
          ],
          [
            "Processos",
            "Manuais, base de conhecimento no Confluence, mudanças planejadas e gestão dos chamados no Zendesk e no Jira."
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
    ct_h: "Contato",
    ct_p: "Procuro vagas de nível pleno em infraestrutura, gestão de acessos, nuvem, segurança e suporte N2. Moro em Blumenau e aceito trabalho remoto, híbrido ou presencial.",
    who: "Analista de infraestrutura na Paytrack, em Blumenau",
    mail: "E-mail",
    light: "Luz da sala",
    tip: {
      cable: "Puxe o cabo",
      light: "Gire: luz da sala",
      spin: "Gire: vira o rack",
      body: "Arraste para virar",
      power: "Desliga tudo",
      drive: "Abre a baia",
      lamp: "Liga e desliga",
      screen: "Derruba um ponto",
      arm: "Cutuque"
    },
    run: {
      sup: [
        "Derrubar o link principal",
        "O cabo laranja sai da porta. Religue antes da reserva.",
        "Sem internet há {} s. Leve o cabo laranja até a porta marcada.",
        "Você religou em {} s. A reserva entraria em cerca de 10 s.",
        "A reserva entrou sozinha em 10 s."
      ],
      acc: [
        "Desligar um usuário",
        "Cada cabo é um acesso da pessoa.",
        "Cortando os acessos…",
        "Nenhum acesso sobrou. Pronto para o próximo."
      ],
      hom: [
        "Avaliar o software",
        "Cada lâmpada é um item da matriz de risco.",
        "Item {} de 42",
        "Reprovado. As duas lâmpadas vermelhas são o login único e o MFA."
      ],
      noc: [
        "Derrubar um ponto de acesso",
        "O ponto que cair fica vermelho na tela do rack.",
        "Um ponto parou de responder…",
        "Alerta na tela do time. O ponto já voltou."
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
      open: "Usar o portal aqui"
    },
    spec: [
      [
        "Procuro",
        "Nível pleno em infraestrutura, acessos, nuvem e segurança"
      ],
      [
        "Formato",
        "Remoto, híbrido ou presencial"
      ],
      [
        "Idiomas",
        "Português, italiano, inglês e espanhol"
      ]
    ]
  },
  en: {
    flow: [
      [
        "Account blocked",
        "Sessions ended",
        "Groups and licences removed",
        "+Final check"
      ],
      [
        "Network equipment",
        "API",
        "NOC in Python and Flask",
        "+The team’s screen"
      ],
      [
        "Department request",
        "42 risk items",
        [
          "-No single sign-on",
          "-No MFA"
        ],
        "-Rejected, with a list of fixes"
      ],
      [
        "Office",
        [
          "-Main link shut down",
          "+Backup link takes over"
        ],
        "+Internet back in about 10 seconds"
      ]
    ],
    figs: [
      "Bot alerts on Telegram",
      "Network dashboard screen with one access point down",
      "Excerpt from the script",
      "Portal screen with made-up tickets",
      "This site, with the rack put together"
    ],
    cv: "Résumé (PDF)",
    demo: "Open the demo",
    tools: "Tools",
    ct_tools: [
      "Entra ID, PowerShell, Microsoft Graph",
      "Python, Flask, REST API",
      "Risk matrix, SSO, MFA",
      "Two internet links, planned failover test"
    ],
    skip: "Skip to content",
    role: "IT infrastructure, access and security",
    lead: "I look after access, the network and computer security. Before that, I was the only person running IT at a manufacturer.",
    hint: "The rack works. Pull a cable, turn a knob or press power.",
    dn_h: "It’s all\ndown.",
    dn_p: "So, who do you call?",
    dn_b: "Call Luigi",
    sim: "Simulation. No real company data.",
    menu: "Menu",
    nav: [
      "Cases",
      "Projects",
      "Experience",
      "About",
      "Contact"
    ],
    cases: [
      [
        "Accounts when people join and leave",
        "Everyone who joins needs the right account, groups and manager. Everyone who leaves must not keep any access.",
        "I documented account creation in Entra ID with PowerShell and Microsoft Graph, and wrote the offboarding steps.",
        "I reviewed the code before documenting it, looking for security gaps and what happens if it stops midway.",
        "A procedure with an item-by-item check that any authorized team member can follow."
      ],
      [
        "The dashboard that watches the network",
        "The team needed to know a Wi-Fi access point had failed before anyone opened a ticket.",
        "I built a NOC in Python and Flask that reads the equipment API and shows access points and links.",
        "Overload is measured per radio, not per device, to avoid false alarms. No network action runs without approval.",
        "The dashboard runs 24 hours a day and failures show up on the team’s screen."
      ],
      [
        "Why I rejected an AI tool",
        "A department asked for a cloud system that would have access to the company’s tax data.",
        "I assessed all 42 items in the risk matrix and wrote the report.",
        "I did not approve it with conditions because it lacked single sign-on and MFA, and asked for excessive permissions. Under the policy, that is a rejection.",
        "Risk almost three times over the limit, software rejected, and a list of what the vendor must fix for a new review."
      ],
      [
        "I shut down the office internet to test the backup",
        "The office relies on two internet links, and we had to prove one takes over when the other fails.",
        "I shut down the main link in a planned test with the vendor and measured the switch.",
        "I repeated it the other way round, because each office network uses a different main link.",
        "The connection came back in about 10 seconds. The team can now run the test itself."
      ]
    ],
    sk_h: "Tools",
    skills: [
      [
        "Tier 1 and 2 support",
        "Windows, Linux, macOS, Windows Server, Zendesk, Jira, Confluence"
      ],
      [
        "Cloud and access",
        "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (virtual machines, basic)"
      ],
      [
        "Security",
        "Zscaler, Conditional Access, MFA, SSO, risk reviews, LGPD"
      ],
      [
        "Automation",
        "Python, Flask, PowerShell, Shell, REST APIs, SQL, Git"
      ],
      [
        "Monitoring and networks",
        "NOC, UniFi, Ruijie Cloud, Grafana, Zabbix (being rolled out), TCP/IP, firewalls, VLANs, client connections"
      ]
    ],
    pj_h: "Projects",
    dec: "Technical decisions",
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
        "This portfolio",
        "The 3D rack was built in code, with no ready-made model. It works on phones, in four languages and with animations turned off.",
        "Three.js, JavaScript, CSS",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        [
          "The site and the PDF résumés come from the same text file, so they never drift apart.",
          "If the device has no 3D, the page is still complete."
        ]
      ]
    ],
    code: "See the code",
    ex_h: "Experience",
    more: "See responsibilities",
    jobs: [
      [
        "Infrastructure Analyst, Junior",
        "Paytrack, Blumenau",
        "March 2026 to present",
        "Software company. I work on the infrastructure team, inside the Security department.",
        [
          [
            "Identity and access",
            "Administration of Entra ID and Google Workspace: accounts, groups, permissions and MFA, from onboarding to offboarding."
          ],
          [
            "Computers",
            "Windows, macOS and Ubuntu in Intune, with apps released by group. A script that ended manual setup, and the pilot that brought Macs in."
          ],
          [
            "Security",
            "Zscaler administration, software risk reviews, and fixes for encryption, antivirus and firewall issues on laptops."
          ],
          [
            "Networks",
            "UniFi and Ruijie Cloud day to day: access points, VLANs, Wi-Fi overload and link failover tests."
          ],
          [
            "Monitoring",
            "A NOC built in Python and Flask, with alerts and reports. It matches network devices against Intune to find the ones the company does not manage. Zabbix is being rolled out."
          ],
          [
            "Client connections",
            "IP allowlisting, route validation and firewall rule analysis with the Integration team."
          ],
          [
            "Process",
            "Manuals, a Confluence knowledge base, planned changes and ticket management in Zendesk and Jira."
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
    ct_h: "Contact",
    ct_p: "I’m looking for mid-level roles in infrastructure, access management, cloud, security and tier 2 support. I live in Blumenau, Brazil, and am open to remote, hybrid or on-site work.",
    who: "Infrastructure analyst at Paytrack, in Blumenau, Brazil",
    mail: "Email",
    light: "Room light",
    tip: {
      cable: "Pull the cable",
      light: "Turn: room light",
      spin: "Turn: spins the rack",
      body: "Drag to turn",
      power: "Shuts it all down",
      drive: "Opens the bay",
      lamp: "On and off",
      screen: "Takes a point down",
      arm: "Give it a poke"
    },
    run: {
      sup: [
        "Take the main link down",
        "The orange cable comes out. Plug it back before the backup kicks in.",
        "No internet for {} s. Bring the orange cable to the marked port.",
        "You reconnected in {} s. The backup would take about 10 s.",
        "The backup took over by itself in 10 s."
      ],
      acc: [
        "Offboard a user",
        "Each cable is one of the person’s accesses.",
        "Cutting access…",
        "No access left. Ready for the next one."
      ],
      hom: [
        "Assess the software",
        "Each lamp is an item in the risk matrix.",
        "Item {} of 42",
        "Rejected. The two red lamps are single sign-on and MFA."
      ],
      noc: [
        "Take an access point down",
        "The point that fails turns red on the rack’s screen.",
        "One access point stopped responding…",
        "Alert on the team’s screen. The point is already back."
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
      open: "Use the portal here"
    },
    spec: [
      [
        "Looking for",
        "Mid-level roles in infrastructure, access, cloud and security"
      ],
      [
        "Work",
        "Remote, hybrid or on-site"
      ],
      [
        "Languages",
        "Portuguese, Italian, English and Spanish"
      ]
    ]
  },
  es: {
    flow: [
      [
        "Cuenta bloqueada",
        "Sesiones cerradas",
        "Grupos y licencias fuera",
        "+Verificación final"
      ],
      [
        "Equipos de red",
        "API",
        "NOC en Python y Flask",
        "+Pantalla del equipo"
      ],
      [
        "Pedido del área",
        "42 puntos de riesgo",
        [
          "-Sin inicio de sesión único",
          "-Sin MFA"
        ],
        "-Rechazado, con lista de correcciones"
      ],
      [
        "Oficina",
        [
          "-Enlace principal apagado",
          "+Entra el enlace de reserva"
        ],
        "+Internet de vuelta en unos 10 segundos"
      ]
    ],
    figs: [
      "Avisos del bot en Telegram",
      "Pantalla del panel de red con un punto caído",
      "Fragmento del script",
      "Pantalla del portal con tickets inventados",
      "Este sitio, con el rack armado"
    ],
    cv: "Currículum en PDF",
    demo: "Abrir la demostración",
    tools: "Herramientas",
    ct_tools: [
      "Entra ID, PowerShell, Microsoft Graph",
      "Python, Flask, API REST",
      "Matriz de riesgo, SSO, MFA",
      "Dos enlaces de internet, prueba planificada de cambio"
    ],
    skip: "Saltar al contenido",
    role: "Infraestructura, accesos y seguridad de TI",
    lead: "Me ocupo de los accesos, la red y la seguridad de los equipos. Antes fui el único responsable de TI en una industria.",
    hint: "El rack funciona. Tira de un cable, gira una perilla o pulsa el botón de encendido.",
    dn_h: "Se cayó\ntodo.",
    dn_p: "¿Y ahora quién lo arregla?",
    dn_b: "Llamar a Luigi",
    sim: "Simulación. Ningún dato real de la empresa.",
    menu: "Menú",
    nav: [
      "Casos",
      "Proyectos",
      "Experiencia",
      "Sobre mí",
      "Contacto"
    ],
    cases: [
      [
        "Cuentas cuando alguien entra o sale",
        "Quien entra necesita la cuenta, los grupos y el responsable correctos. Quien sale no puede conservar ningún acceso.",
        "Documenté la creación de cuentas en Entra ID con PowerShell y Microsoft Graph y escribí los pasos de baja.",
        "Revisé el código antes de documentarlo, buscando fallos de seguridad y qué pasa si se detiene a la mitad.",
        "Un procedimiento con verificación punto por punto que cualquier persona autorizada del equipo puede seguir."
      ],
      [
        "El panel que vigila la red",
        "El equipo necesitaba saber que un punto de Wi-Fi había fallado antes de que alguien abriera un ticket.",
        "Creé un NOC en Python y Flask que lee la API de los equipos y muestra puntos de acceso y enlaces.",
        "La sobrecarga se mide por radio, no por equipo, para evitar falsas alarmas. Ninguna acción en la red se ejecuta sin autorización.",
        "El panel funciona 24 horas y el fallo aparece en la pantalla del equipo."
      ],
      [
        "Por qué rechacé un software con IA",
        "Un área pidió un sistema en la nube que tendría acceso a datos fiscales de la empresa.",
        "Evalué los 42 puntos de la matriz de riesgo y escribí el dictamen.",
        "No lo aprobé con reservas porque faltaban inicio de sesión único y MFA, y pedía permisos excesivos. Según la política, eso es un rechazo.",
        "Riesgo casi tres veces por encima del límite, software rechazado y una lista de lo que el proveedor debe corregir para otra revisión."
      ],
      [
        "Apagué el internet de la oficina para probar el respaldo",
        "La oficina depende de dos enlaces de internet y había que probar que uno responde cuando el otro falla.",
        "Apagué el enlace principal en una prueba planificada con el proveedor y medí el cambio.",
        "Lo repetí en sentido contrario, porque cada red de la oficina usa un enlace principal distinto.",
        "La conexión volvió en unos 10 segundos. El propio equipo ya puede repetir la prueba."
      ]
    ],
    sk_h: "Herramientas",
    skills: [
      [
        "Soporte N1 y N2",
        "Windows, Linux, macOS, Windows Server, Zendesk, Jira, Confluence"
      ],
      [
        "Nube y accesos",
        "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (máquinas virtuales, básico)"
      ],
      [
        "Seguridad",
        "Zscaler, Acceso Condicional, MFA, SSO, análisis de riesgo, LGPD"
      ],
      [
        "Automatización",
        "Python, Flask, PowerShell, Shell, APIs REST, SQL, Git"
      ],
      [
        "Monitoreo y redes",
        "NOC, UniFi, Ruijie Cloud, Grafana, Zabbix (en implantación), TCP/IP, firewall, VLAN, conexión con clientes"
      ]
    ],
    pj_h: "Proyectos",
    dec: "Decisiones técnicas",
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
        "Este portafolio",
        "El rack 3D está hecho con código, sin modelo prefabricado. Funciona en el móvil, en cuatro idiomas y con las animaciones apagadas.",
        "Three.js, JavaScript, CSS",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        [
          "El sitio y los currículums en PDF salen del mismo archivo de textos, así nunca quedan distintos.",
          "Si el dispositivo no tiene 3D, la página sigue completa."
        ]
      ]
    ],
    code: "Ver el código",
    ex_h: "Experiencia",
    more: "Ver responsabilidades",
    jobs: [
      [
        "Analista de Infraestructura Jr",
        "Paytrack, Blumenau",
        "Marzo de 2026 hasta hoy",
        "Empresa de software. Trabajo en el equipo de infraestructura, dentro del área de Seguridad.",
        [
          [
            "Identidad y accesos",
            "Administración de Entra ID y Google Workspace: cuentas, grupos, permisos y MFA, del ingreso a la baja."
          ],
          [
            "Equipos",
            "Windows, macOS y Ubuntu en Intune, con aplicaciones habilitadas por grupo. Script que terminó con la configuración manual y piloto de registro de los Mac."
          ],
          [
            "Seguridad",
            "Administración de Zscaler, análisis de riesgo de software y corrección de fallos de cifrado, antivirus y firewall en portátiles."
          ],
          [
            "Redes",
            "UniFi y Ruijie Cloud en el día a día: puntos de acceso, VLAN, sobrecarga de Wi-Fi y pruebas de cambio de enlace."
          ],
          [
            "Monitoreo",
            "NOC creado en Python y Flask, con alertas e informes. Cruza los equipos de la red con Intune para encontrar los que la empresa no gestiona. Zabbix en implantación."
          ],
          [
            "Conexión con clientes",
            "Habilitación de IPs, validación de rutas y análisis de reglas de firewall con el equipo de Integración."
          ],
          [
            "Procesos",
            "Manuales, base de conocimiento en Confluence, cambios planificados y gestión de tickets en Zendesk y Jira."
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
    ct_h: "Contacto",
    ct_p: "Busco puestos de nivel intermedio en infraestructura, gestión de accesos, nube, seguridad y soporte N2. Vivo en Blumenau, Brasil, y acepto trabajo remoto, híbrido o presencial.",
    who: "Analista de infraestructura en Paytrack, en Blumenau, Brasil",
    mail: "Correo",
    light: "Luz de la sala",
    tip: {
      cable: "Tira del cable",
      light: "Gira: luz de la sala",
      spin: "Gira: mueve el rack",
      body: "Arrastra para girar",
      power: "Apaga todo",
      drive: "Abre la bahía",
      lamp: "Enciende y apaga",
      screen: "Tumba un punto",
      arm: "Tócalo"
    },
    run: {
      sup: [
        "Tumbar el enlace principal",
        "El cable naranja sale del puerto. Conéctalo antes que el respaldo.",
        "Sin internet hace {} s. Lleva el cable naranja al puerto marcado.",
        "Lo conectaste en {} s. El respaldo tardaría unos 10 s.",
        "El respaldo entró solo en 10 s."
      ],
      acc: [
        "Dar de baja a un usuario",
        "Cada cable es un acceso de la persona.",
        "Cortando los accesos…",
        "No quedó ningún acceso. Listo para el próximo."
      ],
      hom: [
        "Evaluar el software",
        "Cada lámpara es un punto de la matriz de riesgo.",
        "Punto {} de 42",
        "Rechazado. Las dos lámparas rojas son el inicio de sesión único y el MFA."
      ],
      noc: [
        "Tumbar un punto de acceso",
        "El punto que caiga se pone rojo en la pantalla del rack.",
        "Un punto dejó de responder…",
        "Alerta en la pantalla del equipo. El punto ya volvió."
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
      open: "Usar el portal aquí"
    },
    spec: [
      [
        "Busco",
        "Nivel intermedio en infraestructura, accesos, nube y seguridad"
      ],
      [
        "Formato",
        "Remoto, híbrido o presencial"
      ],
      [
        "Idiomas",
        "Portugués, italiano, inglés y español"
      ]
    ]
  },
  it: {
    flow: [
      [
        "Account bloccato",
        "Sessioni chiuse",
        "Gruppi e licenze rimossi",
        "+Verifica finale"
      ],
      [
        "Apparati di rete",
        "API",
        "NOC in Python e Flask",
        "+Schermo del team"
      ],
      [
        "Richiesta del reparto",
        "42 voci di rischio",
        [
          "-Senza accesso unico",
          "-Senza MFA"
        ],
        "-Respinto, con elenco di correzioni"
      ],
      [
        "Ufficio",
        [
          "-Collegamento principale spento",
          "+Entra la riserva"
        ],
        "+Internet di nuovo in circa 10 secondi"
      ]
    ],
    figs: [
      "Avvisi del bot su Telegram",
      "Schermata del pannello di rete con un punto fuori servizio",
      "Estratto dello script",
      "Schermata del portale con ticket inventati",
      "Questo sito, con il rack montato"
    ],
    cv: "Curriculum in PDF",
    demo: "Apri la demo",
    tools: "Strumenti",
    ct_tools: [
      "Entra ID, PowerShell, Microsoft Graph",
      "Python, Flask, API REST",
      "Matrice di rischio, SSO, MFA",
      "Due linee internet, test pianificato di passaggio"
    ],
    skip: "Vai al contenuto",
    role: "Infrastruttura, accessi e sicurezza IT",
    lead: "Mi occupo degli accessi, della rete e della sicurezza dei computer. Prima ero l’unico responsabile dell’IT in un’azienda industriale.",
    hint: "Il rack funziona. Tira un cavo, gira una manopola o premi il tasto di accensione.",
    dn_h: "È caduto\ntutto.",
    dn_p: "E adesso, chi lo risolve?",
    dn_b: "Chiama Luigi",
    sim: "Simulazione. Nessun dato reale dell’azienda.",
    menu: "Menu",
    nav: [
      "Casi",
      "Progetti",
      "Esperienza",
      "Su di me",
      "Contatti"
    ],
    cases: [
      [
        "Gli account quando qualcuno entra o esce",
        "Chi entra ha bisogno di account, gruppi e responsabile corretti. Chi esce non deve conservare alcun accesso.",
        "Ho documentato la creazione degli account in Entra ID con PowerShell e Microsoft Graph e scritto i passaggi di uscita.",
        "Ho controllato il codice prima di documentarlo, cercando falle di sicurezza e cosa succede se si ferma a metà.",
        "Una procedura con verifica punto per punto che chiunque sia autorizzato nel team può seguire."
      ],
      [
        "Il pannello che sorveglia la rete",
        "Il team doveva sapere che un punto Wi-Fi si era fermato prima che qualcuno aprisse un ticket.",
        "Ho creato un NOC in Python e Flask che legge l’API degli apparati e mostra punti di accesso e linee.",
        "Il sovraccarico si misura per radio, non per apparato, per evitare falsi allarmi. Nessuna azione sulla rete parte senza autorizzazione.",
        "Il pannello è attivo 24 ore su 24 e il guasto appare sullo schermo del team."
      ],
      [
        "Perché ho bocciato un software con IA",
        "Un reparto ha chiesto un sistema cloud con accesso ai dati fiscali dell’azienda.",
        "Ho valutato le 42 voci della matrice di rischio e scritto il parere.",
        "Non l’ho approvato con riserva perché mancavano accesso unico e MFA e chiedeva permessi eccessivi. Per la policy, questo significa bocciatura.",
        "Rischio quasi tre volte oltre il limite, software bocciato e un elenco di ciò che il fornitore deve correggere per una nuova analisi."
      ],
      [
        "Ho spento internet in ufficio per provare la riserva",
        "L’ufficio dipende da due linee internet e bisognava provare che una subentra quando l’altra si ferma.",
        "Ho spento la linea principale in un test pianificato con il fornitore e misurato il passaggio.",
        "L’ho ripetuto al contrario, perché ogni rete dell’ufficio usa una linea principale diversa.",
        "La connessione è tornata in circa 10 secondi. Ora il team può ripetere il test da solo."
      ]
    ],
    sk_h: "Strumenti",
    skills: [
      [
        "Supporto di 1º e 2º livello",
        "Windows, Linux, macOS, Windows Server, Zendesk, Jira, Confluence"
      ],
      [
        "Cloud e accessi",
        "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (macchine virtuali, base)"
      ],
      [
        "Sicurezza",
        "Zscaler, Accesso condizionale, MFA, SSO, analisi del rischio, LGPD"
      ],
      [
        "Automazione",
        "Python, Flask, PowerShell, Shell, API REST, SQL, Git"
      ],
      [
        "Monitoraggio e reti",
        "NOC, UniFi, Ruijie Cloud, Grafana, Zabbix (in fase di avvio), TCP/IP, firewall, VLAN, connessioni con i clienti"
      ]
    ],
    pj_h: "Progetti",
    dec: "Scelte tecniche",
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
        "Questo portfolio",
        "Il rack 3D è costruito in codice, senza modelli pronti. Funziona su telefono, in quattro lingue e con le animazioni spente.",
        "Three.js, JavaScript, CSS",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        [
          "Sito e curriculum in PDF nascono dallo stesso file di testi, quindi restano sempre uguali.",
          "Se il dispositivo non ha il 3D, la pagina resta completa."
        ]
      ]
    ],
    code: "Vedi il codice",
    ex_h: "Esperienza",
    more: "Vedi responsabilità",
    jobs: [
      [
        "Analista di Infrastruttura Jr",
        "Paytrack, Blumenau",
        "Da marzo 2026 a oggi",
        "Azienda software. Lavoro nel team di infrastruttura, all’interno dell’area Sicurezza.",
        [
          [
            "Identità e accessi",
            "Amministrazione di Entra ID e Google Workspace: account, gruppi, permessi e MFA, dall’ingresso all’uscita."
          ],
          [
            "Computer",
            "Windows, macOS e Ubuntu in Intune, con le app rese disponibili per gruppo. Uno script che ha eliminato la configurazione manuale e il pilota per i Mac."
          ],
          [
            "Sicurezza",
            "Amministrazione di Zscaler, analisi del rischio dei software e correzione di problemi di crittografia, antivirus e firewall sui portatili."
          ],
          [
            "Reti",
            "UniFi e Ruijie Cloud ogni giorno: punti di accesso, VLAN, sovraccarico del Wi-Fi e test di passaggio tra le linee."
          ],
          [
            "Monitoraggio",
            "NOC creato in Python e Flask, con avvisi e report. Confronta i dispositivi in rete con Intune per trovare quelli che l’azienda non gestisce. Zabbix in fase di avvio."
          ],
          [
            "Connessione con i clienti",
            "Abilitazione di IP, verifica delle rotte e analisi delle regole firewall con il team Integrazione."
          ],
          [
            "Processi",
            "Manuali, base di conoscenza in Confluence, modifiche pianificate e gestione dei ticket in Zendesk e Jira."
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
    ct_h: "Contatti",
    ct_p: "Cerco ruoli di livello intermedio in infrastruttura, gestione degli accessi, cloud, sicurezza e supporto di secondo livello. Vivo a Blumenau, in Brasile, e accetto lavoro da remoto, ibrido o in sede.",
    who: "Analista di infrastruttura in Paytrack, a Blumenau, in Brasile",
    mail: "Email",
    light: "Luce della stanza",
    tip: {
      cable: "Tira il cavo",
      light: "Gira: luce della stanza",
      spin: "Gira: ruota il rack",
      body: "Trascina per ruotare",
      power: "Spegne tutto",
      drive: "Apre il cassetto",
      lamp: "Accende e spegne",
      screen: "Spegne un punto",
      arm: "Toccalo"
    },
    run: {
      sup: [
        "Stacca la linea principale",
        "Il cavo arancione esce dalla porta. Ricollegalo prima della riserva.",
        "Senza internet da {} s. Porta il cavo arancione alla porta segnata.",
        "Hai ricollegato in {} s. La riserva ci metterebbe circa 10 s.",
        "La riserva è entrata da sola in 10 s."
      ],
      acc: [
        "Disattiva un utente",
        "Ogni cavo è un accesso della persona.",
        "Sto togliendo gli accessi…",
        "Nessun accesso rimasto. Pronto per il prossimo."
      ],
      hom: [
        "Valuta il software",
        "Ogni lampada è una voce della matrice di rischio.",
        "Voce {} di 42",
        "Bocciato. Le due lampade rosse sono l’accesso unico e l’MFA."
      ],
      noc: [
        "Spegni un access point",
        "Il punto che cade diventa rosso sullo schermo del rack.",
        "Un punto non risponde più…",
        "Allarme sullo schermo del team. Il punto è già tornato."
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
      open: "Usa il portale qui"
    },
    spec: [
      [
        "Cerco",
        "Livello intermedio in infrastruttura, accessi, cloud e sicurezza"
      ],
      [
        "Formula",
        "Da remoto, ibrido o in sede"
      ],
      [
        "Lingue",
        "Portoghese, italiano, inglese e spagnolo"
      ]
    ]
  }
};
