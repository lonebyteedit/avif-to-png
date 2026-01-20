// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import solidJs from '@astrojs/solid-js';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import Icons from 'unplugin-icons/vite';
import { LANGUAGE_LIST, defaultLocale } from './src/i18n/languageList.ts';

export default defineConfig({
    site: 'https://avif-to-png.org',
    integrations: [
        sitemap({
            serialize(item) {
                const path = new URL(item.url).pathname;
                const isI18nIndex = path === '/' || LANGUAGE_LIST.some(lang => path === `/${lang.code}/`);

                if (isI18nIndex) {
                    item.links = LANGUAGE_LIST.map(lang => {
                        const langPath = lang.code === defaultLocale ? '/' : `/${lang.code}/`;
                        return {
                            lang: lang.code,
                            url: new URL(langPath, 'https://avif-to-png.org').href,
                        };
                    });
                }
                return item;
            }
        }),
        solidJs()
    ],
    devToolbar: {
        enabled: false
    },
    build: {
        inlineStylesheets: 'always'
    },
    vite: {
        cacheDir: './node_modules/.vite',
        /** @type {any} */
        plugins: ([
            vanillaExtractPlugin(),
            Icons({ compiler: 'solid', scale: 1 })
        ]),
        build: {
        },
        worker: {
            format: 'es',
        },
        optimizeDeps: {
            exclude: [
                '@jsquash/jpeg',
                '@jsquash/png',
                '@jsquash/webp',
                '@jsquash/resize',
                '@jsquash/oxipng',
                '@jsquash/avif',
            ],
        },
        server: {
            hmr: true,
            headers: {
                'Cross-Origin-Opener-Policy': 'same-origin',
                'Cross-Origin-Embedder-Policy': 'require-corp',
            },
        },
        preview: {
            headers: {
                'Cross-origin-Opener-Policy': 'same-origin',
                'Cross-Origin-Embedder-Policy': 'require-corp',
            },
        }
    }
});