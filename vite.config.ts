import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  // Keep @babel/core on 7: on 8, React Compiler 1.0 silently skips components with default props.
  plugins: [react(), babel({ presets: [reactCompilerPreset()] }), tailwindcss()],
});
