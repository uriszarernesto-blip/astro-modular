// Site configuration with TypeScript types
import type { NavigationItem } from "./types";

// Aspect ratio options for post cards
export type AspectRatio = 
  | "16:9" 
  | "4:3"
  | "3:2"
  | "og"
  | "square"
  | "golden"
  | "custom";

export interface SiteConfig {
  // Site Information
  site: string;
  title: string;
  /** Homepage-specific meta title. Falls back to title if empty. */
  homepageTitle: string;
  description: string;
  author: string;
  language: string;
  faviconThemeAdaptive: boolean;
  defaultOgImageAlt: string;
  
  // Global Settings
  theme: "minimal" | "oxygen" | "atom" | "ayu" | "catppuccin" | "charcoal" | "dracula" | "everforest" | "flexoki" | "gruvbox" | "macos" | "nord" | "obsidian" | "rose-pine" | "sky" | "solarized" | "things" | "custom";
  customThemeFile?: string; // Filename in src/themes/custom/ (e.g., "my-cool-theme" for my-cool-theme.ts)
  availableThemes: "default" | Array<string>; // Control which themes users can select - "default" shows all built-in themes, array can include custom theme filenames
  fonts: {
    source: "local" | "cdn";
    families: {
      body: string;
      heading: string;
      mono: string;
    };
    display: "swap" | "fallback" | "optional";
  };
  layout: {
    contentWidth: string;
  };
  tableOfContents: {
    enabled: boolean;
    depth: number;
  };
  footer: {
    enabled: boolean;
    content: string;
    showSocialIconsInFooter: boolean;
  };
  // [CONFIG:HIDE_SCROLL_BAR]
  hideScrollBar: boolean;
  scrollToTop: boolean;
  featureButton: "mode" | "graph" | "theme" | "none";
  deployment: {
    platform: "netlify" | "vercel" | "github-pages" | "cloudflare-workers";
  };
  
  // Command Palette
  commandPalette: {
    enabled: boolean;
    shortcut: string;
    placeholder: string;
    search: {
      posts: boolean;
      pages: boolean;
      projects: boolean;
      docs: boolean;
    };
    sections: {
      quickActions: boolean;
      pages: boolean;
      social: boolean;
    };
    quickActions: {
      enabled: boolean;
      toggleMode: boolean;
      graphView: boolean;
      changeTheme: boolean;
    };
  };
  
  // Profile Picture
  profilePicture: {
    enabled: boolean;
    image: string;
    alt: string;
    size: "sm" | "md" | "lg";
    url?: string;
    placement: "footer" | "header";
    style: "circle" | "square" | "none";
  };
  
  // Navigation
  navigation: {
    showNavigation: boolean;
    style: "minimal" | "traditional";
    showMobileMenu: boolean;
    pages: NavigationItem[];
    social: Array<{ title: string; url: string; icon: string }>;
  };
  
  // Home Options
  homeOptions: {
    featuredPost: {
      enabled: boolean;
      type: "latest" | "featured";
      slug?: string; // Only used when type is "featured"
    };
    recentPosts: {
      enabled: boolean;
      count: number;
    };
    projects: {
      enabled: boolean;
      count: number;
    };
    docs: {
      enabled: boolean;
      count: number;
    };
    blurb: {
      placement: "above" | "below" | "none";
    };
  };
  
  // Post Options
  postOptions: {
    postsPerPage: number;
    readingTime: boolean;
    wordCount: boolean;
    tags: boolean;
    linkedMentions: {
      enabled: boolean;
      linkedMentionsCompact: boolean;
    };
    graphView: {
      enabled: boolean;
      showInSidebar: boolean;
      maxNodes: number;
      showOrphanedPosts: boolean;
    };
    postNavigation: boolean;
    showPostCardCoverImages: "all" | "featured" | "home" | "posts" | "featured-and-posts" | "none";
    postCardAspectRatio: AspectRatio;
    customPostCardAspectRatio?: string;
    comments: {
      enabled: boolean;
      provider: string;
      repo: string;
      repoId: string;
      category: string;
      categoryId: string;
      mapping: string;
      strict: string;
      reactions: string;
      metadata: string;
      inputPosition: string;
      theme: string;
      lang: string;
      loading: string;
    };
  };
  
  // Optional Content Types
  optionalContentTypes: {
    projects: boolean;
    docs: boolean;
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
// ASTRO MODULAR CONFIGURATION
// ═══════════════════════════════════════════════════════════════════════════════
// 
// ⚠️ IMPORTANT: Comment markers like // [CONFIG:KEY] are used by the Astro Modular
// Settings Obsidian plugin. Do not remove these markers or the plugin will not be
// able to update your configuration automatically.
// 
// Most settings have helpful comments explaining what they do.
// 
// ═══════════════════════════════════════════════════════════════════════════════
export const siteConfig: SiteConfig = {
  // Site Information
  // [CONFIG:SITE_URL]
  site: "https://astro-modular.netlify.app",
  // [CONFIG:SITE_TITLE]
  title: "MyBrain",
  // [CONFIG:HOMEPAGE_TITLE]
  homepageTitle: "MyBrain",
  // [CONFIG:SITE_DESCRIPTION]
  description: "Un blog flexible diseñado para usuarios de Obsidian.",
  // [CONFIG:SITE_AUTHOR]
  author: "Ernesto",
  // [CONFIG:SITE_LANGUAGE]
  language: "es",
  // [CONFIG:FAVICON_THEME_ADAPTIVE]
  faviconThemeAdaptive: true, // If true, favicon switches between favicon-dark.png and favicon-light.png based on browser's system theme preference. If false, always uses favicon.png
  // [CONFIG:DEFAULT_OG_IMAGE_ALT]
  defaultOgImageAlt: "Logo de MyBrain.", // Alt text for the default Open Graph image, public/open-graph.png

  // Global Settings
  // [CONFIG:THEME]
  theme: "oxygen", // Available themes: "minimal" | "oxygen" | "atom" | "ayu" | "catppuccin" | "charcoal" | "dracula" | "everforest" | "flexoki" | "gruvbox" | "macos" | "nord" | "obsidian" | "rose-pine" | "sky" | "solarized" | "things" | "custom"
  // [CONFIG:CUSTOM_THEME_FILE]
  customThemeFile: "custom", // Only used if theme is set to "custom" above. Filename in src/themes/custom/ (without .ts extension)
  // [CONFIG:AVAILABLE_THEMES]
  availableThemes: "default", // "default" to show all built-in themes, or array of theme names like ["oxygen", "minimal", "obsidianite"] to limit choices (can include custom theme filenames)
  fonts: {
    // [CONFIG:FONT_SOURCE]
    source: "local", // "local" for self-hosted @fontsource fonts, "cdn" for Google Fonts CDN
    families: {
      // [CONFIG:FONT_BODY]
      body: "Inter",      // Body text font family
      // [CONFIG:FONT_HEADING]
      heading: "Inter",   // Heading font family  
      // [CONFIG:FONT_MONO]
      mono: "JetBrains Mono", // Monospace font family
    },
    // [CONFIG:FONT_DISPLAY]
    display: "swap", // Font display strategy: "swap" (recommended), "fallback", or "optional"
  },
  layout: {
    // [CONFIG:LAYOUT_CONTENT_WIDTH]
    contentWidth: "45rem",
  },
  tableOfContents: {
    // [CONFIG:TABLE_OF_CONTENTS_ENABLED]
    enabled: true,
    // [CONFIG:TABLE_OF_CONTENTS_DEPTH]
    depth: 4, // Maximum heading depth to include in ToC (2-6, where 2=H2, 3=H3, etc.)
  },
  footer: {
    // [CONFIG:FOOTER_ENABLED]
    enabled: true,
    // [CONFIG:FOOTER_CONTENT]
    content: `Construido con el tema <a href="https://github.com/davidvkimball/astro-modular" target="_blank">Astro Modular</a>.`,
    // [CONFIG:FOOTER_SHOW_SOCIAL_ICONS]
    showSocialIconsInFooter: true,
  },
  //[CONFIG:HIDE_SCROLL_BAR]
  hideScrollBar: false,
  // [CONFIG:SCROLL_TO_TOP]
  scrollToTop: true,
  // [CONFIG:FEATURE_BUTTON]
  featureButton: "mode", // "mode" | "graph" | "theme" | "none"
  deployment: {
    // [CONFIG:DEPLOYMENT_PLATFORM]
    platform: "netlify", // "netlify" | "vercel" | "github-pages" | "cloudflare-workers" - sets redirect configuration for the chosen platform (Cloudflare Workers uses Workers-compatible config)
  },

  // Command Palette
  commandPalette: {
    // [CONFIG:COMMAND_PALETTE_ENABLED]
    enabled: true,
    // [CONFIG:COMMAND_PALETTE_SHORTCUT]
    shortcut: "ctrl+K",
    // [CONFIG:COMMAND_PALETTE_PLACEHOLDER]
    placeholder: "Buscar posts",
    search: {
      // [CONFIG:COMMAND_PALETTE_SEARCH_POSTS]
      posts: true,
      // [CONFIG:COMMAND_PALETTE_SEARCH_PAGES]
      pages: false,
      // [CONFIG:COMMAND_PALETTE_SEARCH_PROJECTS]
      projects: false,
      // [CONFIG:COMMAND_PALETTE_SEARCH_DOCS]
      docs: false,
    },
    sections: {
      // [CONFIG:COMMAND_PALETTE_SECTIONS_QUICK_ACTIONS]
      quickActions: true,
      // [CONFIG:COMMAND_PALETTE_SECTIONS_PAGES]
      pages: true,
      // [CONFIG:COMMAND_PALETTE_SECTIONS_SOCIAL]
      social: true,
    },
    quickActions: {
      // [CONFIG:COMMAND_PALETTE_QUICK_ACTIONS_ENABLED]
      enabled: true,
      // [CONFIG:COMMAND_PALETTE_QUICK_ACTIONS_TOGGLE_MODE]
      toggleMode: true,
      // [CONFIG:COMMAND_PALETTE_QUICK_ACTIONS_GRAPH_VIEW]
      graphView: true,
      // [CONFIG:COMMAND_PALETTE_QUICK_ACTIONS_CHANGE_THEME]
      changeTheme: true,
    },
  },

  // Profile Picture
  profilePicture: {
    // [CONFIG:PROFILE_PICTURE_ENABLED]
    enabled: false, 
    // [CONFIG:PROFILE_PICTURE_IMAGE]
    image: "/profile.jpg", // Path to your profile image (place in public/ directory)
    // [CONFIG:PROFILE_PICTURE_ALT]
    alt: "Foto de perfil",
    // [CONFIG:PROFILE_PICTURE_SIZE]
    size: "md", // "sm" (32px), "md" (48px), or "lg" (64px) - only affects footer placement
    // [CONFIG:PROFILE_PICTURE_URL]
    url: "", // Optional
    // [CONFIG:PROFILE_PICTURE_PLACEMENT]
    placement: "footer", // "footer" or "header"
    // [CONFIG:PROFILE_PICTURE_STYLE]
    style: "circle", // "circle", "square", or "none"
  },

  // Navigation
  navigation: {
    // [CONFIG:NAVIGATION_SHOW_NAVIGATION]
    showNavigation: true,
    // [CONFIG:NAVIGATION_STYLE]
    style: "traditional", // 'minimal' or 'traditional'
    // [CONFIG:NAVIGATION_SHOW_MOBILE_MENU]
    showMobileMenu: true,
    // [CONFIG:NAVIGATION_PAGES]
    pages: [
      { title: "Blogs", url: "/posts/",
        children: [
          { title: "Todos los posts", url: "/posts/" },
          { title: "Biodanza", url: "/posts/biodanza/" },
          { title: "Literatura", url: "/posts/literatura/" },
          { title: "Tecnología", url: "/posts/tecnologia/" },
          { title: "Bienestar", url: "/posts/bienestar/" }
        ] },
      { title: "Documentación", url: "/docs/" },
      { title: "Acerca de", url: "/about/",
        children: [
          { title: "Política de Privacidad", url: "/privacy-policy/" }
        ] },
      { title: "GitHub", url: "https://github.com/uriszarernesto-blip/astro-modular" }
    ],
    // [CONFIG:NAVIGATION_SOCIAL]
    social: [
      {
        title: "X",
        url: "https://x.com/splitzforx",
        icon: "x-twitter",
      },
      {
        title: "GitHub",
        url: "https://github.com/uriszarernesto-blip",
        icon: "github",
      },
    ],
  },

  // Optional Content Types - Enable/disable optional content sections (takes priority over homeOptions)
  optionalContentTypes: {
    // [CONFIG:OPTIONAL_CONTENT_TYPES_PROJECTS]
    projects: true, // Enable projects section
    // [CONFIG:OPTIONAL_CONTENT_TYPES_DOCS]
    docs: true, // Enable documentation section
  },

  // Home Options
  homeOptions: {
    featuredPost: {
      // [CONFIG:HOME_OPTIONS_FEATURED_POST_ENABLED]
      enabled: true, // Show featured post on homepage
      // [CONFIG:HOME_OPTIONS_FEATURED_POST_TYPE]
      type: "latest", // "latest" or "featured"
      // [CONFIG:HOME_OPTIONS_FEATURED_POST_SLUG]
      slug: "guia-de-inicio", // Slug of post after '/posts/' to be featured (e.g. "post-title"). Only used when type is "featured"
    },
    recentPosts: {
      // [CONFIG:HOME_OPTIONS_RECENT_POSTS_ENABLED]
      enabled: true, // Show recent posts on homepage
      // [CONFIG:HOME_OPTIONS_RECENT_POSTS_COUNT]
      count: 7, // Number of recent posts to show
    },
    projects: {
      // [CONFIG:HOME_OPTIONS_PROJECTS_ENABLED]
      enabled: true, // Show featured projects on homepage
      // [CONFIG:HOME_OPTIONS_PROJECTS_COUNT]
      count: 2, // Number of projects to show
    },
    docs: {
      // [CONFIG:HOME_OPTIONS_DOCS_ENABLED]
      enabled: true, // Show featured docs on homepage
      // [CONFIG:HOME_OPTIONS_DOCS_COUNT]
      count: 3, // Number of docs to show
    },
    blurb: {
      // [CONFIG:HOME_OPTIONS_BLURB_PLACEMENT]
      placement: "below", // 'above' (at the top), 'below' (after content), or 'none' (disabled)
    },
  },

  // Post Options
  postOptions: {
    // [CONFIG:POST_OPTIONS_POSTS_PER_PAGE]
    postsPerPage: 6,
    // [CONFIG:POST_OPTIONS_READING_TIME]
    readingTime: true,
    // [CONFIG:POST_OPTIONS_WORD_COUNT]
    wordCount: true,
    // [CONFIG:POST_OPTIONS_TAGS]
    tags: true,
    linkedMentions: {
      // [CONFIG:POST_OPTIONS_LINKED_MENTIONS_ENABLED]
      enabled: true,
      // [CONFIG:POST_OPTIONS_LINKED_MENTIONS_COMPACT]
      linkedMentionsCompact: false,
    },
    graphView: {
      // [CONFIG:POST_OPTIONS_GRAPH_VIEW_ENABLED]
      enabled: true,
      // [CONFIG:POST_OPTIONS_GRAPH_VIEW_SHOW_IN_SIDEBAR]
      showInSidebar: true,
      // [CONFIG:POST_OPTIONS_GRAPH_VIEW_MAX_NODES]
      maxNodes: 100,
      // [CONFIG:POST_OPTIONS_GRAPH_VIEW_SHOW_ORPHANED_POSTS]
      showOrphanedPosts: true,
    },
    // [CONFIG:POST_OPTIONS_POST_NAVIGATION]
    postNavigation: true,
    // [CONFIG:POST_OPTIONS_SHOW_POST_CARD_COVER_IMAGES]
    showPostCardCoverImages: "featured-and-posts", // "all" | "featured" | "home" | "posts" | "featured-and-posts" | "none"
    // [CONFIG:POST_OPTIONS_POST_CARD_ASPECT_RATIO]
    postCardAspectRatio: "og", // "16:9" | "4:3" | "3:2" | "og" | "square" | "golden" | "custom"
    // [CONFIG:POST_OPTIONS_CUSTOM_POST_CARD_ASPECT_RATIO]
    customPostCardAspectRatio: "2.5/1", // Only used when postCardAspectRatio is "custom" (e.g., "2.5/1")
    comments: {
      // [CONFIG:POST_OPTIONS_COMMENTS_ENABLED]
      enabled: false,
      // [CONFIG:POST_OPTIONS_COMMENTS_PROVIDER]
      provider: "giscus",
      // [CONFIG:POST_OPTIONS_COMMENTS_REPO]
      repo: "",
      // [CONFIG:POST_OPTIONS_COMMENTS_REPO_ID]
      repoId: "",
      // [CONFIG:POST_OPTIONS_COMMENTS_CATEGORY]
      category: "",
      // [CONFIG:POST_OPTIONS_COMMENTS_CATEGORY_ID]
      categoryId: "",
      // [CONFIG:POST_OPTIONS_COMMENTS_MAPPING]
      mapping: "",
      // [CONFIG:POST_OPTIONS_COMMENTS_STRICT]
      strict: "",
      // [CONFIG:POST_OPTIONS_COMMENTS_REACTIONS]
      reactions: "",
      // [CONFIG:POST_OPTIONS_COMMENTS_METADATA]
      metadata: "",
      // [CONFIG:POST_OPTIONS_COMMENTS_INPUT_POSITION]
      inputPosition: "",
      // [CONFIG:POST_OPTIONS_COMMENTS_THEME]
      theme: "",
      // [CONFIG:POST_OPTIONS_COMMENTS_LANG]
      lang: "",
      // [CONFIG:POST_OPTIONS_COMMENTS_LOADING]
      loading: "",
    },
  },
};

// Utility functions
export function getFeature(feature: keyof Omit<SiteConfig["postOptions"], "postsPerPage" | "showPostCardCoverImages" | "postCardAspectRatio" | "customPostCardAspectRatio" | "linkedMentions" | "graphView" | "comments">): boolean {
  return siteConfig.postOptions[feature];
}

export function getCommandPaletteShortcut(): string {
  return siteConfig.commandPalette.shortcut;
}

export function getContentWidth(): string {
  return siteConfig.layout.contentWidth;
}

export function getTheme(): "minimal" | "oxygen" | "atom" | "ayu" | "catppuccin" | "charcoal" | "dracula" | "everforest" | "flexoki" | "gruvbox" | "macos" | "nord" | "obsidian" | "rose-pine" | "sky" | "solarized" | "things" | "custom" {
  return siteConfig.theme;
}

export function getPostCardAspectRatio(): string {
  const { postCardAspectRatio, customPostCardAspectRatio } = siteConfig.postOptions;
  
  switch (postCardAspectRatio) {
    case "16:9":
      return "16 / 9";
    case "4:3":
      return "4 / 3";
    case "3:2":
      return "3 / 2";
    case "og":
      return "1.91 / 1";
    case "square":
      return "1 / 1";
    case "golden":
      return "1.618 / 1";
    case "custom":
      return customPostCardAspectRatio || "1.91 / 1"; // Fallback to OpenGraph if custom not provided
    default:
      return "1.91 / 1"; // Default to OpenGraph
  }
}

export function getHeadingFont(): string {
  return siteConfig.fonts.families.heading;
}

export function getProseFont(): string {
  return siteConfig.fonts.families.body;
}

export function getTableOfContentsDepth(): number {
  return siteConfig.tableOfContents.depth;
}

export function getTableOfContentsEnabled(): boolean {
  return siteConfig.tableOfContents.enabled;
}

export function getFontFamily(fontName: string): string {
  // Convert font name to CSS font-family with fallbacks
  const fontMap: Record<string, string> = {
    'Inter': "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    'Roboto': "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    'Open Sans': "'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    'Lato': "'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    'Poppins': "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    'Source Sans Pro': "'Source Sans Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    'Nunito': "'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    'Montserrat': "'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    'Playfair Display': "'Playfair Display', Georgia, 'Times New Roman', serif",
    'Merriweather': "'Merriweather', Georgia, 'Times New Roman', serif",
    'Lora': "'Lora', Georgia, 'Times New Roman', serif",
    'Crimson Text': "'Crimson Text', Georgia, 'Times New Roman', serif",
    'PT Serif': "'PT Serif', Georgia, 'Times New Roman', serif",
    'Libre Baskerville': "'Libre Baskerville', Georgia, 'Times New Roman', serif",
    'Fira Code': "'Fira Code', 'Monaco', 'Consolas', 'Courier New', monospace",
    'JetBrains Mono': "'JetBrains Mono', 'Monaco', 'Consolas', 'Courier New', monospace",
    'Source Code Pro': "'Source Code Pro', 'Monaco', 'Consolas', 'Courier New', monospace",
    'IBM Plex Mono': "'IBM Plex Mono', 'Monaco', 'Consolas', 'Courier New', monospace",
    'Cascadia Code': "'Cascadia Code', 'Monaco', 'Consolas', 'Courier New', monospace",
  };
  
  return fontMap[fontName] || `'${fontName}', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;
}

export function getGoogleFontsUrl(headingFont: string, bodyFont: string): string {
  // Google Fonts that are commonly used and available
  const googleFonts = [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 'Poppins', 'Source Sans Pro', 
    'Nunito', 'Montserrat', 'Playfair Display', 'Merriweather', 'Lora', 
    'Crimson Text', 'PT Serif', 'Libre Baskerville', 'Fira Code', 
    'JetBrains Mono', 'Source Code Pro', 'IBM Plex Mono', 'Cascadia Code'
  ];
  
  const fonts = new Set<string>();
  
  // Add fonts if they're Google Fonts
  if (googleFonts.includes(headingFont)) {
    fonts.add(headingFont);
  }
  if (googleFonts.includes(bodyFont)) {
    fonts.add(bodyFont);
  }
  
  // If no Google Fonts are needed, return empty string
  if (fonts.size === 0) {
    return '';
  }
  
  // Generate Google Fonts URL
  const fontList = Array.from(fonts).map(font => {
    // Add common weights for each font
    const weights = font.includes('Mono') ? '300;400;500;600;700' : '300;400;500;600;700';
    return `${font.replace(/\s+/g, '+')}:wght@${weights}`;
  }).join('&family=');
  
  return `https://fonts.googleapis.com/css2?family=${fontList}&display=swap`;
}

// Font loading utilities
export function getFontSource(): "local" | "cdn" {
  return siteConfig.fonts.source;
}

export function getFontDisplay(): "swap" | "fallback" | "optional" {
  return siteConfig.fonts.display;
}

// Theme display name utility for UI formatting
export function getThemeDisplayName(themeName: string): string {
  // Special cases for proper formatting
  const specialCases: Record<string, string> = {
    'rose-pine': 'Rosé Pine',
    'macos': 'macOS'
  };
  
  // Return special case if it exists
  if (specialCases[themeName]) {
    return specialCases[themeName];
  }
  
  // General formatting: capitalize first letter and replace hyphens with spaces
  return themeName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function getFontFamilies() {
  return siteConfig.fonts.families;
}

export function shouldLoadLocalFonts(): boolean {
  return siteConfig.fonts.source === "local";
}

export function shouldLoadCdnFonts(): boolean {
  return siteConfig.fonts.source === "cdn";
}

// Validation function for siteConfig
function validateSiteConfig(config: SiteConfig): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Required fields
  if (!config.site || !config.site.startsWith('http')) {
    errors.push('La URL del sitio falta o es inválida. Por favor, establece una URL completa como "https://tudominio.com" en el campo site.');
  }
  if (!config.title || config.title.trim() === '') {
    errors.push('El título del sitio es obligatorio y no puede estar vacío. Establece un título descriptivo para tu blog.');
  }
  if (!config.description || config.description.trim() === '') {
    errors.push('La descripción del sitio es obligatoria y no puede estar vacía. Establece una breve descripción de tu blog.');
  }
  if (!config.author || config.author.trim() === '') {
    errors.push('El nombre del autor es obligatorio y no puede estar vacío. Establece tu nombre o el autor del blog.');
  }

  // Theme validation
  const validThemes = ['minimal', 'oxygen', 'atom', 'ayu', 'catppuccin', 'charcoal', 'dracula', 'everforest', 'flexoki', 'gruvbox', 'macos', 'nord', 'obsidian', 'rose-pine', 'sky', 'solarized', 'things', 'custom'];
  if (!validThemes.includes(config.theme)) {
    errors.push(`Tema seleccionado inválido: "${config.theme}". Choose from: Minimal, Oxygen, Atom, Ayu, Catppuccin, Charcoal, Dracula, Everforest, Flexoki, Gruvbox, macOS, Nord, Obsidian, Rose Pine, Sky, Solarized, or Things. For custom themes, use "custom" and set customThemeFile.`);
  }
  if (config.theme === 'custom') {
    if (!config.customThemeFile || config.customThemeFile.trim() === '') {
      errors.push('El archivo de tema personalizado es obligatorio cuando el tema está establecido en "custom". Establece customThemeFile al nombre del archivo (sin extensión .ts) en src/themes/custom/');
    }
  }

  // Available themes validation
  if (config.availableThemes !== 'default' && !Array.isArray(config.availableThemes)) {
    errors.push('availableThemes debe ser "default" o un array de nombres de temas.');
  }
  if (Array.isArray(config.availableThemes)) {
    if (config.availableThemes.length === 0) {
      errors.push('El array availableThemes no puede estar vacío. Usa "default" para mostrar todos los temas integrados o especifica nombres de temas en el array.');
    }
    // Note: We can't validate custom theme files exist at build time since they're dynamic
    // The runtime will handle missing custom theme files gracefully
  }

  // Font configuration validation
  if (!['local', 'cdn'].includes(config.fonts.source)) {
    errors.push(`La fuente de las tipografías debe ser "local" (fuentes auto-hospedadas) o "cdn" (Google Fonts). Valor actual "${config.fonts.source}" is invalid.`);
  }
  if (!config.fonts.families.body || config.fonts.families.body.trim() === '') {
    errors.push('La familia de fuentes del cuerpo es obligatoria. Establece fonts.families.body a un nombre de fuente válido como "Inter", "Roboto", o "Open Sans".');
  }
  if (!config.fonts.families.heading || config.fonts.families.heading.trim() === '') {
    errors.push('La familia de fuentes de encabezados es obligatoria. Establece fonts.families.heading a un nombre de fuente válido como "Inter", "Roboto", o "Playfair Display".');
  }
  if (!config.fonts.families.mono || config.fonts.families.mono.trim() === '') {
    errors.push('La familia de fuentes monoespaciada es obligatoria. Establece fonts.families.mono a un nombre de fuente válido como "JetBrains Mono", "Fira Code", o "Source Code Pro".');
  }
  if (!['swap', 'fallback', 'optional'].includes(config.fonts.display)) {
    errors.push('La estrategia de visualización de fuentes debe ser: "swap", "fallback", u "optional". El valor actual es inválido.');
  }

  // Numeric validations
  if (config.postOptions.postsPerPage < 1 || config.postOptions.postsPerPage > 50) {
    errors.push(`Los posts por página deben estar entre 1 y 50. El valor actual es ${config.postOptions.postsPerPage}. Ajusta postOptions.postsPerPage.`);
  }
  if (config.tableOfContents.depth < 2 || config.tableOfContents.depth > 6) {
    errors.push(`La profundidad de la tabla de contenidos debe estar entre 2 y 6 (donde 2=H2, 3=H3, etc.). El valor actual es ${config.tableOfContents.depth}. Ajusta tableOfContents.depth.`);
  }
  if (config.homeOptions.recentPosts.count < 1) {
    errors.push('El conteo de posts recientes debe ser al menos 1. Ajusta homeOptions.recentPosts.count.');
  }
  if (config.homeOptions.projects.count < 1) {
    errors.push('El conteo de proyectos debe ser al menos 1. Ajusta homeOptions.projects.count.');
  }
  if (config.homeOptions.docs.count < 1) {
    errors.push('El conteo de documentación debe ser al menos 1. Ajusta homeOptions.docs.count.');
  }

  // Content width validation
  if (!config.layout.contentWidth || !config.layout.contentWidth.match(/^\d+(\.\d+)?(rem|px|em)$/)) {
    errors.push(`El ancho del contenido debe ser un valor de longitud CSS válido como "45rem", "800px", o "90em". Valor actual "${config.layout.contentWidth}" is invalid.`);
  }

  // Navigation style validation
  if (!['minimal', 'traditional'].includes(config.navigation.style)) {
    errors.push(`El estilo de navegación debe ser "minimal" o "traditional". Valor actual "${config.navigation.style}" is invalid.`);
  }

  // Cover image options validation
  const validCoverImageOptions = ['all', 'featured', 'home', 'posts', 'featured-and-posts', 'none'];
  if (!validCoverImageOptions.includes(config.postOptions.showPostCardCoverImages)) {
    errors.push(`Mostrar imágenes de portada en tarjetas de posts debe ser: "all", "featured", "home", "posts", "featured-and-posts", o "none". Valor actual "${config.postOptions.showPostCardCoverImages}" is invalid.`);
  }

  // Aspect ratio validation
  const validAspectRatios = ['16:9', '4:3', '3:2', 'og', 'square', 'golden', 'custom'];
  if (!validAspectRatios.includes(config.postOptions.postCardAspectRatio)) {
    errors.push(`La relación de aspecto de la tarjeta de post debe ser: "16:9", "4:3", "3:2", "og", "square", "golden", o "custom". Valor actual "${config.postOptions.postCardAspectRatio}" is invalid.`);
  }

  // Custom aspect ratio validation
  if (config.postOptions.postCardAspectRatio === 'custom') {
    if (!config.postOptions.customPostCardAspectRatio || !config.postOptions.customPostCardAspectRatio.match(/^\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?$/)) {
      errors.push(`La relación de aspecto personalizada debe proporcionarse en formato "ancho / alto" (ej., "2.5 / 1") cuando postCardAspectRatio es "custom". Valor actual "${config.postOptions.customPostCardAspectRatio}" is invalid.`);
    }
  }

  // Home options validation
  if (!['above', 'below', 'none'].includes(config.homeOptions.blurb.placement)) {
    errors.push(`La ubicación del blurb de inicio debe ser "above", "below", o "none". Valor actual "${config.homeOptions.blurb.placement}" is invalid.`);
  }
  
  // Featured post validation
  if (!['latest', 'featured'].includes(config.homeOptions.featuredPost.type)) {
    errors.push(`El tipo de post destacado debe ser "latest" o "featured". Valor actual "${config.homeOptions.featuredPost.type}" is invalid.`);
  }
  
  // Only validate slug when type is "featured" - slug is optional when type is "latest"
  if (config.homeOptions.featuredPost.type === 'featured' && (!config.homeOptions.featuredPost.slug || config.homeOptions.featuredPost.slug.trim() === '')) {
    errors.push('El slug del post destacado es obligatorio cuando el tipo es "featured". Establece homeOptions.featuredPost.slug al slug del post (la parte después de /posts/ en la URL).');
  }

  // Language validation
  if (!config.language || !config.language.match(/^[a-z]{2}(-[A-Z]{2})?$/)) {
    errors.push('El idioma debe ser un código de idioma válido como "es" o "es-ES". El valor actual es inválido.');
  }

  // Footer validation
  if (typeof config.footer.enabled !== 'boolean') {
    errors.push('La configuración de activación del footer debe ser un valor booleano (true o false).');
  }
  if (config.footer.enabled && (!config.footer.content || config.footer.content.trim() === '')) {
    errors.push('El contenido del footer es obligatorio cuando el footer está activado. Establece footer.content a tu texto de footer.');
  }
  if (typeof config.footer.showSocialIconsInFooter !== 'boolean') {
    errors.push('La configuración de iconos sociales en el footer debe ser un valor booleano (true o false).');
  }

  // Profile picture validation
  if (config.profilePicture.enabled) {
    if (!config.profilePicture.image || config.profilePicture.image.trim() === '') {
      errors.push('La ruta de la imagen de perfil es obligatoria cuando profilePicture.enabled es true. Establece profilePicture.image a la ruta de tu imagen (ej., "/profile.jpg" en el directorio public/).');
    }
    if (!config.profilePicture.alt || config.profilePicture.alt.trim() === '') {
      errors.push('El texto alternativo de la imagen de perfil es obligatorio cuando profilePicture.enabled es true. Establece profilePicture.alt para describir tu imagen de perfil para accesibilidad.');
    }
    if (!['sm', 'md', 'lg'].includes(config.profilePicture.size)) {
      errors.push(`El tamaño de la imagen de perfil debe ser "sm" (32px), "md" (48px), o "lg" (64px). Valor actual "${config.profilePicture.size}" is invalid.`);
    }
    if (!['footer', 'header'].includes(config.profilePicture.placement)) {
      errors.push(`La ubicación de la imagen de perfil debe ser "footer" o "header". Valor actual "${config.profilePicture.placement}" is invalid.`);
    }
    if (!['circle', 'square', 'none'].includes(config.profilePicture.style)) {
      errors.push(`El estilo de la imagen de perfil debe ser "circle", "square", o "none". Valor actual "${config.profilePicture.style}" is invalid.`);
    }
        if (config.profilePicture.url && !config.profilePicture.url.startsWith('/') && !config.profilePicture.url.startsWith('http')) {
          errors.push(`La URL de la imagen de perfil debe ser una ruta válida que comience con "/" o "http". Valor actual "${config.profilePicture.url}" is invalid.`);
        }
        if (config.profilePicture.url && config.profilePicture.url.trim() === '') {
          errors.push('La URL de la imagen de perfil no puede estar vacía si se proporciona.');
        }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// Validate configuration on import
const validation = validateSiteConfig(siteConfig);
if (!validation.isValid) {
  throw new Error(`La configuración del sitio es inválida. Por favor, corrige los siguientes problemas:\n${validation.errors.join('\n')}`);
}

// Export the configuration as default
export default siteConfig;