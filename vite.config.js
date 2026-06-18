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
      cp('data', 'dist/data', { recursive: true })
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
        'map-palette-generator': './map-palette-generator.html'
      }
    }
  }
})
