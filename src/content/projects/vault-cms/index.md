---
title: Vault CMS
description: Usa Obsidian como sistema de gestión de contenido para tu sitio web de
  Astro.
type: project
lang: es-ES
draft: false
authors:
- Ernesto Uriszar
pubDate: '2025-08-25T00:00:00.000Z'
categories:
- Obsidian
- Astro
- Vault
- Template
repositoryUrl: null
projectUrl: https://github.com/davidvkimball/vault-cms
demoUrl: null
status: in-progress
featured: true
image: '[[glacier.png]]'
imageAlt: Glaciares azules y montañas.
hideTOC: false
showTOC: false
hideCoverImage: false
noIndex: false
---
## Descripción del Proyecto

Vault CMS (anteriormente Obsidian Astro Suite) es una colección de bóvedas de Obsidian preconfiguradas diseñadas para integrarse perfectamente con sitios estáticos de Astro. Proporciona una solución completa de gestión de contenido que cierra la brecha entre la toma de notas y la publicación web, con tres opciones de bóveda optimizadas: **Default**, **Minimal** y **Docs**.

## Filosofía

Vault CMS está construido sobre tres principios fundamentales:

1. **Experiencia de blogging con Astro plug-and-play** - Bóvedas preconfiguradas listas para uso inmediato
2. **Énfasis en personalización y modularidad** - Configuración flexible para diferentes casos de uso
3. **Paridad visual entre backend y frontend** - Flujo de trabajo fluido desde Obsidian hasta la publicación en Astro

## Opciones de Bóveda

### Default
Optimizado para blogs de Astro de propósito general, configurado para el tema de blog Slate.

### Minimal
Optimizado para temas minimalistas de Astro, priorizando el minimalismo visual y la escritura sin distracciones, configurado para el tema Chiri.

### Docs
Optimizado para Starlight y otros temas de Astro enfocados en documentación.

## Plugins de la Comunidad Incluidos

### Gestión Central de Contenido
- **Astro Composer**: Creación y gestión automatizada de posts con generación de slugs en kebab-case
- **Bases CMS**: Página de inicio tipo CMS usando Obsidian Bases para gestión de contenido
- **Homepage**: Experiencia de página de inicio personalizable
- **Default New Tab Page**: Vista de directorio tipo CMS de todos los posts del blog

### Gestión de Imágenes y Medios
- **Image Inserter**: Trae imágenes de Unsplash u otras fuentes con `CTRL + '`
- **Paste Image Rename**: Renombrado automático en kebab-case, amigable con SEO
- **Paste Image Into Property**: Inserta imágenes directamente en propiedades del frontmatter

### Organización de Contenido
- **Property Over Filename**: Usa la propiedad `title` como identificador principal en lugar del nombre de archivo
- **Tag Wrangler**: Gestión y organización masiva de etiquetas

### Escritura y Edición
- **Editing Toolbar**: Barra de herramientas estilo Microsoft Word para edición de markdown
- **SEO**: Herramienta de auditoría de contenido para optimización de motores de búsqueda
- **Simple Banner**: Visualización automática de banner para posts con imágenes de portada

### Tema y Personalización
- **Simple Focus**: Simplifica el explorador de archivos a directorios relevantes
- **Zen Mode**: Modo de escritura a pantalla completa (`CTRL + SHIFT + Z`)
- **Status Bar Organizer**: Personaliza el diseño de la barra de estado

### Publicación y Flujo de Trabajo
- **Git**: Funcionalidad opcional de publicación instantánea a través del plugin Git (`CTRL + SHIFT + S`)
- **Settings Search**: Búsqueda global para todos los ajustes de Obsidian

## Características Clave

- **Configuración Plug-and-Play**: Bóvedas preconfiguradas listas para uso inmediato con plugins y ajustes optimizados
- **Página de Inicio Tipo CMS**: Vista "Home Base" mostrando todos los posts en orden cronológico inverso con edición masiva
- **Integración con Astro**: Flujo de trabajo fluido desde Obsidian hasta la publicación en Astro sin conversión de enlaces
- **Atajos Optimizados**: Atajos de teclado personalizados diseñados para flujos de trabajo de Astro (ver [Guía de Vault](/posts/vault-cms-guide))
- **Integración con Git**: Funcionalidad opcional de publicación instantánea a través del plugin Git
- **Paridad Visual**: El tema Oxygen coincide con el estilo del frontend para una experiencia consistente

## Configuración Predeterminada

- Se usan enlaces de Markdown en lugar de wikilinks
- Ubicación predeterminada para nuevas notas establecida por bóveda
- Guías de indentación deshabilitadas
- Atajos de teclado personalizados optimizados para flujos de trabajo de Astro

## Implementación Técnica

El conjunto está construido sobre el ecosistema de plugins de Obsidian y diseñado para trabajar con el sistema de colecciones de contenido de Astro. Proporciona un entorno de desarrollo completo para creadores de contenido que quieren usar Obsidian como su herramienta principal de escritura, con integración fluida que no requiere conversión de enlaces ni configuración manual.

## Instalación y Configuración

1. Clona o descarga tu tema de Astro elegido
2. Clona o descarga el repositorio de Vault CMS
3. Abre la carpeta de la versión que quieras (Default, Minimal o Docs)
4. Copia los contenidos en la carpeta `src/content` de tu proyecto de Astro
5. Abre Obsidian y selecciona "Open folder as vault", eligiendo la carpeta con el directorio `.obsidian`

## Estado del Proyecto

Este proyecto se mantiene activamente y proporciona una solución completa para la gestión de contenido basada en Obsidian con flujos de trabajo de publicación de Astro. El conjunto está diseñado para funcionar perfectamente con los ejemplos anteriores y [Astro Modular](https://github.com/davidvkimball/astro-modular) pero puede integrarse en cualquier proyecto de Astro.

<a href="https://github.com/davidvkimball/vault-cms" class="no-styling no-underline" target="_blank"><button class="btn btn-primary w-full">  
    Ver Proyecto  
  </button></a>
