# Portfólio de Luigi Bertoldi

**Ver no ar: [luigibertoldi.com.br](https://luigibertoldi.com.br)**

Sou analista de infraestrutura em Blumenau (SC) e trabalho com gestão de acessos, segurança, monitoramento e automação. Este site mostra quatro casos reais do meu trabalho.

![Abertura do site: um rack em 3D desmontado sobre fundo vermelho, com o texto "Caiu tudo."](og.jpg)

## Como funciona

O site abre com uma queda: o rack explode e a página pergunta quem resolve. Ao chamar, tudo volta para o lugar. O rack funciona: dá para puxar os cabos, girar os botões, abrir as baias, apagar a luz da sala e desligar tudo no power. Cada caso roda no rack ao apertar um botão, e os projetos têm uma versão pequena que funciona na própria página, com as mesmas regras do código publicado.

## Decisões

| Decisão | Motivo |
| --- | --- |
| Rack montado em código, sem modelo pronto | Cada peça se move sozinha e o arquivo fica pequeno |
| Nada de CDN: tudo sai do próprio site | Abre mesmo em rede corporativa que bloqueia domínios externos |
| O texto chega antes da fonte, das fotos e do 3D | Dá para ler em conexão ruim, sem esperar |
| Sem placa de vídeo, o 3D roda leve e com poucos quadros | Máquina virtual e acesso remoto não travam |
| Quatro idiomas em um só arquivo de textos | O texto muda sem tocar no código |
| Respeita "reduzir movimento" do sistema | Quem tem sensibilidade vê o site parado, com o mesmo conteúdo |
| Abre no idioma do navegador | Recrutador de fora já lê em inglês, espanhol ou italiano |
| Texto escrito também no HTML | Buscador e leitor sem JavaScript encontram o conteúdo |
| O 3D para de desenhar quando está coberto | Economiza bateria no celular |
| A resolução do 3D baixa sozinha em aparelho lento | O site continua fluido em vez de travar |
| Materiais, reflexos e telas desenhados em código | Nenhuma imagem pesada para baixar |
| Uma cor de fundo e o texto do caso inteiro na página | Quem recruta lê sem abrir janela nem clicar |
| Cabos com física própria, sem biblioteca | Balançam e encaixam na porta sem pesar o arquivo |
| Tudo que se arrasta também funciona com um toque ou botão | Celular e teclado fazem o mesmo que o mouse |
| Simulações com dados inventados | Nenhuma informação das empresas é exposta |

## Rodar

```sh
npm install
npm run build
```

O resultado é o `index.html` na raiz e a pasta `assets/`. Os currículos em PDF saem dos mesmos textos, com `npm run cv` (precisa do Chrome instalado).

## Estrutura

```
src/scene.js    cena 3D: rack, gavetas, braço, explosão e câmera
src/cables.js   cabos que dá para puxar e religar
src/demos.js    versões dos projetos que rodam na página
src/look.js     materiais, luz de estúdio e texturas
src/main.js     rolagem, idiomas e montagem dos textos
src/texts.js    textos em português, inglês, espanhol e italiano
src/page.html   estrutura
src/style.css   estilos
src/fig/        telas reais dos projetos
scripts/build.js  gera o index.html e a pasta assets
scripts/cv.js     gera os currículos em PDF nos quatro idiomas
```

Feito com [Three.js](https://threejs.org) (MIT) e as fontes [Archivo](https://github.com/Omnibus-Type/Archivo) e [IBM Plex Mono](https://github.com/IBM/plex) (SIL OFL 1.1). Desenvolvido com apoio do Claude.

## In English

I'm an IT infrastructure analyst in Brazil working with access management, security, monitoring and automation. This site shows four real cases from my work, in four languages.

## Contato

[LinkedIn](https://www.linkedin.com/in/luigibertoldi) · luigigbertoldi@gmail.com
