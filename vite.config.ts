import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Vite 5's default. Newer defaults drop Safari below 16.4 and Chrome below 111.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
  },
});
