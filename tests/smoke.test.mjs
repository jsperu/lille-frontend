import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

describe('project smoke', () => {
  it('exposes lint, test, and build scripts', () => {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
    assert.equal(typeof pkg.scripts.lint, 'string')
    assert.equal(typeof pkg.scripts.test, 'string')
    assert.equal(typeof pkg.scripts.build, 'string')
  })

  it('uses npm lockfile for reproducible installs', () => {
    assert.equal(existsSync(join(root, 'package-lock.json')), true)
  })

  it('provides a Coolify-oriented Dockerfile', () => {
    const dockerfile = readFileSync(join(root, 'Dockerfile'), 'utf8')
    assert.match(dockerfile, /NITRO_PRESET=node-server/)
    assert.match(dockerfile, /\.output\/server\/index\.mjs/)
  })

  it('drops unused @nuxt/image module to keep Nitro server lean', () => {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
    const config = readFileSync(join(root, 'nuxt.config.ts'), 'utf8')
    assert.equal(pkg.dependencies?.['@nuxt/image'], undefined)
    assert.doesNotMatch(config, /['"]@nuxt\/image['"]/)
  })

  it('configures SSG prerendering, zeroRuntime sitemap, and HTTP headers', () => {
    const config = readFileSync(join(root, 'nuxt.config.ts'), 'utf8')
    assert.match(config, /zeroRuntime:\s*true/)
    assert.match(config, /crawlLinks:\s*true/)
    assert.match(config, /'X-Content-Type-Options':\s*'nosniff'/)
    assert.match(config, /'Referrer-Policy':\s*'strict-origin-when-cross-origin'/)
    assert.match(config, /'X-Frame-Options':\s*'DENY'/)
    assert.match(config, /'Permissions-Policy':/)
    assert.match(config, /'\/logos\/\*\*':/)
    assert.doesNotMatch(config, /preset:\s*['"]vercel['"]/)
  })

  it('imports only fr and en locales from @nuxt/ui/locale', () => {
    const appVue = readFileSync(join(root, 'app/app.vue'), 'utf8')
    assert.doesNotMatch(appVue, /import\s+\*\s+as\s+\w+\s+from\s+['"]@nuxt\/ui\/locale['"]/)
    assert.match(appVue, /import\s+\{\s*fr,\s*en\s*\}\s+from\s+['"]@nuxt\/ui\/locale['"]/)
  })

  it('removes unused deps and moves dev-only packages to devDependencies', () => {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
    const config = readFileSync(join(root, 'nuxt.config.ts'), 'utf8')

    for (const removed of ['p5', 'gsap', '@nuxt/scripts', '@nuxt/test-utils', 'better-sqlite3']) {
      assert.equal(pkg.dependencies?.[removed], undefined, `${removed} should not be in dependencies`)
      assert.equal(pkg.devDependencies?.[removed], undefined, `${removed} should not be in devDependencies`)
    }

    for (const devPkg of ['@nuxt/eslint', '@nuxt/hints', 'eslint', 'typescript']) {
      assert.equal(pkg.dependencies?.[devPkg], undefined, `${devPkg} should not be in dependencies`)
      assert.ok(pkg.devDependencies?.[devPkg], `${devPkg} should be in devDependencies`)
    }

    assert.doesNotMatch(config, /['"]@nuxt\/scripts['"]/)
    assert.doesNotMatch(config, /['"]@nuxt\/test-utils['"]/)
    assert.equal(existsSync(join(root, '.nuxtrc')), false)
  })

  it('replaces gsap with CSS animations and keeps hero h1 visible on initial render', () => {
    const indexVue = readFileSync(join(root, 'app/pages/index.vue'), 'utf8')
    const aboutVue = readFileSync(join(root, 'app/pages/about/index.vue'), 'utf8')

    assert.doesNotMatch(indexVue, /from\s+['"]gsap|import\(\s*['"]gsap/)
    assert.doesNotMatch(aboutVue, /from\s+['"]gsap|import\(\s*['"]gsap/)
    assert.match(indexVue, /\.max-w-4xl\s*>\s*\*:not\(h1\)/)
    assert.match(aboutVue, /\.hero-content\s*>\s*\*:not\(h1\)/)
    assert.equal(existsSync(join(root, 'app/composables/useScrollReveal.ts')), true)
  })

  it('removes dev-only /lab pages, middleware, and config workarounds', () => {
    assert.equal(existsSync(join(root, 'app/pages/lab')), false)
    assert.equal(existsSync(join(root, 'app/middleware/dev-only.global.ts')), false)

    const config = readFileSync(join(root, 'nuxt.config.ts'), 'utf8')
    assert.doesNotMatch(config, /['"]\/(?:en\/)?lab(?:\/|\*\*)?['"]/)
  })

  it('drops unused Fira Code, Space Grotesk, and Space Mono font references', () => {
    const config = readFileSync(join(root, 'nuxt.config.ts'), 'utf8')
    const mainCss = readFileSync(join(root, 'app/assets/css/main.css'), 'utf8')
    const tokensCss = readFileSync(join(root, 'app/assets/css/tokens.css'), 'utf8')

    for (const font of [/Fira Code/i, /Space Grotesk/i, /Space Mono/i]) {
      assert.doesNotMatch(config, font)
      assert.doesNotMatch(mainCss, font)
      assert.doesNotMatch(tokensCss, font)
    }

    assert.match(config, /Plus Jakarta Sans/)
    assert.match(config, /Playfair Display/)
  })
})
