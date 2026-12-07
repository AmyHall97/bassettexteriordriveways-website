import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Rewrites clean URLs to the real HTML files so Page 2 works in
// `npm run dev` and `npm run preview` (Bolt's preview uses these).
// In production, Cloudflare's html_handling "auto-trailing-slash" does the same job.
const rewrites = {
  '/price-guide': '/price-guide.html',
  '/price-guide/': '/price-guide.html',
  '/guide-price': '/guide-price.html',
  '/guide-price/': '/guide-price.html',
};

function cleanUrlRewrite(req, _res, next) {
  if (req.url) {
    const [path, query] = req.url.split('?');
    const target = rewrites[path];
    if (target) req.url = query ? `${target}?${query}` : target;
  }
  next();
}

const cleanUrls = {
  name: 'clean-url-rewrites',
  configureServer(server) {
    server.middlewares.use(cleanUrlRewrite);
  },
  configurePreviewServer(server) {
    server.middlewares.use(cleanUrlRewrite);
  },
};

export default defineConfig({
  root: '.',
  publicDir: false,
  appType: 'mpa',
  plugins: [cleanUrls],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        priceGuide: resolve(__dirname, 'price-guide.html'),
        guidePrice: resolve(__dirname, 'guide-price.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
});
