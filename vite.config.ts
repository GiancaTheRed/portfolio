// Vite configuration: only the React plugin, everything else uses the defaults.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
