# Scripts de gestion du blog

## 🖼️ Optimiser et ajouter une image

```bash
npm run blog:image <chemin-image> <article-slug> [nom-sortie]
```

### Exemples

```bash
# Ajouter une image de couverture
npm run blog:image ~/Downloads/photo.jpg indie-devs

# Ajouter une image avec un nom personnalisé
npm run blog:image ~/Downloads/screenshot.png indie-devs screenshot-1

# L'image sera automatiquement :
# - Redimensionnée à 1600px de large max
# - Compressée (qualité 85%)
# - Copiée dans content/blog/article-slug/
# - Copiée dans public/blog/article-slug/
# - Backup original créé (.original.ext)
```

### Arguments

- `<chemin-image>` : Chemin vers l'image source (relatif ou absolu, `~` supporté)
- `<article-slug>` : Slug de l'article (dossier dans content/blog/)
- `[nom-sortie]` : Nom optionnel (par défaut: "cover")

## 📋 Copier toutes les images

```bash
npm run blog:copy
```

Copie toutes les images de `/content/blog/` vers `/public/blog/` sans démarrer le serveur.

Utile pour :
- Régénérer les images de public/ après un nettoyage
- Vérifier que toutes les images sont bien copiées
- CI/CD ou scripts de build

## 🆕 Créer un nouvel article

```bash
# Créer le dossier et le fichier index.md
mkdir -p content/blog/mon-article
touch content/blog/mon-article/index.md

# Ajouter l'image de couverture
npm run blog:image ~/Downloads/cover.jpg mon-article
```

Template de base pour `index.md` :

```yaml
---
title: "Titre de l'article"
description: "Description courte pour le SEO (max 160 caractères)"
tags: ["Tag1", "Tag2", "Tag3"]
date: 2026-02-03
cover: ./cover.jpg
---

Contenu de l'article ici...
```

## 🔧 Notes techniques

- **Optimisation** : Utilise `sips` (macOS natif)
- **Format supportés** : .jpg, .jpeg, .png, .gif, .webp, .svg
- **Résolution max** : 1600px de large
- **Qualité JPEG** : 85%
- **Backups** : Les originaux sont sauvegardés avec l'extension `.original.*`
