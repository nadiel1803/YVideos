# Biblioteca de Vídeos — Clone estilo Netflix (Demo)

Arquivos incluídos:
- index.html — homepage com banners e carrosséis
- video.html — reprodução individual de vídeo
- admin.html — painel administrativo demo (local, sem backend persistente)
- styles.css — estilos
- app.js — lógica front-end da home
- player.js — lógica da página de vídeo
- admin.js — lógica do painel admin (atualiza memória + download JSON)
- database.json — arquivo com exemplos de vídeos
- database.js — carregador simples do database.json
- firebase.js — placeholder para integrar Firebase
- assets/ — pastas para thumbnails e vídeos (você deve adicionar seus arquivos .mp4 e thumbs aqui)

## Como usar (modo local)
1. Extraia o ZIP.
2. Coloque seus arquivos de vídeo em `assets/videos/` e miniaturas em `assets/thumbnails/`.
3. Abra `index.html` no navegador. (Alguns navegadores bloqueiam fetch de arquivos locais; se isso ocorrer, rode um servidor local: `python -m http.server` na pasta do projeto.)
4. Para persistência real (upload, login), substitua `database.js` por integração com Firebase (veja firebase.js).

## Observações
- Este projeto é uma base simples: para produção você deve usar um backend real, proteção de rotas, transcodificação de vídeo, CDN/Storage para vídeos e autenticação.
- Se quiser, eu já deixo pronto com Firebase (Firestore+Storage+Auth). Diga qual opção prefere.
