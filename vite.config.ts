import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env from the project root (handles .env, .env.local, .env.production, etc.)
  const env = loadEnv(mode, process.cwd(), '');

  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
      open: true,
    },
    plugins: [react()],
    define: {
      // Expose the API key to the app bundle
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: 'dist',
      // Warn when a single chunk exceeds 600 kB (quiz content is large)
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          // Split vendor libs into separate chunk for better caching
          manualChunks: {
            vendor: ['react', 'react-dom'],
            genai: ['@google/genai'],
          },
        },
      },
    },
  };
});

