import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH is "/" on workspace.zebrold.de. Set it to "/portal/" to serve the same build from a folder.
export default defineConfig(({ mode }) => {
  const env = { ...process.env, ...loadEnv(mode, process.cwd(), 'BASE_PATH') };
  return { base: env.BASE_PATH || '/', plugins: [react()] };
});
