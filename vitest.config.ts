import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  // Mirrors next.config.mjs `trailingSlash: true`, which next/link reads from this env var.
  test: { environment: 'jsdom', setupFiles: ['./vitest.setup.ts'], globals: true, env: { __NEXT_TRAILING_SLASH: 'true' } },
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
});
