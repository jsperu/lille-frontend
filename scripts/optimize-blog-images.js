#!/usr/bin/env node

/**
 * Optimize all blog images before build.
 * - Converts PNG/JPEG to WebP (max 1600px, quality 82)
 * - Updates `cover` frontmatter references accordingly
 * - Copies all images (WebP, SVG…) to public/blog/
 *
 * Runs automatically via `prebuild` in package.json.
 */

import sharp from 'sharp'
import {
  readFileSync, writeFileSync,
  readdirSync, statSync,
  existsSync, mkdirSync, copyFileSync, unlinkSync,
} from 'node:fs'
import { join, extname, basename, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const contentBlogDir = join(root, 'content', 'blog')
const publicBlogDir  = join(root, 'public', 'blog')

const CONVERTIBLE = ['.png', '.jpg', '.jpeg']
const COPY_AS_IS  = ['.webp', '.svg', '.gif', '.avif']
const MAX_WIDTH   = 1600
const QUALITY     = 82

async function processArticle(slug) {
  const srcDir = join(contentBlogDir, slug)
  const pubDir = join(publicBlogDir, slug)

  if (!existsSync(pubDir)) mkdirSync(pubDir, { recursive: true })

  const files  = readdirSync(srcDir)
  const mdFile = files.find(f => f.endsWith('.md'))
  let converted = 0

  for (const file of files) {
    const ext      = extname(file).toLowerCase()
    const srcPath  = join(srcDir, file)

    // Convert raster images → WebP
    if (CONVERTIBLE.includes(ext)) {
      const webpName    = basename(file, ext) + '.webp'
      const webpSrcPath = join(srcDir, webpName)
      const webpPubPath = join(pubDir, webpName)

      await sharp(srcPath)
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(webpSrcPath)

      copyFileSync(webpSrcPath, webpPubPath)
      unlinkSync(srcPath) // Remove source after conversion — keep only .webp
      converted++

      // Update all references to this image in the article markdown
      if (mdFile) {
        const mdPath  = join(srcDir, mdFile)
        const content = readFileSync(mdPath, 'utf-8')
        const escaped = file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        // Update frontmatter cover: and inline markdown/HTML references
        const updated = content
          .replace(new RegExp(`(cover:\\s*\\.\\/)${escaped}`, 'g'), `$1${webpName}`)
          .replace(new RegExp(escaped, 'g'), webpName)
        if (updated !== content) writeFileSync(mdPath, updated, 'utf-8')
      }
    }

    // Copy already-optimized formats as-is
    if (COPY_AS_IS.includes(ext)) {
      copyFileSync(srcPath, join(pubDir, file))
    }
  }

  return converted
}

async function main() {
  if (!existsSync(contentBlogDir)) return

  const articles = readdirSync(contentBlogDir)
    .filter(item => statSync(join(contentBlogDir, item)).isDirectory())

  if (articles.length === 0) return

  console.log(`🖼️  Optimizing blog images…`)

  let total = 0
  for (const slug of articles) {
    const n = await processArticle(slug)
    if (n > 0) console.log(`   ✓ ${slug}: ${n} image(s) → WebP`)
    total += n
  }

  console.log(`✅ Done: ${total} image(s) optimized`)
}

main().catch(err => {
  console.error('❌ Image optimization failed:', err.message)
  process.exit(1)
})
