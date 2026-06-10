import type { Post } from "@/types";
import { visit } from "unist-util-visit";
import { getGlobalPostsCache } from "./internallinks";

// Utility functions
function createSlugFromTitle(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

function parseLinkWithAnchor(link: string): { link: string; anchor: string } {
  const anchorIndex = link.indexOf("#");
  if (anchorIndex === -1) {
    return { link, anchor: "" };
  }
  return {
    link: link.substring(0, anchorIndex),
    anchor: link.substring(anchorIndex + 1),
  };
}

function createAnchorSlug(anchor: string): string {
  return anchor
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

function decodeAnchorText(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

function capitalizeFirstLetter(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Enhanced post existence check with debug logging
function postExists(searchTerm: string, posts: any[]): { exists: boolean; slug: string } {
  if (!posts || posts.length === 0) {
    console.log(`🔍 [Wikilinks] No hay posts en el cache`);
    return { exists: false, slug: '' };
  }
  
  const normalizedSearch = searchTerm.toLowerCase().trim();
  console.log(`🔍 [Wikilinks] Buscando: "${searchTerm}" (normalizado: "${normalizedSearch}")`);
  
  // Try to find matching post
  for (const post of posts) {
    const postSlug = post.slug?.toLowerCase() || '';
    const postId = post.id?.toLowerCase() || '';
    const postTitle = post.data?.title?.toLowerCase() || '';
    const postFilename = post.id?.split('/').pop()?.toLowerCase() || '';
    const aliases = post.data?.aliases || [];
    
    console.log(`   📄 Verificando post: id="${postId}", slug="${postSlug}", filename="${postFilename}"`);
    
    // Check slug
    if (postSlug === normalizedSearch || postId === normalizedSearch) {
      console.log(`   ✅ Encontrado por slug/id: ${postSlug}`);
      return { exists: true, slug: postSlug };
    }
    
    // Check filename (without extension)
    if (postFilename === normalizedSearch || postFilename === normalizedSearch + '.md') {
      console.log(`   ✅ Encontrado por filename: ${postSlug}`);
      return { exists: true, slug: postSlug };
    }
    
    // Check title
    if (postTitle === normalizedSearch || createSlugFromTitle(postTitle) === normalizedSearch) {
      console.log(`   ✅ Encontrado por título: ${postSlug}`);
      return { exists: true, slug: postSlug };
    }
    
    // Check aliases
    if (Array.isArray(aliases)) {
      for (const alias of aliases) {
        if (alias.toLowerCase() === normalizedSearch) {
          console.log(`   ✅ Encontrado por alias: ${postSlug}`);
          return { exists: true, slug: postSlug };
        }
      }
    }
  }
  
  console.log(`   ❌ No encontrado: "${searchTerm}"`);
  return { exists: false, slug: '' };
}

// Smart remark plugin for wikilinks
export function remarkWikilinksSmart() {
  return function transformer(tree: any, file: any) {
    const posts = getGlobalPostsCache();
    console.log(`\n🔗 [Wikilinks] Procesando archivo: ${file.path || file.history?.[0] || 'desconocido'}`);
    console.log(`🔗 [Wikilinks] Posts en cache: ${posts?.length || 0}`);
    
    const nodesToReplace: Array<{
      parent: any;
      index: number;
      newChildren: any[];
    }> = [];

    visit(tree, "text", (node: any, index: any, parent: any) => {
      if (!node.value || typeof node.value !== "string") {
        return;
      }

      // Process wikilinks [[...]]
      const wikilinkRegex = /\[\[([^\]]+)\]\]/g;
      let match;
      const newChildren: any[] = [];
      let lastIndex = 0;
      let hasWikilinks = false;

      while ((match = wikilinkRegex.exec(node.value)) !== null) {
        hasWikilinks = true;
        const [fullMatch, content] = match;
        const [link, displayText] = content.includes("|")
          ? content.split("|", 2)
          : [content, null];

        console.log(`\n🔗 [Wikilinks] Encontrado: [[${content}]]`);

        // Add text before the wikilink
        if (match.index > lastIndex) {
          newChildren.push({
            type: "text",
            value: node.value.slice(lastIndex, match.index),
          });
        }

        const linkText = link.trim();
        const { link: baseLink, anchor } = parseLinkWithAnchor(linkText);
        
        // Determine display text
        let finalDisplayText = displayText ? displayText.trim() : linkText;
        
        // Capitalize first letter if no display text provided
        if (!displayText) {
          finalDisplayText = capitalizeFirstLetter(finalDisplayText.replace(/-/g, ' '));
        }

        // Check if this is a same-page anchor
        const isSamePageAnchor = linkText.startsWith("#") || baseLink === "";

        if (isSamePageAnchor) {
          console.log(`   → Es ancla de misma página`);
          // Same-page anchors always work
          const anchorText = linkText.startsWith("#") ? linkText.substring(1) : linkText;
          const decodedAnchor = decodeAnchorText(anchorText);
          const anchorSlug = createAnchorSlug(decodedAnchor);
          
          newChildren.push({
            type: "link",
            url: `#${anchorSlug}`,
            title: null,
            data: {
              hName: "a",
              hProperties: {
                className: ["wikilink"],
              },
            },
            children: [{ type: "text", value: finalDisplayText }],
          });
        } else {
          // Cross-page link - check if post exists
          const { exists, slug } = postExists(baseLink, posts);

          if (exists) {
            console.log(`   → Creando enlace a: /posts/${slug}`);
            // Post exists - create proper link
            let url = `/posts/${slug}`;
            
            if (anchor) {
              const anchorSlug = createAnchorSlug(anchor);
              url += `#${anchorSlug}`;
            }

            newChildren.push({
              type: "link",
              url: url,
              title: null,
              data: {
                hName: "a",
                hProperties: {
                  className: ["wikilink"],
                },
              },
              children: [{ type: "text", value: finalDisplayText }],
            });
          } else {
            console.log(`   → Post no existe, mostrando solo texto: ${finalDisplayText}`);
            // Post doesn't exist - just show formatted text
            newChildren.push({
              type: "text",
              value: finalDisplayText,
            });
          }
        }

        lastIndex = wikilinkRegex.lastIndex;
      }

      // Add remaining text
      if (lastIndex < node.value.length) {
        newChildren.push({
          type: "text",
          value: node.value.slice(lastIndex),
        });
      }

      if (hasWikilinks && parent && parent.children) {
        nodesToReplace.push({
          parent,
          index,
          newChildren,
        });
      }
    });

    // Replace nodes with wikilinks
    nodesToReplace.reverse().forEach(({ parent, index, newChildren }) => {
      if (parent && parent.children && Array.isArray(parent.children)) {
        parent.children.splice(index, 1, ...newChildren);
      }
    });
  };
}
