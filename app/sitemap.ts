import { MetadataRoute } from 'next'

// This would normally fetch from Supabase
// For now, we'll include static routes and add dynamic content fetching

const baseUrl = 'https://plansrow.com'

// Static pages
const staticPages = [
  '',
  '/about',
  '/contact',
  '/projects',
  '/blog',
  '/faq',
  '/resources',
  '/resources/what-is-3d-laser-scanning',
  '/resources/pricing-guide',
  '/services/3d-laser-scanning',
  '/services/bim-modeling',
  '/services/as-built-documentation',
  '/services/drafting-support',
  '/locations',
  '/locations/los-angeles',
  '/locations/san-francisco',
  '/locations/san-diego',
  '/locations/austin',
  '/locations/seattle',
  '/locations/fresno',
  '/locations/baltimore',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages sitemap entries
  const staticEntries: MetadataRoute.Sitemap = staticPages.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : route.includes('/services/') ? 0.9 : 0.8,
  }))

  // TODO: Fetch dynamic content from Supabase
  // const { data: projects } = await supabase.from('projects').select('slug, updated_at')
  // const { data: blogs } = await supabase.from('blogs').select('slug, updated_at').eq('published', true)
  
  // For now, we'll return just static pages
  // In production, you'd add dynamic entries like:
  // const projectEntries = projects?.map((project) => ({
  //   url: `${baseUrl}/projects/${project.slug}`,
  //   lastModified: new Date(project.updated_at),
  //   changeFrequency: 'monthly' as const,
  //   priority: 0.7,
  // })) || []

  return [...staticEntries]
}
