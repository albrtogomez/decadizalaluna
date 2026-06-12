// Verificación visual del prototipo: recorre la portada y captura cada sección.
// Uso: node scripts/capturar-portada.mjs [urlBase]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const urlBase = process.argv[2] ?? 'http://localhost:4321';
const carpeta = 'capturas';
mkdirSync(carpeta, { recursive: true });

const navegador = await chromium.launch({ channel: 'msedge' });
const errores = [];

const pagina = await navegador.newPage({ viewport: { width: 1440, height: 900 } });
pagina.on('console', (msg) => {
  if (msg.type() === 'error') errores.push(msg.text());
});
pagina.on('pageerror', (error) => errores.push(String(error)));

await pagina.goto(urlBase, { waitUntil: 'networkidle' });
await pagina.waitForTimeout(1800); // entrada del hero

await pagina.screenshot({ path: `${carpeta}/01-hero.png` });

const secciones = [
  ['#rutas', '02-rutas'],
  ['#empieza', '03-empieza'],
  ['#cadiz', '04-cadiz'],
  ['#laura', '05-laura'],
  ['#paradas', '06-paradas'],
  ['#colabora', '07-colabora'],
  ['#redes', '08-redes'],
  ['#pie', '09-pie'],
];

for (const [selector, nombre] of secciones) {
  await pagina.locator(selector).scrollIntoViewIfNeeded();
  await pagina.waitForTimeout(900); // revelados
  await pagina.screenshot({ path: `${carpeta}/${nombre}.png` });
}

// Estado compacto de la cabecera + expansión de panel
await pagina.locator('#rutas').scrollIntoViewIfNeeded();
await pagina.locator('.panel:nth-child(2)').hover();
await pagina.waitForTimeout(800);
await pagina.screenshot({ path: `${carpeta}/10-panel-expandido.png` });

// Página completa
await pagina.screenshot({ path: `${carpeta}/11-completa.png`, fullPage: true });

// Vista móvil
const movil = await navegador.newPage({ viewport: { width: 390, height: 844 } });
await movil.goto(urlBase, { waitUntil: 'networkidle' });
await movil.waitForTimeout(1600);
await movil.screenshot({ path: `${carpeta}/12-movil-hero.png` });
await movil.locator('#nav-conmutador').click();
await movil.waitForTimeout(500);
await movil.screenshot({ path: `${carpeta}/13-movil-nav.png` });

await navegador.close();

if (errores.length) {
  console.log('ERRORES DE CONSOLA:');
  for (const error of errores) console.log(' -', error);
  process.exitCode = 1;
} else {
  console.log('Sin errores de consola. Capturas en', carpeta);
}
