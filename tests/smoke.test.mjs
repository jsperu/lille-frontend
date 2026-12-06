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
})
