import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'standalone-importmap-html',
        enforce: 'pre',
        resolveId(id: string) {
          if (id === 'three') {
            return {
              id: 'https://unpkg.com/three@0.170.0/build/three.module.js',
              external: true,
            };
          }
          if (id.startsWith('three/addons/')) {
            return {
              id: `https://unpkg.com/three@0.170.0/examples/jsm/${id.slice('three/addons/'.length)}`,
              external: true,
            };
          }
          return null;
        },
        configureServer(server) {
          const serveRawHtml = (res: any) => {
            const htmlPath = path.resolve(import.meta.dirname, 'index.html');
            if (!fs.existsSync(htmlPath)) return false;
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(fs.readFileSync(htmlPath, 'utf-8'));
            return true;
          };
          server.middlewares.use((req, res, next) => {
            const rawUrl = req.url || '';
            if (rawUrl.includes('html-proxy') || rawUrl.includes('vite-')) {
              return next();
            }
            const urlPath = rawUrl.split('?')[0];
            if ((urlPath === '/' || urlPath === '/index.html') && serveRawHtml(res)) {
              return;
            }
            next();
          });
          // Post-middleware catches SPA fallback routes so Vite never serves transformed index.html
          return () => {
            server.middlewares.use((req, res, next) => {
              const rawUrl = req.url || '';
              if (
                req.method !== 'GET' ||
                rawUrl.includes('html-proxy') ||
                rawUrl.startsWith('/@') ||
                rawUrl.startsWith('/node_modules')
              ) {
                return next();
              }
              const urlPath = rawUrl.split('?')[0];
              if (path.extname(urlPath) && urlPath !== '/index.html') {
                return next();
              }
              const accept = req.headers.accept || '';
              if (accept && !accept.includes('text/html') && !accept.includes('*/*')) {
                return next();
              }
              if (serveRawHtml(res)) return;
              next();
            });
          };
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const htmlPath = path.resolve(import.meta.dirname, 'index.html');
          if (fs.existsSync(distDir) && fs.existsSync(htmlPath)) {
            fs.copyFileSync(htmlPath, path.resolve(distDir, 'index.html'));
          }
        },
      },
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        // Prevent Vite/Rollup from attempting to bundle CDN importmap modules
        external: [/^three(\/|$)/],
      },
    },
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
