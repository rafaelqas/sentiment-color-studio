import { defineConfig } from 'vite'
import { cp, copyFile, mkdir } from 'node:fs/promises'

const copyRuntimeData = () => ({
  name: 'copy-runtime-data',
  apply: 'build',
  async closeBundle() {
    await mkdir('dist/data', { recursive: true })
    await Promise.all([
      copyFile('paletas.json', 'dist/paletas.json'),
      copyFile('translations.json', 'dist/translations.json'),
      copyFile('translations-extra.json', 'dist/translations-extra.json'),
      copyFile('site-shell.js', 'dist/site-shell.js'),
      copyFile('tools-catalog.js', 'dist/tools-catalog.js'),
      copyFile('tool-runtime.js', 'dist/tool-runtime.js'),
      copyFile('new-tools.js', 'dist/new-tools.js'),
      copyFile('robots.txt', 'dist/robots.txt'),
      copyFile('sitemap.xml', 'dist/sitemap.xml'),
      copyFile('llms.txt', 'dist/llms.txt'),
      copyFile('logo.svg', 'dist/logo.svg'),
      cp('data', 'dist/data', { recursive: true }),
      cp('locales', 'dist/locales', { recursive: true }),
      cp('assets', 'dist/assets', { recursive: true })
    ])
  }
})

export default defineConfig({
  plugins: [copyRuntimeData()],
  server: {
    host: true
  },
  build: {
    rollupOptions: {
      input: {
        main: './index.html',
        'color-wheel': './color-wheel.html',
        'color-converter': './color-converter.html',
        'contrast-checker': './contrast-checker.html',
        'daltonism-simulator': './daltonism-simulator.html',
        'map-palette-generator': './map-palette-generator.html',
        'gradient-generator': './gradient-generator.html',
        'palette-comparator': './palette-comparator.html',
        'image-color-extractor': './image-color-extractor.html',
        'custom-palette': './custom-palette.html',
        'chart-palette-generator': './chart-palette-generator.html',
        'ui-palette-generator': './ui-palette-generator.html',
        'social-palette-generator': './social-palette-generator.html'
      }
    }
  }
})
