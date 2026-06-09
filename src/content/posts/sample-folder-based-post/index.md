---
title: Ejemplo de Post Basado en Carpeta
description: Este es un post de prueba para demostrar el enfoque basado en carpetas,
  que difiere del basado en archivos al usar un archivo index.md y el nombre de la
  carpeta como slug.
type: post
lang: es-ES
draft: false
authors:
- Ernesto Uriszar
pubDate: '2025-09-08T00:00:00.000Z'
updatedDate: '2025-09-08T00:00:00.000Z'
categories: []
tags:
- astro
- basado-en-carpetas
featured: false
allowComments: true
share: true
image: '/attachments/cover.webp'
imageAlt: Una hermosa cascada de múltiples niveles que cae en un lago turquesa rodeado
  de un exuberante bosque verde.
canonicalUrl: null
aliases: []
noIndex: false
hideTOC: true
showTOC: false
hideCoverImage: false
---
Este es un post de prueba para demostrar cómo funciona el enfoque basado en carpetas. El nombre de la carpeta `sample-folder-post` debería convertirse en el slug para este post.

## Probando Referencias de Imágenes

Aquí hay una imagen que debería estar almacenada en la misma carpeta:

![Bosque.](forest.png)

Embed de imagen con markdown estándar:

```
![Bosque.](forest.png)
```

Embed de imagen con wikilink:

```
![[forest.png]]
```

No te preocupes, la carpeta `/post-title/attachment` también funciona.

![Bosque exuberante](attachments/lush-forest.jpg)

## Beneficios del Enfoque Basado en Carpetas

- **Organización**: Mantén todos los activos del post en un solo lugar
- **Mantenimiento**: Más fácil de gestionar archivos relacionados
- **Claridad**: Separación clara entre diferentes posts
- **Escalabilidad**: Mejor estructura para colecciones de contenido más grandes
