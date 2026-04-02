import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 5000,
        host: '0.0.0.0',
        allowedHosts: true,
        proxy: {
          '/api/posts': {
            target: 'https://s9zv1vnvqw.wpdns.site/wp-json/wp/v2',
            changeOrigin: true,
            rewrite: (path: string) => {
              const match = path.match(/^\/api\/posts\/(.+)/);
              if (match) {
                return `/posts?slug=${match[1]}&_embed`;
              }
              const urlParams = path.includes('?') ? path.split('?')[1] : '';
              return `/posts?_embed${urlParams ? '&' + urlParams : ''}`;
            },
            secure: true
          }
        }
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        rollupOptions: {
          output: {
            manualChunks: {
              'vendor-react': ['react', 'react-dom', 'react-router-dom'],
              'vendor-motion': ['framer-motion'],
              'vendor-icons': ['lucide-react'],
            }
          }
        }
      }
    };
});
