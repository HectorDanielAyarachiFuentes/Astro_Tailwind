// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://hectordanielayarachifuentes.github.io',
  base: '/Astro_Tailwind',
  vite: {
    plugins: [tailwindcss()],
  },
});
