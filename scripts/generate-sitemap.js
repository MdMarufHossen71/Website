import fs from 'fs'
import path from 'path'
import { glob } from 'glob'

const BASE_URL = 'https://mdmarufhossen71.vercel.app'

// Use dist folder for accurate list of deployed pages
const htmlFiles = glob.sync('dist/**/*.html', { 
  ignore: ['dist/node_modules/**']
})

const urls = htmlFiles.map(file => {
  let url = file.replace(/\\/g, '/')
  
  // Remove dist/ prefix
  url = url.replace('dist/', '')
  
  // Remove index.html from paths
  if (url.endsWith('/index.html')) {
    url = url.replace('/index.html', '/')
  } else if (url === 'index.html') {
    url = '/'
  } else if (url.endsWith('.html')) {
    url = url.replace('.html', '')
  }
  
  // Ensure leading slash
  if (!url.startsWith('/')) {
    url = '/' + url
  }
  
  // Skip partial/include files
  if (url.includes('/assets/includes/') || 
      url.includes('/tools-games-header') || 
      url.includes('/tools-games-footer') ||
      url.includes('/post-template')) {
    return null
  }
  
  // Get file stats for lastmod
  const stats = fs.statSync(file)
  const lastmod = stats.mtime.toISOString().split('T')[0]
  
  // Determine priority and changefreq
  let priority = '0.8'
  let changefreq = 'weekly'
  
  if (url === '/') {
    priority = '1.0'
    changefreq = 'daily'
  } else if (url.includes('/blog/') || url.includes('/tools/') || url.includes('/games/')) {
    priority = '0.7'
    changefreq = 'weekly'
  } else if (url.includes('404') || url.includes('thank-you') || url.includes('privacy') || url.includes('terms') || url.includes('disclaimer') || url.includes('faq') || url.includes('about-this')) {
    priority = '0.3'
    changefreq = 'monthly'
  }
  
  return { url: BASE_URL + url, lastmod, priority, changefreq }
}).filter(Boolean)

// Sort: homepage first, then by priority
urls.sort((a, b) => {
  if (a.url === BASE_URL + '/') return -1
  if (b.url === BASE_URL + '/') return 1
  return b.priority - a.priority
})

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(({ url, lastmod, priority, changefreq }) => `  <url>
    <loc>${url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('\n')}
</urlset>`

fs.writeFileSync('dist/sitemap.xml', sitemap)
console.log(`Generated sitemap.xml with ${urls.length} URLs`)

// Also copy to root for development
fs.writeFileSync('sitemap.xml', sitemap)
console.log('Copied sitemap.xml to root')