import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        // Spécifier le point d'entrée absolu pour éviter toute ambiguïté
        main_window: path.resolve(__dirname, 'src/renderer/main_window/index.html'),
      },
    },
  },
});
