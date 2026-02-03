#!/usr/bin/env node

/**
 * Script pour optimiser et copier une image de blog
 * Usage: npm run blog:image <chemin-image> <article-slug>
 *
 * Exemples:
 *   npm run blog:image ~/Downloads/photo.jpg indie-devs
 *   npm run blog:image ./image.png jean-claude-code cover
 */

import { execSync } from 'node:child_process'
import { existsSync, mkdirSync, copyFileSync } from 'node:fs'
import { join, basename, extname, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const projectRoot = join(__dirname, '..')

// Arguments
const [,, imagePath, articleSlug, outputName] = process.argv

if (!imagePath || !articleSlug) {
  console.error('❌ Usage: npm run blog:image <chemin-image> <article-slug> [nom-sortie]')
  console.error('\nExemples:')
  console.error('  npm run blog:image ~/Downloads/photo.jpg indie-devs')
  console.error('  npm run blog:image ./image.png indie-devs screenshot-1')
  process.exit(1)
}

// Résoudre le chemin absolu de l'image source
const sourceImage = imagePath.startsWith('~')
  ? join(process.env.HOME, imagePath.slice(1))
  : join(process.cwd(), imagePath)

if (!existsSync(sourceImage)) {
  console.error(`❌ Image source introuvable: ${sourceImage}`)
  process.exit(1)
}

// Déterminer le nom de sortie
const ext = extname(sourceImage)
const finalName = outputName
  ? `${outputName}${ext}`
  : (outputName === undefined ? `cover${ext}` : basename(sourceImage))

// Chemins de destination
const contentDir = join(projectRoot, 'content', 'blog', articleSlug)
const publicDir = join(projectRoot, 'public', 'blog', articleSlug)

// Créer les dossiers si nécessaire
if (!existsSync(contentDir)) {
  mkdirSync(contentDir, { recursive: true })
  console.log(`📁 Dossier créé: content/blog/${articleSlug}/`)
}

if (!existsSync(publicDir)) {
  mkdirSync(publicDir, { recursive: true })
  console.log(`📁 Dossier créé: public/blog/${articleSlug}/`)
}

const contentOutput = join(contentDir, finalName)
const publicOutput = join(publicDir, finalName)

try {
  console.log(`\n🖼️  Optimisation de l'image...`)
  console.log(`   Source: ${basename(sourceImage)}`)
  console.log(`   Article: ${articleSlug}`)
  console.log(`   Nom: ${finalName}`)

  // Copier l'image dans content/blog (version originale en backup)
  const originalBackup = contentOutput.replace(ext, `.original${ext}`)
  copyFileSync(sourceImage, originalBackup)
  console.log(`\n✓ Backup original: content/blog/${articleSlug}/${basename(originalBackup)}`)

  // Copier et optimiser
  copyFileSync(sourceImage, contentOutput)

  // Optimiser avec sips (macOS)
  execSync(`sips -Z 1600 --setProperty formatOptions 85 "${contentOutput}" > /dev/null 2>&1`)

  // Copier vers public/blog
  copyFileSync(contentOutput, publicOutput)

  // Obtenir la taille finale
  const sizeOutput = execSync(`ls -lh "${contentOutput}" | awk '{print $5}'`).toString().trim()

  console.log(`\n✅ Image optimisée !`)
  console.log(`   Taille: ${sizeOutput}`)
  console.log(`   Content: content/blog/${articleSlug}/${finalName}`)
  console.log(`   Public: public/blog/${articleSlug}/${finalName}`)

  console.log(`\n💡 Pour l'utiliser dans le frontmatter:`)
  console.log(`   cover: ./${finalName}`)

} catch (error) {
  console.error(`\n❌ Erreur lors de l'optimisation:`, error.message)
  process.exit(1)
}
