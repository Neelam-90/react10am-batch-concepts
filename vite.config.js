import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  server:{
    watch:{
      ignored:['**/db.json']
    }
  }
})
//my profile update profile my notes 
// string - arry - use split - on the basis of dots - the last index of array will be id 