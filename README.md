# Site do LupaNet

Página estática (HTML, CSS e JS puros), sem dependências, sem CDN e sem rastreadores.

## Abrir

Dê dois cliques em `index.html`, ou sirva a pasta:

```
npx serve .
```

## Versão, novidades e download

A página consulta as releases de `Brianlucca/lupanet` no GitHub:

- A versão é a tag da release mais recente (`v1.0.0` vira `1.0.0`).
- As novidades são as linhas do texto da release que começam com `- `. Em `- Título: explicação`, o que vem antes dos dois-pontos vira o título. Sem essas linhas e com tag diferente da versão do `config.js`, o bloco some.
- O botão baixa o `lupanet.apk` da release mais recente. O arquivo precisa ter esse nome.

Se o GitHub não responder ou não houver release, valem os valores de `config.js`.

O tamanho do APK (cerca de 96 MB) está escrito no `index.html`: ajuste quando mudar.

## Contador de downloads

Soma os downloads do `lupanet.apk` em todas as releases (até as 100 mais recentes). Conta downloads, não instalações nem pessoas. Sem release ou sem downloads, o número não aparece.

## Trocar as ilustrações por prints

As telas são desenhadas em HTML e CSS, com dados fictícios. Para usar um print, troque o bloco `<div class="phone">...</div>` por uma imagem:

```html
<img src="assets/telas/inicio.png" alt="Descrição da tela" loading="lazy" width="780" height="1688">
```

Depois tire o aviso "Ilustração com dados fictícios" da legenda.

## Arquivos

- `index.html`: conteúdo
- `styles.css`: tema claro e escuro (mesmas cores do app)
- `app.js`: dados da release e barra de download
- `config.js`: endereços e valores de reserva
- `assets/icon.png`: ícone do app
