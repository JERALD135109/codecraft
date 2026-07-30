import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

const adminRouteFix = {
  name: 'admin-route-fix',
  configureServer(server: { middlewares: { use: (arg0: (req: any, res: any, next: any) => void) => void } }) {
    server.middlewares.use((req, _res, next) => {
      if (!req.url) {
        next();
        return;
      }

      const url = req.url.split('?')[0];
      if (url === '/admin' || url === '/admin/') {
        req.url = '/admin/index.html';
      }

      next();
    });
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), adminRouteFix],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
