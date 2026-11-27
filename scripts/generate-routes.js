import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, '../dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('[generate-routes] dist/index.html not found! Skipping route generation.');
  process.exit(0);
}

const htmlContent = fs.readFileSync(indexHtmlPath, 'utf8');

const routes = [
  'automotivo',
  'abertura-de-veiculos',
  'chaves-codificadas',
  'chave-canivete',
  'chave-presencial',
  'motos',
  'troca-de-fechaduras',
  'fechaduras',
  'santana-de-parnaiba'
];

routes.forEach((route) => {
  const routeDir = path.join(distDir, route);
  if (!fs.existsSync(routeDir)) {
    fs.mkdirSync(routeDir, { recursive: true });
  }
  const targetFile = path.join(routeDir, 'index.html');
  fs.writeFileSync(targetFile, htmlContent, 'utf8');
  console.log(`[generate-routes] Generated physical fallback: ${route}/index.html`);
});

// Also ensure vercel.json is inside dist for direct dist deploys
const rootVercel = path.resolve(__dirname, '../vercel.json');
if (fs.existsSync(rootVercel)) {
  fs.copyFileSync(rootVercel, path.join(distDir, 'vercel.json'));
}

console.log('[generate-routes] All static routes successfully generated!');
