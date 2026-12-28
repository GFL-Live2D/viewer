import adapterNode from '@sveltejs/adapter-node';
import adapterStatic from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const selfHosted = existsSync(resolve(import.meta.dirname, 'static/assets/models'));
const static_ = process.env.BUILD_TARGET === 'static';

export default defineConfig({
    plugins: [
        tailwindcss(),
        sveltekit({
            preprocess: [vitePreprocess()],
            adapter: static_ ? adapterStatic({ fallback: '404.html', strict: false }) : adapterNode(),
            paths: { base: (process.env.BASE_PATH ?? '') as '' | `/${string}`, relative: true },
        }),
    ],
    envPrefix: ['VITE_', 'PUBLIC_'],
    define: {
        global: 'window',
        'import.meta.env.VITE_BUILD_TARGET': JSON.stringify(process.env.BUILD_TARGET ?? ''),
        'import.meta.env.VITE_SELF_HOSTED_ASSETS': JSON.stringify(selfHosted),
    },
    assetsInclude: ['**/*.moc', '**/*.mtn', '**/*.model3.json', '**/*.motion3.json'],
    server: {
        watch: {
            ignored: ['**/static/assets/**', '**/Assets/**', '**/gfl-data-miner-python/**'],
        },
    },
    build: {
        minify: true,
        chunkSizeWarningLimit: 1200,
    },
});
