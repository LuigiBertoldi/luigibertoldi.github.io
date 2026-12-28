// Textos do site nos quatro idiomas.
export const T = {
  pt: {
    flow_h: "Como funciona",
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
    figs: ["Avisos do bot no Telegram", "Tela do painel de rede com um ponto fora do ar", "Trecho do script", "Tela do portal com chamados inventados", "A sala escura deste site"],
    lab_h: "A luz apagou.\nO que você faria?",
    lab_p: "Três situações do dia a dia de TI. Escolha e veja como eu decido.",
    play: {
      "n": "Situação {} de 3",
      "nx": "Próxima situação",
      "ag": "Começar de novo",
      "ok": "É assim que eu faço.",
      "no": "Eu faria diferente.",
      "end": "Três de três vistas. Quer conversar sobre as próximas?",
      "q": [
        [
          "Uma pessoa saiu da empresa agora. O que vem primeiro?",
          [
            [
              "Encerrar as sessões",
              "A senha ainda funciona. A pessoa entra de novo em segundos, e as sessões voltam."
            ],
            [
              "Bloquear a conta",
              "Conta bloqueada, sessões encerradas depois. Na ordem contrária, a pessoa entraria de novo."
            ]
          ],
          1
        ],
        [
          "Um ponto de Wi-Fi não respondeu uma vez. Aviso o time?",
          [
            [
              "Avisar na hora",
              "Uma leitura perdida pode ser só uma oscilação. Com alarme falso demais, o time para de olhar."
            ],
            [
              "Esperar três falhas",
              "Três leituras seguidas com falha são uma queda de verdade. Aí o aviso vale a atenção."
            ]
          ],
          1
        ],
        [
          "Desliguei o link principal e a reserva assumiu em 10 segundos. Acabou?",
          [
            [
              "Testar ao contrário",
              "Cada rede do escritório usa um link principal diferente. Só testando os dois lados dá para confiar."
            ],
            [
              "Acabou, funciona",
              "Só metade foi provada. Cada rede do escritório usa um link principal diferente."
            ]
          ],
          0
        ]
      ]
    },
    cv: "Currículo em PDF",
    next: "Próximo caso",
    demo: "Abrir a demonstração",
    tools: "Ferramentas",
    ct_tools: ["Entra ID, PowerShell, Microsoft Graph", "Python, Flask, API REST", "Matriz de risco, SSO, MFA", "Dois links de internet, teste planejado de troca"],
    skip: "Pular para o conteúdo",
    role: "Infraestrutura, acessos e segurança de TI",
    h: "TI segura e sempre no ar.",
    lead: "Desliguei a internet do escritório de propósito para provar que ela volta sozinha. Voltou em cerca de 10 segundos. Também cuido de acessos, avalio o risco de cada software e criei o painel que vigia a rede da Paytrack.",
    cta: "Fale comigo",
    boom: "Ver os casos",
    hint: "Toque no rack para derrubar de novo, ou role para ver os casos.",
    dn_h: "Caiu\ntudo.",
    dn_p: "E agora, quem resolve?",
    dn_b: "Chamar o Luigi",
    rv: "Desligar um usuário",
    rv_ok: "Usuário ativo, com os acessos do cargo.",
    rv_down: "Sessões encerradas. Acessos removidos.",
    rv_back: "Pronto para o próximo usuário.",
    ap: "Derrubar um ponto de acesso",
    ap_ok: "Todos os pontos respondendo.",
    ap_down: "Um ponto parou de responder. Alerta na tela.",
    ap_back: "Ponto de volta. Rede normal.",
    sim: "Simulação. Nenhum dado real da empresa.",
    of: "Caso {} de 4",
    see: "Ver como fiz",
    close: "Fechar",
    menu: "Menu",
    nav: ["Casos", "Projetos", "Experiência", "Sobre", "Contato"],
    lab: ["Situação", "O que fiz", "Por que assim", "Resultado"],
    cases: [
      [
        "Conta criada certa. Acesso cortado no dia.",
        "Cada pessoa que entra precisa de conta, grupos e gestor corretos. Cada pessoa que sai não pode deixar acesso aberto.",
        "Documentei a criação de contas no Entra ID com PowerShell e Microsoft Graph e escrevi o roteiro de desligamento.",
        "Revisei o código antes de documentar, procurando falhas de segurança e o que acontece se ele parar no meio.",
        "Um procedimento com conferência item a item, que qualquer pessoa autorizada do time consegue seguir.",
      ],
      [
        "Um painel próprio para vigiar a rede",
        "O time precisava saber que um ponto de Wi-Fi falhou antes de alguém abrir chamado.",
        "Criei um NOC em Python e Flask que lê a API dos equipamentos e mostra pontos de acesso e links.",
        "A sobrecarga é medida por rádio, não por aparelho, para evitar alarme falso. Nenhuma ação na rede roda sem autorização.",
        "O painel fica ligado 24 horas e a falha aparece na tela do time.",
      ],
      [
        "Um software com IA que não podia entrar",
        "Uma área pediu um sistema em nuvem que teria acesso a dados fiscais da empresa.",
        "Avaliei os 42 itens da matriz de risco e escrevi o parecer.",
        "Não aprovei com ressalvas porque faltavam login único e MFA, e as permissões eram altas demais. Pela política, isso reprova.",
        "Risco quase três vezes acima do teto, software reprovado e uma lista do que o fornecedor precisa corrigir para nova análise.",
      ],
      [
        "A internet caiu. O trabalho não.",
        "O escritório depende de dois links de internet, e era preciso provar que um assume quando o outro falha.",
        "Desliguei o link principal em um teste planejado com o fornecedor e medi a troca.",
        "Repeti no sentido contrário, porque cada rede do escritório usa um link principal diferente.",
        "A conexão voltou em cerca de 10 segundos. Agora o próprio time sabe repetir o teste.",
      ],
    ],
    arm_h: "Bots e IA para o trabalho repetitivo",
    arm_p:
      "Fiz um bot em Python que roda 24 horas, lê APIs em tempo real, manda alertas no Telegram e responde perguntas com IA. Também criei o Dum-E, um protótipo de assistente. O braço em 3D é uma ilustração.",
    arm_t: "Python, APIs REST, Telegram e API do Claude",
    sk_h: "O que eu sei operar",
    sk_p: "Toque em um item para puxar a gaveta.",
    skills: [
      ["Suporte N1 e N2", "Windows, Linux, macOS, Windows Server, Zendesk, Jira, Confluence"],
      ["Nuvem e acessos", "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (máquinas virtuais, básico)"],
      ["Segurança", "Zscaler, Acesso Condicional, MFA, SSO, análise de risco, LGPD"],
      ["Automação", "Python, Flask, PowerShell, Shell, APIs REST, SQL, Git"],
      ["Monitoramento e redes", "NOC, UniFi, Ruijie Cloud, Grafana, Zabbix (em implantação), TCP/IP, firewall, VLAN, conexão com clientes"],
    ],
    pj_h: "Projetos meus",
    dec: "Decisões técnicas",
    pj: [
      [
        "Bot de monitoramento e alertas",
        "Roda 24 horas em um servidor Windows meu. Lê APIs em tempo real, avisa no Telegram e responde perguntas com IA. O código aberto é uma versão genérica.",
        "Python, APIs REST, Telegram, API do Claude",
        "https://github.com/LuigiBertoldi/bot-de-alertas",
        null,
        ["Uma API fora do ar não para as outras.", "O token nunca aparece no erro nem no log.", "Duas regras no mesmo endereço fazem um pedido só, para respeitar o limite da API."],
      ],
      [
        "Painel de rede",
        "Mostra em uma TV se os pontos de Wi-Fi estão no ar ou cheios. A rede é inventada, e dá para derrubar um ponto e ver o aviso.",
        "Python, Flask, testes automáticos",
        "https://github.com/LuigiBertoldi/painel-de-rede",
        null,
        ["Só avisa depois de três leituras com falha, para não dar alarme falso.", "Conta os aparelhos por rádio, porque um ponto pode estar cheio só em uma faixa.", "As regras ficam separadas da rede e são testadas sem equipamento."],
      ],
      [
        "Desligamento de usuário",
        "Bloqueia a conta, encerra as sessões, tira grupos e licenças e confere o resultado. Antes de mudar, mostra o que vai fazer. Testado com dados simulados.",
        "PowerShell, Entra ID, Microsoft Graph",
        "https://github.com/LuigiBertoldi/desligar-usuario-entra",
        null,
        ["Bloqueia antes de encerrar as sessões. Na ordem contrária, a pessoa entraria de novo.", "Lê a conta outra vez no fim, porque um comando sem erro não prova que o acesso saiu.", "Pode rodar de novo sem repetir o que já foi feito."],
      ],
      [
        "Portal de chamados",
        "Organiza chamados de TI com busca, filtros e o mais urgente no topo. Nasceu em uma indústria e foi refeito com dados inventados.",
        "HTML, CSS, JavaScript, testes automáticos",
        "https://github.com/LuigiBertoldi/site-tickets",
        "https://luigibertoldi.github.io/site-tickets/",
        ["O texto do chamado entra como texto puro, então um chamado malicioso não executa código.", "O que está aberto e urgente vem primeiro, não a ordem da planilha."],
      ],
      [
        "Este portfólio",
        "O rack em 3D foi montado em código, sem modelo pronto. Funciona no celular, em quatro idiomas e com as animações desligadas.",
        "Three.js, JavaScript, CSS",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        ["Site e currículos em PDF saem do mesmo arquivo de textos, então nunca ficam diferentes.", "Se o aparelho não tem 3D, a página continua completa."],
      ],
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
            "Administração do Entra ID e do Google Workspace: contas, grupos, permissões e MFA, da entrada ao desligamento.",
          ],
          [
            "Computadores",
            "Windows, macOS e Ubuntu no Intune, com aplicativos liberados por grupo. Script que acabou com a configuração manual e piloto de entrada dos Macs.",
          ],
          [
            "Segurança",
            "Administração do Zscaler, avaliação de risco de software e correção de falhas de criptografia, antivírus e firewall nos notebooks.",
          ],
          ["Redes", "UniFi e Ruijie Cloud no dia a dia: pontos de acesso, VLANs, sobrecarga de Wi-Fi e testes de troca de link."],
          ["Monitoramento", "NOC criado em Python e Flask, com alertas e relatórios. Cruza os aparelhos da rede com o Intune para achar o que a empresa não gerencia. Zabbix em implantação."],
          [
            "Conexão com clientes",
            "Liberação de IPs, validação de rotas e análise de regras de firewall junto ao time de Integração.",
          ],
          [
            "Processos",
            "Manuais, base de conhecimento no Confluence, mudanças planejadas e gestão dos chamados no Zendesk e no Jira.",
          ],
        ],
      ],
      [
        "Analista de Suporte de TI",
        "Sigamaq Industrial, Blumenau",
        "Julho de 2025 a fevereiro de 2026",
        "Indústria. Fui o único responsável por toda a TI da empresa.",
        [
          [
            "Servidores e estações",
            "Administração de máquinas Windows e Linux e acompanhamento das rotinas de backup.",
          ],
          ["Active Directory", "Usuários, grupos, permissões e controle de acesso aos recursos da empresa."],
          ["Suporte N1 e N2", "Atendimento presencial e remoto, com análise de incidentes até a causa raiz."],
          [
            "Automação e ativos",
            "Scripts para tarefas repetidas, gestão de equipamentos, impressão e inventário.",
          ],
        ],
      ],
      [
        "Estagiário de Customer Services",
        "Neogrid, remoto",
        "Novembro de 2024 a julho de 2025",
        "Apoiei as áreas de atendimento, sucesso do cliente e financeiro na gestão de contas. Documentei processos e apontei falhas nos fluxos de trabalho.",
      ],
      [
        "Aprendiz de Atendimento ao Cliente",
        "Sicoob MaxiCrédito",
        "Outubro de 2022 a outubro de 2024",
        "Suporte a cooperados em sistemas e terminais de autoatendimento.",
      ],
      [
        "Assistente Administrativo, Aprendiz",
        "Teka",
        "Janeiro de 2021 a janeiro de 2022",
        "Apoio ao RH e atendimento interno.",
      ],
    ],
    ab_h: "Prazer, Luigi.",
    ab_p: "Moro em Blumenau, curso Ciência da Computação na UniSociesc e sou técnico em Desenvolvimento de Sistemas pelo SENAI. Vivi um ano na Itália. Fora do trabalho, esporte e e-sports: MMA, futebol e CS2.",
    langs: [
      ["Português", "nativo"],
      ["Italiano", "avançado"],
      ["Inglês", "intermediário"],
      ["Espanhol", "básico"],
    ],
    ct_h: "Vamos conversar?",
    ct_p: "Procuro vagas de nível pleno em infraestrutura, gestão de acessos, nuvem, segurança e suporte N2. Moro em Blumenau e aceito trabalho remoto, híbrido ou presencial.",
  },
  en: {
    flow_h: "How it works",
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
    figs: ["Bot alerts on Telegram", "Network dashboard screen with one access point down", "Excerpt from the script", "Portal screen with made-up tickets", "The dark room on this site"],
    lab_h: "Lights out.\nWhat would you do?",
    lab_p: "Three everyday IT situations. Pick an answer and see how I decide.",
    play: {
      "n": "Situation {} of 3",
      "nx": "Next situation",
      "ag": "Start over",
      "ok": "That is what I do.",
      "no": "I would do it differently.",
      "end": "You have seen all three. Shall we talk about the next ones?",
      "q": [
        [
          "Someone has just left the company. What comes first?",
          [
            [
              "End the sessions",
              "The password still works. They sign in again within seconds and the sessions are back."
            ],
            [
              "Block the account",
              "Account blocked, then sessions ended. The other way round, they could sign in again."
            ]
          ],
          1
        ],
        [
          "A Wi-Fi access point missed one reply. Do I alert the team?",
          [
            [
              "Alert right away",
              "One missed reading can be a blip. Too many false alarms and the team stops looking."
            ],
            [
              "Wait for three failures",
              "Three failed readings in a row is a real outage. Then the alert deserves attention."
            ]
          ],
          1
        ],
        [
          "I shut down the main link and the backup took over in 10 seconds. Done?",
          [
            [
              "Test the other way round",
              "Each office network uses a different main link. You can only trust it after testing both sides."
            ],
            [
              "Done, it works",
              "Only half of it is proven. Each office network uses a different main link."
            ]
          ],
          0
        ]
      ]
    },
    cv: "Résumé (PDF)",
    next: "Next case",
    demo: "Open the demo",
    tools: "Tools",
    ct_tools: ["Entra ID, PowerShell, Microsoft Graph", "Python, Flask, REST API", "Risk matrix, SSO, MFA", "Two internet links, planned failover test"],
    skip: "Skip to content",
    role: "IT infrastructure, access and security",
    h: "Secure IT that stays up.",
    lead: "I shut down our office internet on purpose to prove it comes back on its own. It took about 10 seconds. I also manage access, assess the risk of new software and built the dashboard that watches Paytrack’s network.",
    cta: "Get in touch",
    boom: "See the cases",
    hint: "Tap the rack to bring it down again, or scroll to see the cases.",
    dn_h: "It’s all\ndown.",
    dn_p: "So, who do you call?",
    dn_b: "Call Luigi",
    rv: "Offboard a user",
    rv_ok: "User active, with the access their role needs.",
    rv_down: "Sessions closed. Access removed.",
    rv_back: "Ready for the next user.",
    ap: "Take an access point down",
    ap_ok: "Every access point is responding.",
    ap_down: "One access point stopped responding. Alert on screen.",
    ap_back: "Access point is back. Network normal.",
    sim: "Simulation. No real company data.",
    of: "Case {} of 4",
    see: "See how I did it",
    close: "Close",
    menu: "Menu",
    nav: ["Cases", "Projects", "Experience", "About", "Contact"],
    lab: ["Situation", "What I did", "Why this way", "Result"],
    cases: [
      [
        "Accounts set up right. Access cut on time.",
        "Everyone who joins needs the right account, groups and manager. Everyone who leaves must not keep any access.",
        "I documented account creation in Entra ID with PowerShell and Microsoft Graph, and wrote the offboarding steps.",
        "I reviewed the code before documenting it, looking for security gaps and what happens if it stops midway.",
        "A procedure with an item-by-item check that any authorized team member can follow.",
      ],
      [
        "Our own dashboard to watch the network",
        "The team needed to know a Wi-Fi access point had failed before anyone opened a ticket.",
        "I built a NOC in Python and Flask that reads the equipment API and shows access points and links.",
        "Overload is measured per radio, not per device, to avoid false alarms. No network action runs without approval.",
        "The dashboard runs 24 hours a day and failures show up on the team’s screen.",
      ],
      [
        "An AI tool that could not come in",
        "A department asked for a cloud system that would have access to the company’s tax data.",
        "I assessed all 42 items in the risk matrix and wrote the report.",
        "I did not approve it with conditions because it lacked single sign-on and MFA, and asked for excessive permissions. Under the policy, that is a rejection.",
        "Risk almost three times over the limit, software rejected, and a list of what the vendor must fix for a new review.",
      ],
      [
        "The internet dropped. The work did not.",
        "The office relies on two internet links, and we had to prove one takes over when the other fails.",
        "I shut down the main link in a planned test with the vendor and measured the switch.",
        "I repeated it the other way round, because each office network uses a different main link.",
        "The connection came back in about 10 seconds. The team can now run the test itself.",
      ],
    ],
    arm_h: "Bots and AI for repetitive work",
    arm_p:
      "I built a Python bot that runs around the clock, reads APIs in real time, sends Telegram alerts and answers questions with AI. I also made Dum-E, an assistant prototype. The 3D arm is an illustration.",
    arm_t: "Python, REST APIs, Telegram and the Claude API",
    sk_h: "What I can run",
    sk_p: "Tap an item to pull its drawer.",
    skills: [
      ["Tier 1 and 2 support", "Windows, Linux, macOS, Windows Server, Zendesk, Jira, Confluence"],
      ["Cloud and access", "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (virtual machines, basic)"],
      ["Security", "Zscaler, Conditional Access, MFA, SSO, risk reviews, LGPD"],
      ["Automation", "Python, Flask, PowerShell, Shell, REST APIs, SQL, Git"],
      ["Monitoring and networks", "NOC, UniFi, Ruijie Cloud, Grafana, Zabbix (being rolled out), TCP/IP, firewalls, VLANs, client connections"],
    ],
    pj_h: "My own projects",
    dec: "Technical decisions",
    pj: [
      [
        "Monitoring and alert bot",
        "Runs 24 hours a day on my own Windows server. It reads live APIs, sends Telegram alerts and answers questions with AI. The open code is a generic version.",
        "Python, REST APIs, Telegram, Claude API",
        "https://github.com/LuigiBertoldi/bot-de-alertas",
        null,
        ["One API being down does not stop the others.", "The token never shows up in an error or in the log.", "Two rules on the same address make a single request, to respect the API limit."],
      ],
      [
        "Network dashboard",
        "Shows on a TV whether Wi-Fi access points are up or crowded. The network is invented, and you can take a point down to see the alert.",
        "Python, Flask, automated tests",
        "https://github.com/LuigiBertoldi/painel-de-rede",
        null,
        ["It only alerts after three failed readings, to avoid false alarms.", "It counts devices per radio, because a point can be full on just one band.", "The rules are kept apart from the network and tested with no equipment."],
      ],
      [
        "User offboarding",
        "Blocks the account, ends sessions, removes groups and licenses, then checks the result. It shows what it will do before changing anything. Tested with simulated data.",
        "PowerShell, Entra ID, Microsoft Graph",
        "https://github.com/LuigiBertoldi/desligar-usuario-entra",
        null,
        ["It blocks the account before ending the sessions. The other way round, the person could sign in again.", "It reads the account again at the end, because a command with no error does not prove the access is gone.", "It can run again without repeating what is already done."],
      ],
      [
        "Ticket portal",
        "Organizes IT tickets with search, filters and the most urgent on top. It started at a manufacturer and was rebuilt with invented data.",
        "HTML, CSS, JavaScript, automated tests",
        "https://github.com/LuigiBertoldi/site-tickets",
        "https://luigibertoldi.github.io/site-tickets/",
        ["Ticket text goes in as plain text, so a malicious ticket cannot run code.", "Open and urgent tickets come first, not the spreadsheet order."],
      ],
      [
        "This portfolio",
        "The 3D rack was built in code, with no ready-made model. It works on phones, in four languages and with animations turned off.",
        "Three.js, JavaScript, CSS",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        ["The site and the PDF résumés come from the same text file, so they never drift apart.", "If the device has no 3D, the page is still complete."],
      ],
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
            "Administration of Entra ID and Google Workspace: accounts, groups, permissions and MFA, from onboarding to offboarding.",
          ],
          [
            "Computers",
            "Windows, macOS and Ubuntu in Intune, with apps released by group. A script that ended manual setup, and the pilot that brought Macs in.",
          ],
          [
            "Security",
            "Zscaler administration, software risk reviews, and fixes for encryption, antivirus and firewall issues on laptops.",
          ],
          ["Networks", "UniFi and Ruijie Cloud day to day: access points, VLANs, Wi-Fi overload and link failover tests."],
          ["Monitoring", "A NOC built in Python and Flask, with alerts and reports. It matches network devices against Intune to find the ones the company does not manage. Zabbix is being rolled out."],
          [
            "Client connections",
            "IP allowlisting, route validation and firewall rule analysis with the Integration team.",
          ],
          [
            "Process",
            "Manuals, a Confluence knowledge base, planned changes and ticket management in Zendesk and Jira.",
          ],
        ],
      ],
      [
        "IT Support Analyst",
        "Sigamaq Industrial, Blumenau",
        "July 2025 to February 2026",
        "Manufacturer. I was solely responsible for all company IT.",
        [
          [
            "Servers and workstations",
            "Administration of Windows and Linux machines and oversight of backup routines.",
          ],
          ["Active Directory", "Users, groups, permissions and access control for company resources."],
          [
            "Tier 1 and 2 support",
            "On-site and remote support, with incidents analyzed down to the root cause.",
          ],
          [
            "Automation and assets",
            "Scripts for repeated tasks, plus hardware, printing and inventory management.",
          ],
        ],
      ],
      [
        "Customer Services Intern",
        "Neogrid, remote",
        "November 2024 to July 2025",
        "Supported the service, customer success and finance teams with account management. Documented processes and flagged workflow gaps.",
      ],
      [
        "Customer Service Apprentice",
        "Sicoob MaxiCrédito",
        "October 2022 to October 2024",
        "Helped credit union members with systems and self-service terminals.",
      ],
      [
        "Administrative Assistant, Apprentice",
        "Teka",
        "January 2021 to January 2022",
        "Supported HR and internal service.",
      ],
    ],
    ab_h: "Hi, I’m Luigi.",
    ab_p: "I live in Blumenau, study Computer Science at UniSociesc and hold a technical degree in Systems Development from SENAI. I spent a year living in Italy. Off the clock it’s sports and esports: MMA, football and CS2.",
    langs: [
      ["Portuguese", "native"],
      ["Italian", "advanced"],
      ["English", "intermediate"],
      ["Spanish", "basic"],
    ],
    ct_h: "Shall we talk?",
    ct_p: "I’m looking for mid-level roles in infrastructure, access management, cloud, security and tier 2 support. I live in Blumenau, Brazil, and am open to remote, hybrid or on-site work.",
  },
  es: {
    flow_h: "Cómo funciona",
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
    figs: ["Avisos del bot en Telegram", "Pantalla del panel de red con un punto caído", "Fragmento del script", "Pantalla del portal con tickets inventados", "La sala oscura de este sitio"],
    lab_h: "Se apagó la luz.\n¿Qué harías?",
    lab_p: "Tres situaciones del día a día de TI. Elige y mira cómo decido.",
    play: {
      "n": "Situación {} de 3",
      "nx": "Siguiente situación",
      "ag": "Empezar de nuevo",
      "ok": "Así lo hago yo.",
      "no": "Yo lo haría distinto.",
      "end": "Ya viste las tres. ¿Hablamos de las próximas?",
      "q": [
        [
          "Una persona acaba de dejar la empresa. ¿Qué va primero?",
          [
            [
              "Cerrar las sesiones",
              "La contraseña todavía funciona. La persona entra otra vez en segundos y las sesiones vuelven."
            ],
            [
              "Bloquear la cuenta",
              "Cuenta bloqueada y después sesiones cerradas. En el orden contrario, la persona podría entrar otra vez."
            ]
          ],
          1
        ],
        [
          "Un punto de Wi-Fi no respondió una vez. ¿Aviso al equipo?",
          [
            [
              "Avisar enseguida",
              "Una lectura perdida puede ser solo una oscilación. Con demasiadas falsas alarmas, el equipo deja de mirar."
            ],
            [
              "Esperar tres fallos",
              "Tres lecturas seguidas con fallo son una caída de verdad. Ahí el aviso merece atención."
            ]
          ],
          1
        ],
        [
          "Apagué el enlace principal y el de reserva entró en 10 segundos. ¿Listo?",
          [
            [
              "Probar al revés",
              "Cada red de la oficina usa un enlace principal distinto. Solo probando los dos lados se puede confiar."
            ],
            [
              "Listo, funciona",
              "Solo está probada la mitad. Cada red de la oficina usa un enlace principal distinto."
            ]
          ],
          0
        ]
      ]
    },
    cv: "Currículum en PDF",
    next: "Siguiente caso",
    demo: "Abrir la demostración",
    tools: "Herramientas",
    ct_tools: ["Entra ID, PowerShell, Microsoft Graph", "Python, Flask, API REST", "Matriz de riesgo, SSO, MFA", "Dos enlaces de internet, prueba planificada de cambio"],
    skip: "Saltar al contenido",
    role: "Infraestructura, accesos y seguridad de TI",
    h: "TI segura y siempre en marcha.",
    lead: "Apagué el internet de la oficina a propósito para probar que vuelve solo. Tardó unos 10 segundos. También gestiono accesos, evalúo el riesgo de cada software y creé el panel que vigila la red de Paytrack.",
    cta: "Escríbeme",
    boom: "Ver los casos",
    hint: "Toca el rack para tirarlo otra vez, o desliza para ver los casos.",
    dn_h: "Se cayó\ntodo.",
    dn_p: "¿Y ahora quién lo arregla?",
    dn_b: "Llamar a Luigi",
    rv: "Dar de baja a un usuario",
    rv_ok: "Usuario activo, con los accesos de su puesto.",
    rv_down: "Sesiones cerradas. Accesos eliminados.",
    rv_back: "Listo para el próximo usuario.",
    ap: "Tumbar un punto de acceso",
    ap_ok: "Todos los puntos responden.",
    ap_down: "Un punto dejó de responder. Alerta en pantalla.",
    ap_back: "El punto volvió. Red normal.",
    sim: "Simulación. Ningún dato real de la empresa.",
    of: "Caso {} de 4",
    see: "Ver cómo lo hice",
    close: "Cerrar",
    menu: "Menú",
    nav: ["Casos", "Proyectos", "Experiencia", "Sobre mí", "Contacto"],
    lab: ["Situación", "Qué hice", "Por qué así", "Resultado"],
    cases: [
      [
        "Cuenta bien creada. Acceso cortado a tiempo.",
        "Quien entra necesita la cuenta, los grupos y el responsable correctos. Quien sale no puede conservar ningún acceso.",
        "Documenté la creación de cuentas en Entra ID con PowerShell y Microsoft Graph y escribí los pasos de baja.",
        "Revisé el código antes de documentarlo, buscando fallos de seguridad y qué pasa si se detiene a la mitad.",
        "Un procedimiento con verificación punto por punto que cualquier persona autorizada del equipo puede seguir.",
      ],
      [
        "Un panel propio para vigilar la red",
        "El equipo necesitaba saber que un punto de Wi-Fi había fallado antes de que alguien abriera un ticket.",
        "Creé un NOC en Python y Flask que lee la API de los equipos y muestra puntos de acceso y enlaces.",
        "La sobrecarga se mide por radio, no por equipo, para evitar falsas alarmas. Ninguna acción en la red se ejecuta sin autorización.",
        "El panel funciona 24 horas y el fallo aparece en la pantalla del equipo.",
      ],
      [
        "Un software con IA que no podía entrar",
        "Un área pidió un sistema en la nube que tendría acceso a datos fiscales de la empresa.",
        "Evalué los 42 puntos de la matriz de riesgo y escribí el dictamen.",
        "No lo aprobé con reservas porque faltaban inicio de sesión único y MFA, y pedía permisos excesivos. Según la política, eso es un rechazo.",
        "Riesgo casi tres veces por encima del límite, software rechazado y una lista de lo que el proveedor debe corregir para otra revisión.",
      ],
      [
        "Se cayó internet. El trabajo no.",
        "La oficina depende de dos enlaces de internet y había que probar que uno responde cuando el otro falla.",
        "Apagué el enlace principal en una prueba planificada con el proveedor y medí el cambio.",
        "Lo repetí en sentido contrario, porque cada red de la oficina usa un enlace principal distinto.",
        "La conexión volvió en unos 10 segundos. El propio equipo ya puede repetir la prueba.",
      ],
    ],
    arm_h: "Bots e IA para el trabajo repetitivo",
    arm_p:
      "Hice un bot en Python que funciona las 24 horas, lee APIs en tiempo real, envía alertas por Telegram y responde preguntas con IA. También creé Dum-E, un prototipo de asistente. El brazo en 3D es una ilustración.",
    arm_t: "Python, APIs REST, Telegram y API de Claude",
    sk_h: "Lo que sé operar",
    sk_p: "Toca un punto para sacar el cajón.",
    skills: [
      ["Soporte N1 y N2", "Windows, Linux, macOS, Windows Server, Zendesk, Jira, Confluence"],
      ["Nube y accesos", "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (máquinas virtuales, básico)"],
      ["Seguridad", "Zscaler, Acceso Condicional, MFA, SSO, análisis de riesgo, LGPD"],
      ["Automatización", "Python, Flask, PowerShell, Shell, APIs REST, SQL, Git"],
      ["Monitoreo y redes", "NOC, UniFi, Ruijie Cloud, Grafana, Zabbix (en implantación), TCP/IP, firewall, VLAN, conexión con clientes"],
    ],
    pj_h: "Proyectos propios",
    dec: "Decisiones técnicas",
    pj: [
      [
        "Bot de monitoreo y alertas",
        "Funciona 24 horas en un servidor Windows mío. Lee APIs en tiempo real, avisa por Telegram y responde preguntas con IA. El código abierto es una versión genérica.",
        "Python, APIs REST, Telegram, API de Claude",
        "https://github.com/LuigiBertoldi/bot-de-alertas",
        null,
        ["Una API caída no detiene a las demás.", "El token nunca aparece en el error ni en el registro.", "Dos reglas en la misma dirección hacen un solo pedido, para respetar el límite de la API."],
      ],
      [
        "Panel de red",
        "Muestra en una TV si los puntos de Wi-Fi están activos o llenos. La red es inventada, y se puede apagar un punto para ver el aviso.",
        "Python, Flask, pruebas automáticas",
        "https://github.com/LuigiBertoldi/painel-de-rede",
        null,
        ["Solo avisa después de tres lecturas fallidas, para evitar falsas alarmas.", "Cuenta los equipos por radio, porque un punto puede estar lleno en una sola banda.", "Las reglas están separadas de la red y se prueban sin equipos."],
      ],
      [
        "Baja de usuario",
        "Bloquea la cuenta, cierra las sesiones, quita grupos y licencias y comprueba el resultado. Antes de cambiar, muestra lo que hará. Probado con datos simulados.",
        "PowerShell, Entra ID, Microsoft Graph",
        "https://github.com/LuigiBertoldi/desligar-usuario-entra",
        null,
        ["Bloquea antes de cerrar las sesiones. Al revés, la persona podría entrar otra vez.", "Vuelve a leer la cuenta al final, porque un comando sin error no prueba que el acceso se quitó.", "Se puede ejecutar otra vez sin repetir lo ya hecho."],
      ],
      [
        "Portal de tickets",
        "Organiza tickets de TI con búsqueda, filtros y lo más urgente arriba. Nació en una industria y se rehízo con datos inventados.",
        "HTML, CSS, JavaScript, pruebas automáticas",
        "https://github.com/LuigiBertoldi/site-tickets",
        "https://luigibertoldi.github.io/site-tickets/",
        ["El texto del ticket entra como texto plano, así un ticket malicioso no ejecuta código.", "Lo abierto y urgente va primero, no el orden de la planilla."],
      ],
      [
        "Este portafolio",
        "El rack 3D está hecho con código, sin modelo prefabricado. Funciona en el móvil, en cuatro idiomas y con las animaciones apagadas.",
        "Three.js, JavaScript, CSS",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        ["El sitio y los currículums en PDF salen del mismo archivo de textos, así nunca quedan distintos.", "Si el dispositivo no tiene 3D, la página sigue completa."],
      ],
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
            "Administración de Entra ID y Google Workspace: cuentas, grupos, permisos y MFA, del ingreso a la baja.",
          ],
          [
            "Equipos",
            "Windows, macOS y Ubuntu en Intune, con aplicaciones habilitadas por grupo. Script que terminó con la configuración manual y piloto de registro de los Mac.",
          ],
          [
            "Seguridad",
            "Administración de Zscaler, análisis de riesgo de software y corrección de fallos de cifrado, antivirus y firewall en portátiles.",
          ],
          ["Redes", "UniFi y Ruijie Cloud en el día a día: puntos de acceso, VLAN, sobrecarga de Wi-Fi y pruebas de cambio de enlace."],
          ["Monitoreo", "NOC creado en Python y Flask, con alertas e informes. Cruza los equipos de la red con Intune para encontrar los que la empresa no gestiona. Zabbix en implantación."],
          [
            "Conexión con clientes",
            "Habilitación de IPs, validación de rutas y análisis de reglas de firewall con el equipo de Integración.",
          ],
          [
            "Procesos",
            "Manuales, base de conocimiento en Confluence, cambios planificados y gestión de tickets en Zendesk y Jira.",
          ],
        ],
      ],
      [
        "Analista de Soporte de TI",
        "Sigamaq Industrial, Blumenau",
        "Julio de 2025 a febrero de 2026",
        "Industria. Fui el único responsable de toda la TI de la empresa.",
        [
          [
            "Servidores y equipos",
            "Administración de máquinas Windows y Linux y seguimiento de las copias de seguridad.",
          ],
          [
            "Active Directory",
            "Usuarios, grupos, permisos y control de acceso a los recursos de la empresa.",
          ],
          [
            "Soporte N1 y N2",
            "Atención presencial y remota, con análisis de incidentes hasta la causa raíz.",
          ],
          [
            "Automatización y activos",
            "Scripts para tareas repetidas, gestión de equipos, impresión e inventario.",
          ],
        ],
      ],
      [
        "Pasante de Customer Services",
        "Neogrid, remoto",
        "Noviembre de 2024 a julio de 2025",
        "Apoyé a atención, éxito del cliente y finanzas en la gestión de cuentas. Documenté procesos y señalé fallos en los flujos de trabajo.",
      ],
      [
        "Aprendiz de Atención al Cliente",
        "Sicoob MaxiCrédito",
        "Octubre de 2022 a octubre de 2024",
        "Ayuda a socios de la cooperativa con sistemas y terminales de autoservicio.",
      ],
      [
        "Asistente Administrativo, Aprendiz",
        "Teka",
        "Enero de 2021 a enero de 2022",
        "Apoyo a RR. HH. y atención interna.",
      ],
    ],
    ab_h: "Mucho gusto, Luigi.",
    ab_p: "Vivo en Blumenau, estudio Ciencias de la Computación en UniSociesc y soy técnico en Desarrollo de Sistemas por el SENAI. Viví un año en Italia. Fuera del trabajo, deporte y e-sports: MMA, fútbol y CS2.",
    langs: [
      ["Portugués", "nativo"],
      ["Italiano", "avanzado"],
      ["Inglés", "intermedio"],
      ["Español", "básico"],
    ],
    ct_h: "¿Hablamos?",
    ct_p: "Busco puestos de nivel intermedio en infraestructura, gestión de accesos, nube, seguridad y soporte N2. Vivo en Blumenau, Brasil, y acepto trabajo remoto, híbrido o presencial.",
  },
  it: {
    flow_h: "Come funziona",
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
    figs: ["Avvisi del bot su Telegram", "Schermata del pannello di rete con un punto fuori servizio", "Estratto dello script", "Schermata del portale con ticket inventati", "La stanza buia di questo sito"],
    lab_h: "Si è spenta la luce.\nTu cosa faresti?",
    lab_p: "Tre situazioni di tutti i giorni nell’IT. Scegli e guarda come decido.",
    play: {
      "n": "Situazione {} di 3",
      "nx": "Prossima situazione",
      "ag": "Ricomincia",
      "ok": "Io faccio così.",
      "no": "Io farei diversamente.",
      "end": "Le hai viste tutte e tre. Parliamo delle prossime?",
      "q": [
        [
          "Una persona ha appena lasciato l’azienda. Cosa viene prima?",
          [
            [
              "Chiudere le sessioni",
              "La password funziona ancora. La persona rientra in pochi secondi e le sessioni tornano."
            ],
            [
              "Bloccare l’account",
              "Account bloccato e poi sessioni chiuse. Nell’ordine contrario, la persona potrebbe rientrare."
            ]
          ],
          1
        ],
        [
          "Un punto Wi-Fi non ha risposto una volta. Avviso il team?",
          [
            [
              "Avvisare subito",
              "Una lettura persa può essere solo un’oscillazione. Con troppi falsi allarmi, il team smette di guardare."
            ],
            [
              "Aspettare tre errori",
              "Tre letture fallite di seguito sono un guasto vero. A quel punto l’avviso merita attenzione."
            ]
          ],
          1
        ],
        [
          "Ho spento il collegamento principale e la riserva è entrata in 10 secondi. Finito?",
          [
            [
              "Provare al contrario",
              "Ogni rete dell’ufficio usa un collegamento principale diverso. Ci si può fidare solo dopo aver provato i due lati."
            ],
            [
              "Finito, funziona",
              "È provata solo metà. Ogni rete dell’ufficio usa un collegamento principale diverso."
            ]
          ],
          0
        ]
      ]
    },
    cv: "Curriculum in PDF",
    next: "Prossimo caso",
    demo: "Apri la demo",
    tools: "Strumenti",
    ct_tools: ["Entra ID, PowerShell, Microsoft Graph", "Python, Flask, API REST", "Matrice di rischio, SSO, MFA", "Due linee internet, test pianificato di passaggio"],
    skip: "Vai al contenuto",
    role: "Infrastruttura, accessi e sicurezza IT",
    h: "IT sicura e sempre attiva.",
    lead: "Ho spento internet in ufficio di proposito per provare che torna da solo. Ci ha messo circa 10 secondi. Gestisco anche gli accessi, valuto il rischio di ogni software e ho creato il pannello che sorveglia la rete di Paytrack.",
    cta: "Scrivimi",
    boom: "Vedi i casi",
    hint: "Tocca il rack per farlo cadere di nuovo, o scorri per vedere i casi.",
    dn_h: "È caduto\ntutto.",
    dn_p: "E adesso, chi lo risolve?",
    dn_b: "Chiama Luigi",
    rv: "Disattiva un utente",
    rv_ok: "Utente attivo, con gli accessi del suo ruolo.",
    rv_down: "Sessioni chiuse. Accessi rimossi.",
    rv_back: "Pronto per il prossimo utente.",
    ap: "Spegni un access point",
    ap_ok: "Tutti i punti rispondono.",
    ap_down: "Un punto non risponde più. Allarme sullo schermo.",
    ap_back: "Punto ripristinato. Rete normale.",
    sim: "Simulazione. Nessun dato reale dell’azienda.",
    of: "Caso {} di 4",
    see: "Vedi come ho fatto",
    close: "Chiudi",
    menu: "Menu",
    nav: ["Casi", "Progetti", "Esperienza", "Su di me", "Contatti"],
    lab: ["Situazione", "Cosa ho fatto", "Perché così", "Risultato"],
    cases: [
      [
        "Account creato bene. Accesso chiuso in tempo.",
        "Chi entra ha bisogno di account, gruppi e responsabile corretti. Chi esce non deve conservare alcun accesso.",
        "Ho documentato la creazione degli account in Entra ID con PowerShell e Microsoft Graph e scritto i passaggi di uscita.",
        "Ho controllato il codice prima di documentarlo, cercando falle di sicurezza e cosa succede se si ferma a metà.",
        "Una procedura con verifica punto per punto che chiunque sia autorizzato nel team può seguire.",
      ],
      [
        "Un pannello nostro per sorvegliare la rete",
        "Il team doveva sapere che un punto Wi-Fi si era fermato prima che qualcuno aprisse un ticket.",
        "Ho creato un NOC in Python e Flask che legge l’API degli apparati e mostra punti di accesso e linee.",
        "Il sovraccarico si misura per radio, non per apparato, per evitare falsi allarmi. Nessuna azione sulla rete parte senza autorizzazione.",
        "Il pannello è attivo 24 ore su 24 e il guasto appare sullo schermo del team.",
      ],
      [
        "Un software con IA che non poteva entrare",
        "Un reparto ha chiesto un sistema cloud con accesso ai dati fiscali dell’azienda.",
        "Ho valutato le 42 voci della matrice di rischio e scritto il parere.",
        "Non l’ho approvato con riserva perché mancavano accesso unico e MFA e chiedeva permessi eccessivi. Per la policy, questo significa bocciatura.",
        "Rischio quasi tre volte oltre il limite, software bocciato e un elenco di ciò che il fornitore deve correggere per una nuova analisi.",
      ],
      [
        "Internet è caduto. Il lavoro no.",
        "L’ufficio dipende da due linee internet e bisognava provare che una subentra quando l’altra si ferma.",
        "Ho spento la linea principale in un test pianificato con il fornitore e misurato il passaggio.",
        "L’ho ripetuto al contrario, perché ogni rete dell’ufficio usa una linea principale diversa.",
        "La connessione è tornata in circa 10 secondi. Ora il team può ripetere il test da solo.",
      ],
    ],
    arm_h: "Bot e IA per il lavoro ripetitivo",
    arm_p:
      "Ho creato un bot in Python attivo 24 ore su 24: legge API in tempo reale, manda avvisi su Telegram e risponde alle domande con l’IA. Ho creato anche Dum-E, un prototipo di assistente. Il braccio in 3D è un’illustrazione.",
    arm_t: "Python, API REST, Telegram e API di Claude",
    sk_h: "Cosa so gestire",
    sk_p: "Tocca una voce per aprire il cassetto.",
    skills: [
      ["Supporto di 1º e 2º livello", "Windows, Linux, macOS, Windows Server, Zendesk, Jira, Confluence"],
      ["Cloud e accessi", "Entra ID, Intune, Microsoft 365, Google Workspace, Active Directory, Microsoft Graph, Azure (macchine virtuali, base)"],
      ["Sicurezza", "Zscaler, Accesso condizionale, MFA, SSO, analisi del rischio, LGPD"],
      ["Automazione", "Python, Flask, PowerShell, Shell, API REST, SQL, Git"],
      ["Monitoraggio e reti", "NOC, UniFi, Ruijie Cloud, Grafana, Zabbix (in fase di avvio), TCP/IP, firewall, VLAN, connessioni con i clienti"],
    ],
    pj_h: "Progetti miei",
    dec: "Scelte tecniche",
    pj: [
      [
        "Bot di monitoraggio e avvisi",
        "Attivo 24 ore su 24 su un mio server Windows. Legge API in tempo reale, avvisa su Telegram e risponde alle domande con l’IA. Il codice aperto è una versione generica.",
        "Python, API REST, Telegram, API di Claude",
        "https://github.com/LuigiBertoldi/bot-de-alertas",
        null,
        ["Se un’API non risponde, le altre continuano.", "Il token non compare mai negli errori né nel log.", "Due regole sullo stesso indirizzo fanno una sola richiesta, per rispettare il limite dell’API."],
      ],
      [
        "Pannello di rete",
        "Mostra su una TV se i punti Wi-Fi sono attivi o pieni. La rete è inventata, e si può spegnere un punto per vedere l’avviso.",
        "Python, Flask, test automatici",
        "https://github.com/LuigiBertoldi/painel-de-rede",
        null,
        ["Avvisa solo dopo tre letture fallite, per evitare falsi allarmi.", "Conta i dispositivi per radio, perché un punto può essere pieno su una sola banda.", "Le regole sono separate dalla rete e si testano senza apparati."],
      ],
      [
        "Disattivazione utente",
        "Blocca l’account, chiude le sessioni, toglie gruppi e licenze e controlla il risultato. Prima di cambiare, mostra cosa farà. Testato con dati simulati.",
        "PowerShell, Entra ID, Microsoft Graph",
        "https://github.com/LuigiBertoldi/desligar-usuario-entra",
        null,
        ["Blocca l’account prima di chiudere le sessioni. Al contrario, la persona potrebbe rientrare.", "Alla fine rilegge l’account, perché un comando senza errori non prova che l’accesso sia stato tolto.", "Si può eseguire di nuovo senza ripetere ciò che è già fatto."],
      ],
      [
        "Portale dei ticket",
        "Organizza i ticket IT con ricerca, filtri e i più urgenti in alto. È nato in un’industria ed è stato rifatto con dati inventati.",
        "HTML, CSS, JavaScript, test automatici",
        "https://github.com/LuigiBertoldi/site-tickets",
        "https://luigibertoldi.github.io/site-tickets/",
        ["Il testo del ticket entra come testo semplice, così un ticket malevolo non esegue codice.", "Prima ciò che è aperto e urgente, non l’ordine del foglio."],
      ],
      [
        "Questo portfolio",
        "Il rack 3D è costruito in codice, senza modelli pronti. Funziona su telefono, in quattro lingue e con le animazioni spente.",
        "Three.js, JavaScript, CSS",
        "https://github.com/LuigiBertoldi/luigibertoldi.github.io",
        null,
        ["Sito e curriculum in PDF nascono dallo stesso file di testi, quindi restano sempre uguali.", "Se il dispositivo non ha il 3D, la pagina resta completa."],
      ],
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
            "Amministrazione di Entra ID e Google Workspace: account, gruppi, permessi e MFA, dall’ingresso all’uscita.",
          ],
          [
            "Computer",
            "Windows, macOS e Ubuntu in Intune, con le app rese disponibili per gruppo. Uno script che ha eliminato la configurazione manuale e il pilota per i Mac.",
          ],
          [
            "Sicurezza",
            "Amministrazione di Zscaler, analisi del rischio dei software e correzione di problemi di crittografia, antivirus e firewall sui portatili.",
          ],
          ["Reti", "UniFi e Ruijie Cloud ogni giorno: punti di accesso, VLAN, sovraccarico del Wi-Fi e test di passaggio tra le linee."],
          ["Monitoraggio", "NOC creato in Python e Flask, con avvisi e report. Confronta i dispositivi in rete con Intune per trovare quelli che l’azienda non gestisce. Zabbix in fase di avvio."],
          [
            "Connessione con i clienti",
            "Abilitazione di IP, verifica delle rotte e analisi delle regole firewall con il team Integrazione.",
          ],
          [
            "Processi",
            "Manuali, base di conoscenza in Confluence, modifiche pianificate e gestione dei ticket in Zendesk e Jira.",
          ],
        ],
      ],
      [
        "Analista di Supporto IT",
        "Sigamaq Industrial, Blumenau",
        "Da luglio 2025 a febbraio 2026",
        "Industria. Ero l’unico responsabile di tutta l’IT aziendale.",
        [
          ["Server e postazioni", "Amministrazione di macchine Windows e Linux e controllo dei backup."],
          ["Active Directory", "Utenti, gruppi, permessi e controllo degli accessi alle risorse aziendali."],
          [
            "Supporto di 1º e 2º livello",
            "Assistenza in sede e da remoto, con analisi degli incidenti fino alla causa.",
          ],
          [
            "Automazione e risorse",
            "Script per attività ripetute, gestione di hardware, stampa e inventario.",
          ],
        ],
      ],
      [
        "Stagista in Customer Services",
        "Neogrid, da remoto",
        "Da novembre 2024 a luglio 2025",
        "Ho supportato assistenza, successo del cliente e finanza nella gestione dei clienti. Ho documentato i processi e segnalato problemi nei flussi di lavoro.",
      ],
      [
        "Apprendista in Assistenza Clienti",
        "Sicoob MaxiCrédito",
        "Da ottobre 2022 a ottobre 2024",
        "Aiuto ai soci della cooperativa con sistemi e terminali self-service.",
      ],
      [
        "Assistente Amministrativo, Apprendista",
        "Teka",
        "Da gennaio 2021 a gennaio 2022",
        "Supporto alle risorse umane e assistenza interna.",
      ],
    ],
    ab_h: "Piacere, Luigi.",
    ab_p: "Vivo a Blumenau, studio Informatica alla UniSociesc e ho un diploma tecnico in Sviluppo di Sistemi del SENAI. Ho vissuto un anno in Italia. Fuori dal lavoro, sport ed e-sport: MMA, calcio e CS2.",
    langs: [
      ["Portoghese", "madrelingua"],
      ["Italiano", "avanzato"],
      ["Inglese", "intermedio"],
      ["Spagnolo", "base"],
    ],
    ct_h: "Ne parliamo?",
    ct_p: "Cerco ruoli di livello intermedio in infrastruttura, gestione degli accessi, cloud, sicurezza e supporto di secondo livello. Vivo a Blumenau, in Brasile, e accetto lavoro da remoto, ibrido o in sede.",
  },
};
