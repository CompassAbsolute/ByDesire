const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export default function robots() {
  // Answer engines (GPTBot, PerplexityBot, ClaudeBot…) fall under the wildcard
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api'] }],
    sitemap: `${site}/sitemap.xml`,
  };
}
