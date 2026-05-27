export default {
  server: {
    port: 5173,
    host: '0.0.0.0',
    strictPort: false,
    open: false
  },
  preview: {
    port: 4173,
    host: '0.0.0.0',
    strictPort: false
  },
  root: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
};
