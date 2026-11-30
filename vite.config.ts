import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import compression from 'vite-plugin-compression';
import path from 'path';

const vendorChunk = (id: string): string | undefined => {
  if (!id.includes('node_modules')) return undefined;
  if (/[\\/]node_modules[\\/]@radix-ui[\\/]/.test(id)) return 'radix';
  if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react';
  if (/[\\/]node_modules[\\/]react-router/.test(id)) return 'router';
  if (/[\\/]node_modules[\\/](gsap|@gsap)[\\/]/.test(id)) return 'gsap';
  if (/[\\/]node_modules[\\/]sonner[\\/]/.test(id)) return 'sonner';
  if (/[\\/]node_modules[\\/]lucide-react[\\/]/.test(id)) return 'icons';
  if (/[\\/]node_modules[\\/]axios[\\/]/.test(id)) return 'axios';
  if (/[\\/]node_modules[\\/](dayjs|date-fns)[\\/]/.test(id)) return 'dates';
  if (/[\\/]node_modules[\\/](clsx|tailwind-merge|class-variance-authority)[\\/]/.test(id)) return 'utils';
  if (/[\\/]node_modules[\\/]@fontsource-variable[\\/]/.test(id)) return undefined;
  return undefined;
};

export default defineConfig({
  plugins: [
    react(),
    compression({ algorithm: 'gzip', threshold: 1024 }),
    compression({ algorithm: 'brotliCompress', ext: '.br', threshold: 1024 }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    headers: {
      'Cross-Origin-Resource-Policy': 'same-origin',
    },
  },
  build: {
    outDir: 'build',
    sourcemap: false,
    target: 'es2020',
    chunkSizeWarningLimit: 400,
    rollupOptions: {
      output: {
        manualChunks: vendorChunk,
      },
    },
  },
  css: {
    postcss: './postcss.config.cjs',
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test-setup.js',
    include: ['src/**/*.test.{js,jsx}'],
  },
  define: {
    'process.env': {},
  },
});
