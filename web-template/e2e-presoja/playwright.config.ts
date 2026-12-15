import { defineConfig, devices } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Presoja kakovosti (Naloga 8): testi M4, M10 in M13.
// Zagon iz mape web-template:  npx playwright test -c e2e-presoja
// Aplikacija se zgradi in zažene z "vite preview" (produkcijska gradnja, ne razvojni strežnik),
// ker razvojni strežnik ob izgubi povezave sam ponovno naloži stran in bi popačil test M10.
const HERE = path.dirname(fileURLToPath(import.meta.url));
const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
if (!process.env.PRESOJA_OUT) process.env.PRESOJA_OUT = path.join(HERE, 'rezultati', stamp);
const OUT = process.env.PRESOJA_OUT;

export default defineConfig({
  testDir: HERE,
  testMatch: '**/*.pw.ts', // končnica .pw.ts, da teh testov ne pobere Vitest
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 180_000,
  expect: { timeout: 15_000 },
  reporter: [
    ['list'],
    ['html', { outputFolder: path.join(OUT, 'porocilo-html'), open: 'never' }],
    ['json', { outputFile: path.join(OUT, 'playwright-rezultati.json') }],
  ],
  outputDir: path.join(OUT, 'artefakti'),
  globalTeardown: path.join(HERE, 'povzetek.ts'),
  use: {
    baseURL: 'http://localhost:4173',
    headless: true,
    viewport: { width: 430, height: 900 },
    screenshot: 'on',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 430, height: 900 } } }],
  webServer: {
    command: 'npm run build && npx vite preview --port 4173 --strictPort',
    cwd: path.join(HERE, '..'),
    url: 'http://localhost:4173',
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
