/**
 * Composable pour gérer les images de blog co-localisées avec le contenu
 * Les images sont automatiquement copiées de /content/blog vers /public/blog via le plugin server
 */
export const useBlogImage = () => {
  const config = useRuntimeConfig()
  const siteUrl = config.public.siteUrl || 'https://lille-frontend.dev'

  /**
   * Résout un chemin d'image de blog vers une URL utilisable
   * @param coverPath - Chemin depuis le frontmatter (ex: "./cover.jpg" ou "https://...")
   * @param articleSlug - Slug de l'article (ex: "indie-devs")
   * @returns URL relative de l'image (servie depuis /public/blog)
   */
  const resolveImagePath = (coverPath: string, articleSlug?: string): string => {
    // Si c'est déjà une URL complète, la retourner telle quelle
    if (coverPath.startsWith('http://') || coverPath.startsWith('https://')) {
      return coverPath
    }

    // Si c'est un chemin relatif (./cover.jpg) - standard pour images co-localisées
    if (coverPath.startsWith('./')) {
      const filename = coverPath.replace('./', '')
      return `/blog/${articleSlug}/${filename}`
    }

    // Si c'est un chemin absolu depuis /public
    if (coverPath.startsWith('/')) {
      return coverPath
    }

    // Par défaut, considérer que c'est un fichier dans le dossier de l'article
    return `/blog/${articleSlug}/${coverPath}`
  }

  /**
   * Retourne une URL absolue pour le SEO (Open Graph, Twitter Cards)
   * @param coverPath - Chemin depuis le frontmatter
   * @param articleSlug - Slug de l'article
   * @returns URL absolue complète avec domaine
   */
  const getAbsoluteImageUrl = (coverPath: string, articleSlug?: string): string => {
    const relativePath = resolveImagePath(coverPath, articleSlug)

    // Si c'est déjà une URL complète
    if (relativePath.startsWith('http://') || relativePath.startsWith('https://')) {
      return relativePath
    }

    // Construire l'URL absolue
    return `${siteUrl}${relativePath}`
  }

  return {
    resolveImagePath,
    getAbsoluteImageUrl,
  }
}
