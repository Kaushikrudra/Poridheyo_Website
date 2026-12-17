import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Serves and copies root-level `logo.png` (if present in the project root)
 * at `/logo.png` without modifying or duplicating the original asset.
 */
function serveRootLogoPlugin(): Plugin {
  const rootLogoPath = path.resolve(__dirname, 'logo.png');

  return {
    name: 'serve-root-logo',
    configureServer(server) {
      server.middlewares.use('/logo.png', (req, res, next) => {
        if (req.method === 'GET' && fs.existsSync(rootLogoPath)) {
          res.setHeader('Content-Type', 'image/png');
          fs.createReadStream(rootLogoPath).pipe(res);
          return;
        }
        next();
      });
    },
    closeBundle() {
      const distLogoPath = path.resolve(__dirname, 'dist', 'logo.png');
      if (fs.existsSync(rootLogoPath) && fs.existsSync(path.dirname(distLogoPath))) {
        fs.copyFileSync(rootLogoPath, distLogoPath);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), serveRootLogoPlugin()],
});
