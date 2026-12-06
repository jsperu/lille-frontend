#!/usr/bin/env node

/**
 * Optimize raster blog images stored in public/blog/<slug>/ before build.
 * - Single source of truth: public/blog/<slug>/ (never duplicate into content/blog/)
 * - Converts PNG/JPEG to WebP (max 1600px wide, quality 82) in-place
 * - Updates matching image references in content/blog/<slug>/*.md
 *
 * Runs automatically via `prebuild` in package.json.
 */

import sharp from 'sharp'
import {
  readFileSync, writeFileSync,
  readdirSync, statSync,
  existsSync, unlinkSync,
} from 'node:fs'
import { join, extname, basename, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const contentBlogDir = join(root, 'content', 'blog')
const publicBlogDir = join(root, 'public', 'blog')

const CONVERTIBLE = ['.png', '.jpg', '.jpeg']
const MAX_WIDTH = 1600
const QUALITY = 82

async function processArticle(slug) {
  const pubDir = join(publicBlogDir, slug)
  const contentDir = join(contentBlogDir, slug)
  const files = readdirSync(pubDir)
  const mdFile = existsSync(contentDir)
    ? readdirSync(contentDir).find(f => f.endsWith('.md'))
    : undefined

  let converted = 0

  for (const file of files) {
    const ext = extname(file).toLowerCase()
    if (!CONVERTIBLE.includes(ext)) continue

    const srcPath = join(pubDir, file)
    const webpName = basename(file, ext) + '.webp'
    const webpPath = join(pubDir, webpName)

    await sharp(srcPath)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(webpPath)

    unlinkSync(srcPath)
    converted++

    if (mdFile) {
      const mdPath = join(contentDir, mdFile)
      const content = readFileSync(mdPath, 'utf-8')
      const escaped = file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const updated = content
        .replace(new RegExp(`(cover:\\s*\\.\\/)${escaped}`, 'g'), `$1${webpName}`)
        .replace(new RegExp(escaped, 'g'), webpName)
      if (updated !== content) writeFileSync(mdPath, updated, 'utf-8')
    }
  }

  return converted
}

async function main() {
  if (!existsSync(publicBlogDir)) return

  const articles = readdirSync(publicBlogDir)
    .filter(item => statSync(join(publicBlogDir, item)).isDirectory())

  if (articles.length === 0) return

  let total = 0
  for (const slug of articles) {
    const n = await processArticle(slug)
    if (n > 0) console.log(`   ✓ ${slug}: ${n} image(s) → WebP`)
    total += n
  }

  if (total > 0) {
    console.log(`✅ Optimized ${total} blog image(s) in public/blog/`)
  }
}

main().catch((err) => {
  console.error('❌ Image optimization failed:', err.message)
  process.exit(1)
})
