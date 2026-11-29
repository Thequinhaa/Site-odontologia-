# Site — Dra. Yasmim Oliveira (Cirurgiã-Dentista · CRO-PE 22396)

Landing page em HTML, CSS e JavaScript puros (sem framework, sem build).
Basta abrir `index.html` ou publicar a pasta inteira (ex.: Vercel).

## Estrutura

```
Odonto-Yasmim/
├── index.html            página do site (todas as seções)
├── css/styles.css        estilos (cores, layout, animações, versão celular)
├── js/script.js          menu, animações de entrada, carrosséis, antes/depois, botão do WhatsApp arrastável
├── img/                  imagens USADAS no site
│   ├── logo/             logo YO (verde, nude e degradê)
│   ├── favicon/          ícone da aba (muda com tema claro/escuro do navegador)
│   ├── dra/              fotos da Dra. Yasmim
│   ├── casos/            antes/depois e caso de reabilitação
│   ├── tratamentos/      fotos dos cards de tratamentos
│   └── parceiros/        logos FOP/UPE e Soares Sorriso e Saúde (sem fundo)
├── originais/            arquivos de origem (NÃO usados direto no site)
│   ├── instagram/        posts originais baixados do Instagram (com legenda)
│   ├── logos/            logo YO enviada + fotos de perfil originais da FOP/UPE e da Soares
│   ├── unsplash-nao-usadas/  fotos baixadas e não usadas
│   └── site-antigo/      foto e fontes do site anterior
└── README.md
```

## Onde mudar as coisas

| O quê | Onde |
|---|---|
| Número / mensagem do WhatsApp | `index.html`, links com `data-cta` (`https://wa.me/5581997469741?text=...`) |
| Frase do topo | `index.html`, `<h1 class="h1-frase">` |
| Cores (verde, nude, degradê) | `css/styles.css`, bloco `:root` (`--grad` é o degradê verde) |
| Textos dos tratamentos | `index.html`, seção `#tratamentos` |
| Perguntas frequentes | `index.html`, seção `#duvidas` |
| Velocidade dos carrosséis | `css/styles.css`, `.slide-track` (45s) e `.track` (32s) |

Depois de alterar CSS/JS, aumente o número em `?v=41` no `index.html` para os navegadores não usarem a versão antiga em cache.

## Seções

Topo (frase + foto) · Tratamentos (carrossel infinito) · Casos (antes/depois arrastável + Instagram) ·
Sobre mim · Etapas · Onde atendo (Soares Sorriso e Saúde + mapa) · Dúvidas · Chamada final · Rodapé.

## Fontes e créditos

- Fotos da Dra. Yasmim e dos casos: Instagram @dra.yasmimooliveira (legendas removidas por recorte).
- Logos FOP/UPE e Soares Sorriso e Saúde: fotos de perfil dos Instagrams @fop.upe e @soaressorrisoesaude (fundo removido).
- Fotos de tratamentos: Unsplash (licença gratuita Unsplash) — clareamento, limpeza, canal, obturação.
- Fonte: Onest (Google Fonts). Ícone do WhatsApp: Simple Icons.
- Mapa: Google Maps (incorporado).
