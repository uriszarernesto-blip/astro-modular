#!/usr/bin/env node

/**
 * Graph Data Generation Script
 * Generates graph data for the local graph feature by analyzing post connections.
 * Uses standard 'yaml' library for robust frontmatter parsing and alias resolution.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { parse as parseYaml } from "yaml";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, "..");

// Configuration
const OUTPUT_DIR = join(projectRoot, "public", "graph");
const OUTPUT_FILE = join(OUTPUT_DIR, "graph-data.json");
const isDev = process.env.NODE_ENV !== "production" && !process.argv.includes("--production");

const log = {
  info: (...args) => isDev && console.log(...args),
  error: (...args) => console.error(...args),
  warn: (...args) => console.warn(...args),
};

if (!existsSync(OUTPUT_DIR)) {
  mkdirSync(OUTPUT_DIR, { recursive: true });
}

function getMaxNodesFromConfig() {
  try {
    const configPath = join(projectRoot, "src", "config.ts");
    const configContent = readFileSync(configPath, "utf-8");
    const maxNodesMatch = configContent.match(/maxNodes:\s*(\d+)/);
    return maxNodesMatch ? parseInt(maxNodesMatch[1], 10) : 100;
  } catch (error) {
    log.warn("Could not read config file, using default maxNodes: 100");
    return 100;
  }
}

function generateNodeId(filePath, collectionType) {
  let id = filePath.replace(`src/content/${collectionType}/`, "");
  id = id.replace(".md", "").replace("/index", "");
  id = id.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
  return id;
}

/**
 * Resolve a wikilink text to a valid post ID by checking slugs and aliases
 */
function resolvePostId(linkText, allPosts) {
  const normalized = linkText.toLowerCase().trim();
  
  // 1. Direct match with post ID or slug
  const directMatch = allPosts.find(p => 
    p.id.toLowerCase() === normalized || 
    p.data.slug?.toLowerCase() === normalized
  );
  if (directMatch) return directMatch.id;

  // 2. Match with aliases array
  for (const post of allPosts) {
    const aliases = Array.isArray(post.data.aliases) ? post.data.aliases : [];
    if (aliases.some(a => a.toLowerCase() === normalized)) {
      return post.id;
    }
  }

  // 3. Fallback: generate ID from link text (original behavior)
  return generateNodeId(linkText, "posts");
}

function extractWikilinks(content) {
  const matches = [];
  const wikilinkRegex = /!?\[\[([^\]]+)\]\]/g;
  let match;

  while ((match = wikilinkRegex.exec(content)) !== null) {
    const [fullMatch, linkContent] = match;
    if (fullMatch.startsWith("!")) continue; // Skip image wikilinks

    const [link, displayText] = linkContent.includes("|")
      ? linkContent.split("|", 2)
      : [linkContent, linkContent];

    const anchorIndex = link.indexOf("#");
    const baseLink = anchorIndex === -1 ? link : link.substring(0, anchorIndex);

    matches.push({ 
      link: baseLink.trim(), 
      display: displayText.trim() 
    });
  }
  return matches;
}

function extractStandardLinks(content) {
  const matches = [];
  const markdownLinkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let match;

  while ((match = markdownLinkRegex.exec(content)) !== null) {
    const [, displayText, url] = match;
    if (isInternalLink(url)) {
      const { linkText } = extractLinkTextFromUrl(url);
      if (linkText) {
        const isPostLink =
          linkText.startsWith("posts/") ||
          url.startsWith("/posts/") ||
          url.endsWith(".md") ||
          (!linkText.includes("/") && !url.startsWith("/"));

        if (isPostLink) {
          matches.push({ link: linkText.trim(), display: displayText.trim() });
        }
      }
    }
  }
  return matches;
}

function isInternalLink(url) {
  url = url.trim();
  return !(
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("mailto:") ||
    url.startsWith("#")
  ) && (url.endsWith(".md") || url.startsWith("/posts/") || url.startsWith("posts/") || !url.includes("/"));
}

function extractLinkTextFromUrl(url) {
  url = url.trim();
  const anchorIndex = url.indexOf("#");
  const link = anchorIndex === -1 ? url : url.substring(0, anchorIndex);
  const anchor = anchorIndex === -1 ? null : url.substring(anchorIndex + 1);

  let linkText = link
    .replace(/^\/?posts\//, "")
    .replace(/\.md$/, "")
    .replace(/\/index$/, "");

  if (!link.includes("/") || linkText) {
    return { linkText, anchor };
  }
  return { linkText: null, anchor: null };
}

function readContentFiles(dirPath) {
  const posts = [];
  try {
    const items = readdirSync(dirPath);
    for (const item of items) {
      const itemPath = join(dirPath, item);
      const stat = statSync(itemPath);

      if (stat.isDirectory()) {
        const indexPath = join(itemPath, "index.md");
        if (existsSync(indexPath)) {
          const content = readFileSync(indexPath, "utf-8");
          const parsed = parseMarkdownFile(content, item);
          if (parsed) posts.push(parsed);
        }
      } else if (item.endsWith(".md")) {
        const content = readFileSync(itemPath, "utf-8");
        const slug = item.replace(".md", "");
        const parsed = parseMarkdownFile(content, slug);
        if (parsed) posts.push(parsed);
      }
    }
  } catch (error) {
    log.error("Error reading content directory:", error);
  }
  return posts;
}

function parseMarkdownFile(content, slug) {
  try {
    const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!frontmatterMatch) return null;

    const [, frontmatterText, body] = frontmatterMatch;
    
    // ✅ Use standard YAML parser instead of custom implementation
    const data = parseYaml(frontmatterText);
    
    if (!data || typeof data !== "object") return null;

    return { id: slug, data, body };
  } catch (error) {
    log.warn(`Error parsing file ${slug}:`, error.message);
    return null;
  }
}

async function generateGraphData() {
  log.info("🔍 Analyzing post connections...");

  try {
    const maxNodes = getMaxNodesFromConfig();
    const postsDir = join(projectRoot, "src", "content", "posts");
    log.info("📁 Reading posts from:", postsDir);

    const posts = readContentFiles(postsDir);
    log.info(`📄 Found ${posts.length} posts`);

    const visiblePosts = posts.filter((post) => isDev || !post.data.draft);
    log.info(`📄 Processing ${visiblePosts.length} visible posts`);

    const nodes = [];
    const connections = [];

    for (const post of visiblePosts) {
      nodes.push({
        id: post.id,
        type: "post",
        title: post.data.title,
        slug: post.id,
        date: post.data.pubDate || post.data.date
          ? new Date(post.data.pubDate || post.data.date).toISOString()
          : new Date().toISOString(),
        connections: 0,
      });

      const allLinks = [...extractWikilinks(post.body), ...extractStandardLinks(post.body)];

      for (const link of allLinks) {
        // ✅ Resolve link using slugs AND aliases
        const resolvedId = resolvePostId(link.link, visiblePosts);
        const targetPost = visiblePosts.find((p) => p.id === resolvedId);
        
        if (targetPost && targetPost.id !== post.id) {
          connections.push({ source: post.id, target: targetPost.id, type: "link" });
          
          const sourceNode = nodes.find((n) => n.id === post.id);
          const targetNode = nodes.find((n) => n.id === targetPost.id);
          if (sourceNode) sourceNode.connections++;
          if (targetNode) targetNode.connections++;
        }
      }
    }

    let filteredNodes = nodes;
    let filteredConnections = connections;

    if (maxNodes && nodes.length > maxNodes) {
      const sortedPosts = nodes.sort((a, b) => {
        if (b.connections !== a.connections) return b.connections - a.connections;
        return new Date(b.date) - new Date(a.date);
      });
      filteredNodes = sortedPosts.slice(0, maxNodes);
      const selectedNodeIds = new Set(filteredNodes.map((n) => n.id));
      filteredConnections = connections.filter(
        (conn) => selectedNodeIds.has(conn.source) && selectedNodeIds.has(conn.target)
      );
    }

    const nodesForExport = filteredNodes.map(({ date, ...node }) => node);

    const graphData = {
      nodes: nodesForExport,
      connections: filteredConnections,
      metadata: {
        totalPosts: filteredNodes.length,
        totalConnections: filteredConnections.length,
        maxNodesApplied: maxNodes && nodes.length > maxNodes,
        originalNodeCount: nodes.length,
      },
    };

    writeFileSync(OUTPUT_FILE, JSON.stringify(graphData, null, 2));
    log.info("✅ Graph data generated successfully!");
    log.info(`📊 Stats: ${graphData.metadata.totalPosts} posts, ${graphData.metadata.totalConnections} connections`);
    log.info(`💾 Saved to: ${OUTPUT_FILE}`);
  } catch (error) {
    log.error("❌ Error generating graph data:", error);
    process.exit(1);
  }
}

generateGraphData();
