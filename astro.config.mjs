import { defineConfig } from 'astro/config';

// The site is served from /<repository>/ on GitHub Pages.
// GitHub Actions sets GITHUB_REPOSITORY automatically.
const [owner, repository] = (process.env.GITHUB_REPOSITORY || 'enthusiast14/parasites-yakutia').split('/');
export default defineConfig({
  site: `https://${owner.toLowerCase()}.github.io`,
  base: repository.toLowerCase() === `${owner.toLowerCase()}.github.io` ? '/' : `/${repository}`,
  trailingSlash: 'always',
  output: 'static',
});
