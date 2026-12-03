import type { BlogPost } from "./blogTypes";
import { TOOLS_CONFIG } from "./toolsConfig";
import { SEO_CLUSTER_BLOG_POSTS } from "./blogConfigSeoClusters";

/**
 * Per-tool "how to use X" posts repeated the tool page (same steps, same formula,
 * same closing tips). They are not published. The tool page is the guide.
 */
export const TOOL_GUIDE_BLOG_POSTS: BlogPost[] = [];

const AUTO_GUIDE_SLUGS = new Set<string>([
  ...SEO_CLUSTER_BLOG_POSTS.map((p) => p.slug),
  ...TOOL_GUIDE_BLOG_POSTS.map((p) => p.slug),
]);

/** Prefer a hand-written article. Never point a tool page at a template guide. */
export function buildToolToBlogMap(allPosts: BlogPost[]): Map<string, string> {
  const map = new Map<string, string>();
  const editorial = allPosts.filter((p) => !AUTO_GUIDE_SLUGS.has(p.slug));

  for (const tool of TOOLS_CONFIG) {
    const featured = editorial.find((p) => p.featuredToolSlug === tool.slug);
    if (featured) {
      map.set(tool.slug, featured.slug);
      continue;
    }

    const primary = editorial.find((p) => p.relatedTools[0] === tool.slug);
    if (primary) {
      map.set(tool.slug, primary.slug);
      continue;
    }

    const any = editorial.find((p) => p.relatedTools.includes(tool.slug));
    if (any) map.set(tool.slug, any.slug);
  }

  return map;
}
