# Public Assets

Ce dossier contient les fichiers statiques servis directement par le serveur web.

## Structure

```
public/
  ├── assets/
  │   └── images/          # Images et vidéos diverses (screenshots, gallery, etc.)
  ├── blog/                # Images de blog (généré automatiquement, voir .gitignore)
  ├── logos/               # Logos clients et partenaires
  ├── cv-jsperu.pdf        # CV PDF téléchargeable
  ├── jsperu.jpg           # Photo de profil
  ├── og-image.png         # Image Open Graph par défaut
  ├── og-image.svg         # Source SVG de l'image OG
  └── favicon.svg          # Favicon du site
```

## Dossiers

### `/assets/images/`
Images et vidéos diverses non catégorisées :
- Screenshots
- Images temporaires
- Contenu multimedia général
- 47 fichiers actuellement (images .jpeg + vidéos .mov)

**Usage** : Pour référencer ces images dans le code
```vue
<img src="/assets/images/1.jpeg" alt="Description" />
```

### `/blog/`
⚠️ **Généré automatiquement** - Ne pas éditer manuellement

Images des articles de blog, copiées depuis `/content/blog/` au démarrage du serveur.
Ce dossier est dans `.gitignore`.

**Source** : `/content/blog/article-slug/image.jpg`

### `/logos/`
Logos des clients et partenaires (SVG de préférence)

**Exemples** :
- `auchan.svg`
- `decathlon.svg`
- `leroymerlin.svg`

## Bonnes pratiques

1. **Optimisation** : Optimisez les images avant de les ajouter (compression, dimensions)
2. **Formats** :
   - Logos : SVG (vectoriel, scalable)
   - Photos : WebP ou JPEG optimisé
   - Icônes : SVG ou PNG
3. **Nommage** : Utilisez des noms descriptifs et en kebab-case
4. **Taille** : Évitez les fichiers > 1MB, optimisez toujours

## Images de blog

Pour ajouter des images à un article de blog, placez-les dans `/content/blog/article-slug/` avec le fichier Markdown. Elles seront automatiquement copiées dans `/public/blog/` au démarrage.

Voir `/content/blog/README.md` pour plus de détails.
