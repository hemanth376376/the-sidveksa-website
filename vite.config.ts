import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';

export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:3001',
    },
  },
  plugins: [
    react(),
    {
      name: 'virtual-content',
      resolveId(id) {
        if (id === 'virtual:content') return '\0virtual:content';
        if (id === 'virtual:format-overrides') return '\0virtual:format-overrides';
      },
      load(id) {
        if (id === '\0virtual:content') {
          return fs.readFileSync('./src/content/virtual.ts', 'utf8')
            .replace('from "./schemas"', 'from "/src/content/schemas.ts"');
        }
        if (id === '\0virtual:format-overrides') {
          return 'export default {};';
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
