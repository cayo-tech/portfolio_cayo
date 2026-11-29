# Portfólio – Cayo Vinicius

## Pastas
- `frontend/` – o site (HTML, CSS, JS e imagens)
  - `index.html`, `css/style.css`, `js/script.js`, `img/`
- `backend/` – o servidor Node.js (rotas, controllers, models, banco e middlewares)

## Como rodar
1. Abra a pasta `portfolio-cayo` no VS Code.
2. No terminal: `cd backend`
3. `npm install`
4. `npm run dev`
5. Abra http://localhost:3000

Dica: para só mexer no visual, abra `frontend/index.html` com a extensão Live Server.

## Publicar no GitHub Pages
1. Envie a pasta inteira para um repositório no GitHub (o `index.html` da raiz e a pasta `frontend` precisam ir junto).
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`. Clique em **Save**.
4. Espere cerca de 1 a 2 minutos. O link aparece no topo da página de Pages, no formato `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

O GitHub Pages mostra só o site (`frontend`). O servidor Node.js (`backend`) não roda lá.
