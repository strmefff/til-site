import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/til-site/', // Замени til-site на точное название твоего репозитория
})