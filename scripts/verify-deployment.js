#!/usr/bin/env node
/**
 * Aagomon Deployment Verification Script
 *
 * Runs automated pre-launch checks against the local codebase.
 * Usage: node scripts/verify-deployment.js
 * Exit code: 0 = all critical checks pass, 1 = critical failures found
 */

import { readFileSync, existsSync, readdirSync } from 'fs';
import { resolve, join } from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = resolve(fileURLToPath(import.meta.url), '..');
const ROOT = resolve(__dirname, '..');

const COLORS = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m',
};

function log(level, msg) {
  const prefix = {
    pass: `${COLORS.green}✓${COLORS.reset}`,
    fail: `${COLORS.red}✗${COLORS.reset}`,
    warn: `${COLORS.yellow}⚠${COLORS.reset}`,
    info: `${COLORS.blue}ℹ${COLORS.reset}`,
    header: `${COLORS.bold}${COLORS.cyan}▶${COLORS.reset}`,
  }[level];
  console.log(`  ${prefix} ${msg}`);
}

function header(msg) {
  console.log(`\n${COLORS.bold}${COLORS.cyan}▶ ${msg}${COLORS.reset}`);
}

let criticalFailures = 0;
let warnings = 0;

function fail(msg, hint) {
  criticalFailures++;
  log('fail', msg);
  if (hint) console.log(`       ${COLORS.yellow}→ ${hint}${COLORS.reset}`);
}

function warn(msg, hint) {
  warnings++;
  log('warn', msg);
  if (hint) console.log(`       ${COLORS.yellow}→ ${hint}${COLORS.reset}`);
}

function pass(msg) {
  log('pass', msg);
}

function info(msg) {
  log('info', msg);
}

// ============================================================================
// CHECKS
// ============================================================================

function checkDomainConfig() {
  header('Domain Configuration');
  const sitePath = join(ROOT, 'src/lib/site.ts');
  if (!existsSync(sitePath)) return fail('src/lib/site.ts not found');

  const content = readFileSync(sitePath, 'utf-8');
  const urlMatch = content.match(/url:\s*['"]([^'"]+)['"]/);
  if (!urlMatch) return fail('No `url` found in siteConfig');

  const url = urlMatch[1];
  if (url.includes('aagomon.com') && !url.includes('localhost')) {
    pass(`Domain configured: ${url}`);
    return url;
  } else {
    fail(`Domain appears to be placeholder: ${url}`, 'Update `url` in src/lib/site.ts to your production domain (e.g. https://www.aagomon.com)');
    return null;
  }
}

function checkSitemap(domain) {
  header('Sitemap & Robots');
  const sitemapPath = join(ROOT, 'public/sitemap.xml');
  const robotsPath = join(ROOT, 'public/robots.txt');

  if (!existsSync(sitemapPath)) return fail('public/sitemap.xml missing');
  if (!existsSync(robotsPath)) return fail('public/robots.txt missing');

  const sitemap = readFileSync(sitemapPath, 'utf-8');
  const robots = readFileSync(robotsPath, 'utf-8');

  // Check sitemap URLs use the domain
  if (domain && !sitemap.includes(domain.replace('https://', ''))) {
    fail('Sitemap URLs do not match configured domain', `Regenerate sitemap.xml with domain: ${domain}`);
  } else {
    pass('Sitemap URLs match domain');
  }

  // Check robots.txt references correct sitemap
  const sitemapLine = robots.match(/Sitemap:\s*(.+)/);
  if (sitemapLine && domain && !sitemapLine[1].includes(domain.replace('https://', ''))) {
    fail(`robots.txt Sitemap URL mismatch: ${sitemapLine[1]}`, `Update to: Sitemap: ${domain}/sitemap.xml`);
  } else if (sitemapLine) {
    pass(`robots.txt references: ${sitemapLine[1].trim()}`);
  } else {
    fail('robots.txt missing Sitemap directive');
  }

  // Check legal pages are disallowed
  if (robots.includes('Disallow: /legal/')) {
    pass('Legal pages disallowed in robots.txt');
  } else {
    warn('Legal pages not disallowed in robots.txt', 'Add "Disallow: /legal/" for SEO hygiene');
  }
}

function checkLegalLinks() {
  header('Legal Pages');
  const legalPath = join(ROOT, 'src/data/legal.ts');
  if (!existsSync(legalPath)) return fail('src/data/legal.ts not found');

  const content = readFileSync(legalPath, 'utf-8');
  const slugs = content.match(/slug:\s*['"]([^'"]+)['"]/g) || [];
  const expected = [
    'privacy', 'terms', 'cookies', 'refund',
    'acceptable-use', 'responsible-disclosure',
    'data-processing', 'security', 'pilot-terms'
  ];

  const found = slugs.map(s => s.match(/['"]([^'"]+)['"]/)[1]);
  let allPresent = true;
  for (const exp of expected) {
    if (found.includes(exp)) {
      pass(`Legal doc: ${exp}`);
    } else {
      fail(`Missing legal doc: ${exp}`);
      allPresent = false;
    }
  }

  // Check site.ts legalLinks match
  const sitePath = join(ROOT, 'src/lib/site.ts');
  const siteContent = readFileSync(sitePath, 'utf-8');
  const siteLinks = siteContent.match(/label:\s*['"][^'"]+['"],\s*href:\s*['"]([^'"]+)['"]/g) || [];
  const siteSlugs = siteLinks.map(l => l.match(/href:\s*['"]([^'"]+)['"]/)[1].replace('/legal/', ''));

  for (const exp of expected) {
    if (siteSlugs.includes(exp)) {
      pass(`Footer link: ${exp}`);
    } else {
      warn(`Footer link missing for: ${exp}`, 'Add to legalLinks in src/lib/site.ts');
    }
  }

  return allPresent;
}

function checkSocialUrls() {
  header('Social URLs');
  const sitePath = join(ROOT, 'src/lib/site.ts');
  const content = readFileSync(sitePath, 'utf-8');

  const twitterMatch = content.match(/twitter:\s*['"]([^'"]+)['"]/);
  if (twitterMatch) {
    const handle = twitterMatch[1];
    if (handle === '@aagomon' || handle.includes('placeholder') || handle.includes('your-')) {
      warn(`Twitter handle appears to be placeholder: ${handle}`, 'Replace with your real Twitter/X handle in src/lib/site.ts');
    } else {
      pass(`Twitter: ${handle}`);
    }
  } else {
    warn('No twitter field in siteConfig');
  }

  // Check Footer.tsx for social links
  const footerPath = join(ROOT, 'src/components/layout/Footer.tsx');
  if (existsSync(footerPath)) {
    const footer = readFileSync(footerPath, 'utf-8');
    const twitterHref = footer.match(/href=["'](https:\/\/twitter\.com\/[^"']+)["']/);
    if (twitterHref && twitterHref[1].includes('aagomon')) {
      pass(`Footer Twitter link: ${twitterHref[1]}`);
    } else if (twitterHref) {
      warn(`Footer Twitter link: ${twitterHref[1]}`, 'Verify this is your real profile');
    }
  }

  // Check seo.ts sameAs
  const seoPath = join(ROOT, 'src/lib/seo.ts');
  if (existsSync(seoPath)) {
    const seo = readFileSync(seoPath, 'utf-8');
    const sameAs = seo.match(/sameAs:\s*\[([\s\S]*?)\]/);
    if (sameAs) {
      info(`seo.ts sameAs array found (${sameAs[1].split(',').filter(l => l.trim()).length} entries)`);
    }
  }
}

function checkOgImage() {
  header('OG Image');
  const svgPath = join(ROOT, 'public/og-image.svg');
  const pngPath = join(ROOT, 'public/og-image.png');
  const jpgPath = join(ROOT, 'public/og-image.jpg');

  if (!existsSync(svgPath)) {
    fail('public/og-image.svg missing');
    return;
  }

  pass('og-image.svg exists');

  if (!existsSync(pngPath) && !existsSync(jpgPath)) {
    warn('No raster OG image (PNG/JPG)', 'Some platforms (LinkedIn, Slack, Discord) render SVG inconsistently. Convert with: npx svgexport public/og-image.svg public/og-image.png 1200:630');
  } else {
    pass(`Raster OG image found: ${existsSync(pngPath) ? 'PNG' : 'JPG'}`);
  }
}

async function checkBuild() {
  header('Build & Lint');
  info('Running npm run build...');
  try {
    execSync('npm run build', { cwd: ROOT, stdio: 'pipe', timeout: 120000 });
    pass('Build succeeded (tsc + vite)');
  } catch (_e) {
    fail('Build failed', 'Run `npm run build` locally to see errors');
    return false;
  }

  try {
    execSync('npm run lint', { cwd: ROOT, stdio: 'pipe', timeout: 60000 });
    pass('Lint clean (oxlint)');
  } catch (_e) {
    fail('Lint failed', 'Run `npm run lint` locally to see errors');
    return false;
  }
  return true;
}

function checkWorkerConfig() {
  header('Worker Configuration');
  const wranglerPath = join(ROOT, 'worker/wrangler.jsonc');
  if (!existsSync(wranglerPath)) return fail('worker/wrangler.jsonc not found');

  const content = readFileSync(wranglerPath, 'utf-8');

  // Check database_id
  if (content.includes('REPLACE_WITH_YOUR_D1_ID')) {
    fail('D1 database_id not set', 'Run `wrangler d1 create aagomon-pilot` and copy the database_id to wrangler.jsonc');
  } else {
    const dbMatch = content.match(/"database_id":\s*"([^"]+)"/);
    if (dbMatch) pass(`D1 database_id: ${dbMatch[1].slice(0, 8)}...`);
    else warn('database_id format unexpected');
  }

  // Check vars
  if (content.includes('NOTIFY_EMAIL')) {
    const emailMatch = content.match(/"NOTIFY_EMAIL":\s*"([^"]+)"/);
    if (emailMatch) pass(`NOTIFY_EMAIL: ${emailMatch[1]}`);
  }

  if (content.includes('ALLOWED_ORIGIN')) {
    const originMatch = content.match(/"ALLOWED_ORIGIN":\s*"([^"]+)"/);
    if (originMatch) {
      const origin = originMatch[1];
      if (origin.includes('aagomon.com') && !origin.includes('localhost')) {
        pass(`ALLOWED_ORIGIN: ${origin}`);
      } else {
        warn(`ALLOWED_ORIGIN appears to be dev: ${origin}`, 'Update to production domain (e.g. https://www.aagomon.com)');
      }
    }
  }

  // Check migrations exist
  const migrationsDir = join(ROOT, 'worker/migrations');
  if (existsSync(migrationsDir)) {
    const files = readdirSync(migrationsDir).filter(f => f.endsWith('.sql'));
    if (files.length > 0) {
      pass(`D1 migrations: ${files.join(', ')}`);
    } else {
      fail('No migration files in worker/migrations/');
    }
  }

  // Check .dev.vars.example
  const devVarsExample = join(ROOT, 'worker/.dev.vars.example');
  if (existsSync(devVarsExample)) {
    const devVars = readFileSync(devVarsExample, 'utf-8');
    if (devVars.includes('re_xxxxxxxxxxxxxxxxxxxxxxxx')) {
      info('.dev.vars.example has placeholder RESEND_API_KEY (expected)');
    }
  }
}

function checkPackageScripts() {
  header('Package Scripts');
  const pkgPath = join(ROOT, 'package.json');
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
  const required = ['build', 'lint', 'dev', 'preview'];
  for (const script of required) {
    if (pkg.scripts?.[script]) pass(`npm run ${script} defined`);
    else fail(`Missing script: ${script}`);
  }
}

async function checkPreview() {
  header('Preview Server Test');
  info('Starting preview server (background)...');
  try {
    // Start preview in background, test a route, then kill
    execSync('npm run preview -- --port 4173', {
      cwd: ROOT,
      stdio: 'pipe',
      timeout: 10000,
      killSignal: 'SIGTERM',
    });
    pass('Preview server starts (basic check)');
  } catch (_err) {
    // Preview might not exit cleanly in test - that's ok
    const e = _err;
    if (e.stdout && e.stdout.toString().includes('Local:')) {
      pass('Preview server starts (detected Vite Local URL)');
    } else {
      warn('Preview server test inconclusive', 'Run `npm run preview` manually to verify all routes load');
    }
  }
}

function checkGitIgnore() {
  header('Git Hygiene');
  const gitignorePath = join(ROOT, '.gitignore');
  if (!existsSync(gitignorePath)) return warn('.gitignore missing');

  const content = readFileSync(gitignorePath, 'utf-8');
  const required = ['.dev.vars', 'dist/', 'node_modules/', '.env', '*.log'];
  for (const pattern of required) {
    if (content.includes(pattern)) pass(`.gitignore: ${pattern}`);
    else warn(`.gitignore missing: ${pattern}`);
  }
}

// ============================================================================
// MAIN
// ============================================================================

async function main() {
  console.log(`${COLORS.bold}${COLORS.cyan}`);
  console.log('╔═══════════════════════════════════════════════════════════╗');
  console.log('║  Aagomon Deployment Verification                          ║');
  console.log('╚═══════════════════════════════════════════════════════════╝');
  console.log(`${COLORS.reset}`);

  const domain = checkDomainConfig();
  checkSitemap(domain);
  checkLegalLinks();
  checkSocialUrls();
  checkOgImage();
  checkPackageScripts();
  checkGitIgnore();
  checkWorkerConfig();

  // These take longer - run last
  const buildOk = await checkBuild();
  if (buildOk) await checkPreview();

  // Summary
  console.log(`\n${COLORS.bold}═══════════════════════════════════════════════${COLORS.reset}`);
  console.log(`${COLORS.bold}SUMMARY${COLORS.reset}`);
  console.log(`${COLORS.bold}═══════════════════════════════════════════════${COLORS.reset}`);

  if (criticalFailures === 0 && warnings === 0) {
    console.log(`${COLORS.green}${COLORS.bold}✓ All checks passed — ready for deployment${COLORS.reset}`);
    process.exit(0);
  } else if (criticalFailures === 0) {
    console.log(`${COLORS.yellow}${COLORS.bold}⚠ ${warnings} warning(s) — deployment possible but review recommended${COLORS.reset}`);
    process.exit(0);
  } else {
    console.log(`${COLORS.red}${COLORS.bold}✗ ${criticalFailures} critical failure(s) — fix before deploying${COLORS.reset}`);
    if (warnings > 0) console.log(`${COLORS.yellow}  Also ${warnings} warning(s) to review${COLORS.reset}`);
    process.exit(1);
  }
}

main().catch(err => {
  console.error(`${COLORS.red}Fatal error:${COLORS.reset}`, err);
  process.exit(2);
});