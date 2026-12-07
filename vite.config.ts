import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import path from 'path';



// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve:{
    // alias:[{find: "@", replacement: path.resolve(process.cwd(), "./src")}]
   alias: {
    "@": path.resolve(__dirname, "./src")
   }
  },
  base: '/ka100m_page_music_react/',
})
