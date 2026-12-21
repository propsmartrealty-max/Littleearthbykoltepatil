import { execSync } from 'node:child_process';

console.log('Step 1: Running production build (Vite + SSR Routes + Sitemaps + Feeds + Master Manifest)...');
execSync('npm run build', { stdio: 'inherit' });

console.log('Step 2: Running Enterprise Infra & Schema Verification...');
execSync('npm run verify:infra', { stdio: 'inherit' });

if (process.env.GEMINI_API_KEY) {
  console.log('Step 3: Refreshing Gemini AI Search Briefs via gemini-3.5-flash-lite...');
  execSync('npm run seo:gemini', { stdio: 'inherit' });
}

console.log('Step 4: Propagating across Google Search Console, Google Indexing API & IndexNow...');
execSync('npm run seo:ops', { stdio: 'inherit' });
