import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const local = {
  host: '127.0.0.1', port: 3000, strictPort: true, cors: false,
  headers: {
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "frame-ancestors 'none'; object-src 'none'; base-uri 'none'",
    'X-Content-Type-Options': 'nosniff',
  },
};

export default defineConfig({
  envDir: false,
  appType: 'mpa',
  plugins: [react()],
  server: {
    ...local,
    fs: { deny: ['.env', '.env.*', '*.{crt,pem,key}', '**/.git/**', '**/.venv/**', '**/backend/**'] },
  },
  preview: local,
});
