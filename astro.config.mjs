// @ts-check
import { defineConfig } from 'astro/config';

// Publicación estática autocontenida (ADR 0003): cada build genera una copia
// completa de la web pública, independiente de la disponibilidad del CMS.
export default defineConfig({
  output: 'static',
  site: 'https://decadizalaluna.com',
});
