import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Deployed to https://malikanas553.github.io (user site), so base is "/".
export default defineConfig({
  plugins: [react()],
  base: '/',
});
