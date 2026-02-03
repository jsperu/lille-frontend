import { existsSync, mkdirSync, copyFileSync, readdirSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

/**
 * Plugin Nuxt qui copie automatiquement les images des articles de blog
 * depuis /content/blog vers /public/blog pour qu'elles soient servies statiquement
 */
export default defineNitroPlugin((nitroApp) => {
  // Ne s'exécute qu'au démarrage
  const contentBlogDir = join(process.cwd(), 'content', 'blog')
  const publicBlogDir = join(process.cwd(), 'public', 'blog')

  if (!existsSync(contentBlogDir)) {
    console.warn('[blog-images] Le dossier content/blog n\'existe pas')
    return
  }

  // Créer le dossier public/blog s'il n'existe pas
  if (!existsSync(publicBlogDir)) {
    mkdirSync(publicBlogDir, { recursive: true })
  }

  // Parcourir tous les dossiers d'articles
  const articleDirs = readdirSync(contentBlogDir).filter((item) => {
    const itemPath = join(contentBlogDir, item)
    return statSync(itemPath).isDirectory()
  })

  let copiedCount = 0
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg']

  articleDirs.forEach((articleSlug) => {
    const articleDir = join(contentBlogDir, articleSlug)
    const targetDir = join(publicBlogDir, articleSlug)

    // Créer le dossier cible
    if (!existsSync(targetDir)) {
      mkdirSync(targetDir, { recursive: true })
    }

    // Copier toutes les images
    const files = readdirSync(articleDir)
    files.forEach((file) => {
      const ext = extname(file).toLowerCase()
      if (imageExtensions.includes(ext)) {
        const sourcePath = join(articleDir, file)
        const targetPath = join(targetDir, file)

        copyFileSync(sourcePath, targetPath)
        copiedCount++
      }
    })
  })

  console.log(`[blog-images] ${copiedCount} image(s) copiée(s) vers /public/blog`)
})
