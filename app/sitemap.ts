import { getBlogPosts, getWorkEntries } from 'app/blog/utils'

export const baseUrl = 'https://deepgoyal.com'

export default async function sitemap() {
  let blogs = getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }))

  let work = getWorkEntries().map((entry) => ({
    url: `${baseUrl}/work/${entry.slug}`,
    lastModified: entry.metadata.startDate,
  }))

  let routes = ['', '/blog', '/work'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...blogs, ...work]
}
