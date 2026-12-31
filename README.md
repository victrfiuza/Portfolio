# Portfólio de Victor Fiuza

Um site, duas versões: a original, feita antes da IA em HTML, CSS e JavaScript, e, por cima dela, a versão com IA. O site abre na versão com IA, e um botão na página troca de uma para a outra.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Conteúdo, usado pelas duas versões |
| `style.css`, `script.js` | Versão original |
| `idiomas.js` | Textos em inglês e espanhol, para as duas versões. O português fica no `index.html` e no `ia.js` |
| `img/icone.svg` | Ícone da aba do navegador |
| `img/cartao.jpg` | Imagem que aparece ao compartilhar o link |
| `img/fundo.jpg` | Fundo da foto, sem o Victor, para a versão com IA mover em camadas |
| `img/recorte.webp` | O Victor e a mesa, sem o fundo, para a mesma cena |
| `ia.css`, `ia.js` | Versão com IA: transição, nome por trás da foto, mundo de blocos, rede de microsserviços, histórias dos empregos, camiseta 3D, corrida |

Sem as linhas que chamam `ia.css` e `ia.js` e o `<script>` do `<head>` no `index.html`, a versão original continua funcionando (o botão de troca fica sem ação).

## Idiomas

O site abre no idioma do navegador. Para mandar um link já em outro idioma, use `?lang=en`, `?lang=es` ou `?lang=pt`. Ao mudar um texto em português, mude também a linha dele no `idiomas.js`.

## Como abrir

Não tem instalação nem build: abra o `index.html` no navegador.
