import { defineConfig } from 'vite'

export default defineConfig({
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