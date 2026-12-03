# Siete Mares (HTML + CSS + JS)
Site estático, sem servidor nem dependências. Abra `index.html` com duplo clique.

- `css/style.css` estilos · `js/script.js` lógica · `js/config.js` configuração do formulário · `img/` fotos
- Formulário: em `js/config.js` defina `formEndpoint` (ex.: Formspree) para receber os pedidos por email;
  se ficar vazio, abre o email do cliente pré-preenchido para `email`.
- Não ponha chaves secretas em ficheiros JS: ficam visíveis a quem visita o site.
- Publicar: envie a pasta para qualquer alojamento estático (Netlify, Cloudflare Pages, GitHub Pages).
