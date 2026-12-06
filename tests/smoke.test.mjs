import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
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

  it('optimizes adeo.svg under 4 KB with clean vector markup', () => {
    const adeoPath = join(root, 'public/logos/adeo.svg')
    assert.equal(existsSync(adeoPath), true)
    const size = statSync(adeoPath).size
    assert.ok(size < 4096, `public/logos/adeo.svg should be < 4 KB, got ${size} bytes`)
    const svg = readFileSync(adeoPath, 'utf8')
    assert.match(svg, /<svg[^>]+viewBox="0 0 122\.2 63"/)
    assert.doesNotMatch(svg, /<metadata>|ns_sfw/)
  })

  it('purges unused dead assets in public/ and content/resume/', () => {
    const removed = [
      'public/jsperu.PNG',
      'public/jsperu.jpg',
      'public/CV_JSPERU.pdf',
      'public/CV_JSPERU_12_25.pdf',
      'public/cv_jsperu_12_2025.md',
      'public/cv_resume_jsperu.json',
      'public/collab.svg',
      'public/og-image.svg',
      'public/README.md',
      'public/avatar-founder.png',
      'public/blog/sleaford-mods/sleafod-mods.webp',
      'public/blog/sleaford-mods/sleaford-mods-intro.webp',
      'content/resume/CV_JSPERU_12_25.pdf',
      'content/resume/cv_jsperu_12_2025.md',
      'content/resume/cv_resume_jsperu.json',
    ]

    for (const rel of removed) {
      assert.equal(existsSync(join(root, rel)), false, `${rel} should be removed`)
    }
    assert.equal(existsSync(join(root, 'content/resume/jsperu.json')), true)
    assert.equal(existsSync(join(root, 'public/og-image.png')), true)
    assert.equal(existsSync(join(root, 'public/favicon.svg')), true)
  })

  it('keeps blog images only in public/blog/ and removes redundant copy scripts/plugins', () => {
    const contentBlogDir = join(root, 'content/blog')
    for (const slug of readdirSync(contentBlogDir)) {
      const slugDir = join(contentBlogDir, slug)
      if (!statSync(slugDir).isDirectory()) continue
      const imageFiles = readdirSync(slugDir).filter(f => /\.(webp|png|jpe?g|gif|svg|avif)$/i.test(f))
      assert.deepEqual(imageFiles, [], `content/blog/${slug} should not contain duplicated images`)
    }

    assert.equal(existsSync(join(root, 'server/plugins/copy-blog-images.ts')), false)
    assert.equal(existsSync(join(root, 'scripts/copy-blog-images.js')), false)
    assert.equal(existsSync(join(root, 'scripts/optimize-blog-image.js')), false)
    assert.equal(existsSync(join(root, 'scripts/README.md')), false)

    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
    assert.equal(pkg.scripts['blog:copy'], undefined)
    assert.equal(pkg.scripts['blog:image'], undefined)
  })

  it('resizes oversized blog covers and founder avatar with explicit image attributes', () => {
    const jccCover = statSync(join(root, 'public/blog/jean-claude-code/cover.webp')).size
    const indieCover = statSync(join(root, 'public/blog/indie-devs/cover.webp')).size
    const avatar = statSync(join(root, 'public/avatar-founder.webp')).size

    assert.ok(jccCover < 65 * 1024, `jean-claude-code cover should be < 65 KB, got ${jccCover} bytes`)
    assert.ok(indieCover < 40 * 1024, `indie-devs cover should be < 40 KB, got ${indieCover} bytes`)
    assert.ok(avatar < 15 * 1024, `avatar-founder.webp should be < 15 KB, got ${avatar} bytes`)

    const founderVue = readFileSync(join(root, 'app/components/AboutFounderIllu.vue'), 'utf8')
    assert.match(founderVue, /src="\/avatar-founder\.webp"/)
    assert.match(founderVue, /width="240"/)
    assert.match(founderVue, /height="240"/)
    assert.match(founderVue, /loading="lazy"/)

    const blogIndex = readFileSync(join(root, 'app/pages/blog/index.vue'), 'utf8')
    assert.match(blogIndex, /width="1200"/)
    assert.match(blogIndex, /height="300"/)
    assert.match(blogIndex, /:loading=/)

    const blogSlug = readFileSync(join(root, 'app/pages/blog/[...slug].vue'), 'utf8')
    assert.match(blogSlug, /width="1200"/)
    assert.match(blogSlug, /height="240"/)
    assert.match(blogSlug, /fetchpriority="high"/)
  })

  it('replaces raw YouTube iframe and expired DateGated block with click-to-load facade', () => {
    const md = readFileSync(join(root, 'content/blog/sleaford-mods/index.md'), 'utf8')
    assert.doesNotMatch(md, /<iframe/i)
    assert.doesNotMatch(md, /::date-gated/)
    assert.match(md, /::youtube-embed\{id="V2zNGy0NFEQ"/)

    assert.equal(existsSync(join(root, 'app/components/content/DateGated.vue')), false)
    const facade = readFileSync(join(root, 'app/components/content/YoutubeEmbed.vue'), 'utf8')
    assert.match(facade, /youtube-nocookie\.com\/embed\//)
    assert.match(facade, /v-if="isLoaded"/)
  })
})
