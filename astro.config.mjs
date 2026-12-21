import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jmmotores.com.br',
  trailingSlash: 'ignore',
  // sem a barra de ferramentas do Astro no navegador (dev)
  devToolbar: { enabled: false },
});
