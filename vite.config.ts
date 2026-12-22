import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// './' : les fichiers se chargent quel que soit le nom du dépôt GitHub
export default defineConfig({ base: './', plugins: [react()] })
