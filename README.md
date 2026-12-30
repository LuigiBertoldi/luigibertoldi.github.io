# Portfólio de Luigi Bertoldi

**Ver no ar: [luigibertoldi.com.br](https://luigibertoldi.com.br)**

Sou analista de infraestrutura em Blumenau (SC) e trabalho com segurança, redes, integrações, nuvem e suporte. Este site mostra o que faço em cada área, com projetos para testar.

Os cenários são fictícios. O método é o que uso no dia a dia, sem nenhum dado de empresa.

![Corredor de um data center às escuras, com um letreiro de LED vermelho escrito "Caiu tudo."](capa.jpg)

## Como funciona

O site abre no meio de um apagão, dentro de um data center. O mouse vira lanterna e a página pergunta quem resolve. Ao chamar, a luz volta e aparecem as cinco áreas, cada uma com um cenário ou projeto para testar, o que eu faço e as ferramentas.

- **Segurança:** um rack tem 42 posições e a matriz de risco tem 42 itens. As duas que reprovaram ficam vermelhas. Um botão confere, na hora, as proteções do próprio site.
- **Redes:** o corredor apaga, o letreiro conta 10 segundos e a luz passa dos cabos laranja para os azuis.
- **Integrações:** escolha o erro que o cliente relatou (401, 403, 404, porta sem resposta) e veja em que camada a conexão parou.
- **Nuvem:** a porta de vidro fecha quando o acesso de uma pessoa inventada é encerrado.
- **Suporte:** o portal de chamados abre dentro da página.

Os projetos têm uma versão pequena que funciona na própria página, com as mesmas regras do código publicado.

## Decisões

| Decisão | Motivo |
| --- | --- |
| Luz calculada antes, no Blender, em dois estados (branca e emergência) | Parece real e custa quase nada para a placa de vídeo |
| Um módulo de 2,4 m repetido 14 vezes em uma só chamada de desenho | Mais de 700 mil triângulos sem travar |
| Forma do corredor em arquivo próprio, compactado | 580 KB em vez de alguns megabytes |
| Letreiros desenhados ponto a ponto | O texto muda ao vivo e em quatro idiomas |
| A resolução baixa sozinha em aparelho lento | O site continua fluido |
| Sem placa de vídeo, entra uma foto do corredor | Máquina virtual e acesso remoto não travam |
| Nada de CDN, anúncio, cookie ou rastreador | Tudo sai do próprio site, e nada segue quem visita |
| Política de segurança (CSP) que só aceita código do próprio site | Bloqueia script de fora |
| O texto chega antes da fonte, das fotos e do 3D | Dá para ler em conexão ruim |
| Respeita "reduzir movimento" do sistema | Mesmo conteúdo, sem animação |
| Som desligado por padrão | Ninguém leva susto no trabalho |
| O idioma só é guardado se a pessoa escolher | Nada fica no navegador sem necessidade |
| Simulações com dados inventados | Nenhuma informação das empresas é exposta |

## Rodar

```sh
npm install
npm run build
```

O resultado é o `index.html` na raiz e a pasta `assets/`. Os currículos em PDF saem dos mesmos textos, com `npm run cv` (precisa do Chrome instalado).

## Estrutura

```
src/dc.js            corredor: luz, lanterna, reflexo do piso, porta, faíscas e câmera
src/panel.js         letreiros de LED e parede de telas
src/sound.js         sons feitos na hora pelo navegador
src/demos.js         versões dos projetos que rodam na página
src/main.js          rolagem, idiomas, simulações e montagem dos textos
src/texts.js         textos em português, inglês, espanhol e italiano
src/page.html        estrutura
src/style.css        estilos
src/corredor/        forma e luz do corredor, já prontas
scripts/corredor.py  monta e ilumina o corredor no Blender
scripts/empacota.py  junta forma e luz em arquivos pequenos
scripts/build.js     gera o index.html e a pasta assets
privacidade.html      privacidade, termos, uso de IA e licenças, nos quatro idiomas
licencas.txt          textos completos das licenças usadas
scripts/cv.js        gera os currículos em PDF nos quatro idiomas
```

Feito com [Three.js](https://threejs.org) (MIT), [Blender](https://www.blender.org) e a fonte [Archivo](https://github.com/Omnibus-Type/Archivo) (SIL OFL 1.1). Desenvolvido com apoio do Claude.

## In English

I'm an IT infrastructure analyst in Brazil working with security, networks, cloud and support. This site shows what I do in each area, with real cases and projects you can try, in four languages.

## Contato

[LinkedIn](https://www.linkedin.com/in/luigibertoldi) · luigigbertoldi@gmail.com
