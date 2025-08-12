import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import dynamicImport from 'vite-plugin-dynamic-import'

// https://vitejs.dev/config/
export default defineConfig({
    // server: {
    //     host: '0.0.0.0',
    //     fs: {
    //         strict: false,
    //     },
    // },
    plugins: [react(), dynamicImport()],
    assetsInclude: ['**/*.md'],
    resolve: {
        alias: {
            '@': path.join(__dirname, 'src'),
        },
    },
    server: {
        proxy: {
            '/api': {
                target: 'https://dashboard.sapsms.com',
                // target: 'http://localhost:3000',
                changeOrigin: true,
                secure: true,
            },
        },
        host: '0.0.0.0',
        fs: {
            strict: false,
        },
    },
    build: {
        outDir: 'dist',
        rollupOptions: {
            output: {
                manualChunks: {
                    vendor: ['react', 'react-dom'],
                    router: ['react-router-dom'],
                    query: ['@tanstack/react-query'],
                },
            },
        },
        // Ensure consistent chunk naming
        chunkSizeWarningLimit: 1000,
    },
})
