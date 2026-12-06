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
})
