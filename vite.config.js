import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    base: '/portofolio-rizky/', // Base path disesuaikan dengan nama repository GitHub
    plugins: [react()],
    resolve: {
        alias: {
            '@': '/src',
        },
    },
    server: {
        port: 3000,
    },
    build: {
        outDir: 'dist',
    }
});
