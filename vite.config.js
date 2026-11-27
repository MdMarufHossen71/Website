import { defineConfig } from 'vite'
import { glob } from 'glob'
import path from 'path'
import fs from 'fs'

const htmlFiles = glob.sync('**/*.html', { 
  ignore: ['node_modules/**', 'dist/**'] 
})

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: Object.fromEntries(
        htmlFiles.map(file => {
          // Use relative path without extension as key to avoid conflicts
          const key = file.replace(/\.html$/, '').replace(/\//g, '-')
          return [key, file]
        })
      )
    },
    minify: 'esbuild',
    cssCodeSplit: true,
    assetsInlineLimit: 4096
  },
  server: {
    port: 3000,
    open: true
  },
  plugins: [
    {
      name: 'copy-public-assets',
      writeBundle() {
        const publicDir = 'public'
        const distDir = 'dist'
        
        if (fs.existsSync(publicDir)) {
          fs.cpSync(publicDir, distDir, { recursive: true })
        }
        
        // Copy root-level assets
        const rootAssets = ['images', 'PDF', 'favicon.ico', 'favicon-16x16.png', 'favicon-32x32.png', 'apple-touch-icon.png', 'android-chrome-192x192.png', 'android-chrome-512x512.png', 'site.webmanifest', 'robots.txt']
        rootAssets.forEach(asset => {
          const src = asset
          const dest = path.join(distDir, asset)
          if (fs.existsSync(src)) {
            if (fs.lstatSync(src).isDirectory()) {
              fs.cpSync(src, dest, { recursive: true })
            } else {
              fs.mkdirSync(path.dirname(dest), { recursive: true })
              fs.copyFileSync(src, dest)
            }
          }
        })
        
        // Copy games directory (including all subdirectories)
        const gamesSrc = 'games'
        const gamesDest = path.join(distDir, 'games')
        if (fs.existsSync(gamesSrc)) {
          fs.cpSync(gamesSrc, gamesDest, { recursive: true })
        }
        
        // Copy tools apps directory
        const toolsSrc = 'tools/apps'
        const toolsDest = path.join(distDir, 'tools/apps')
        if (fs.existsSync(toolsSrc)) {
          fs.cpSync(toolsSrc, toolsDest, { recursive: true })
        }
        
        // Copy blog assets
        const blogAssetsSrc = 'blog/assets'
        const blogAssetsDest = path.join(distDir, 'blog/assets')
        if (fs.existsSync(blogAssetsSrc)) {
          fs.cpSync(blogAssetsSrc, blogAssetsDest, { recursive: true })
        }
        
        // Copy assets/includes
        const includesSrc = 'assets/includes'
        const includesDest = path.join(distDir, 'assets/includes')
        if (fs.existsSync(includesSrc)) {
          fs.cpSync(includesSrc, includesDest, { recursive: true })
        }
        
        // Copy assets/css
        const cssSrc = 'assets/css'
        const cssDest = path.join(distDir, 'assets/css')
        if (fs.existsSync(cssSrc)) {
          fs.cpSync(cssSrc, cssDest, { recursive: true })
        }
        
        // Copy assets/js
        const jsSrc = 'assets/js'
        const jsDest = path.join(distDir, 'assets/js')
        if (fs.existsSync(jsSrc)) {
          fs.cpSync(jsSrc, jsDest, { recursive: true })
        }
        
        // Copy JavaScript
        const jsDirSrc = 'JavaScript'
        const jsDirDest = path.join(distDir, 'JavaScript')
        if (fs.existsSync(jsDirSrc)) {
          fs.cpSync(jsDirSrc, jsDirDest, { recursive: true })
        }
        
        // Copy Design folder
        const designSrc = 'Design'
        const designDest = path.join(distDir, 'Design')
        if (fs.existsSync(designSrc)) {
          fs.cpSync(designSrc, designDest, { recursive: true })
        }
      }
    }
  ]
})