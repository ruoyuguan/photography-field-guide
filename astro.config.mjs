import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';
import lessonTables from './src/utils/lesson-tables.mjs';
import {
  DEFAULT_SITE_ORIGIN,
  absoluteSiteUrl,
  normalizeBase,
} from './src/utils/deployment.ts';

const site = process.env.SITE_ORIGIN ?? DEFAULT_SITE_ORIGIN;
const base = normalizeBase(process.env.SITE_BASE);
const socialImage = absoluteSiteUrl('/social.webp', site, base);

export default defineConfig({
  site,
  base,
  image: {
    domains: ['images.unsplash.com'],
  },
  prefetch: true,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          'zh-cn': 'zh-CN',
        },
      },
    }),
    starlight({
      title: 'Photography Field Guide',
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
        'zh-cn': { label: '简体中文', lang: 'zh-CN' },
      },
      sidebar: [
        {
          label: 'Getting Started',
          translations: { 'zh-CN': '从零开始' },
          items: [
            {
              label: 'Start Here',
              translations: { 'zh-CN': '从这里开始' },
              link: 'learn/',
            },
            { autogenerate: { directory: 'learn/getting-started' } },
          ],
        },
        {
          label: 'Sensor & Lens',
          translations: { 'zh-CN': '传感器与镜头' },
          // Starlight also uses this order for the previous/next lesson links.
          // Keep cross-topic prerequisites ahead of the lessons that use them.
          items: [
            'learn/sensor-lens/sensor-formats',
            'learn/sensor-lens/equivalent-focal-length',
          ],
        },
        {
          label: 'Exposure basics',
          translations: { 'zh-CN': '曝光基础' },
          items: [
            'learn/exposure/aperture',
            'learn/exposure/shutter-speed',
            'learn/exposure/iso',
            'learn/exposure/exposure-triangle',
            'learn/exposure/exposure-stops',
          ],
        },
        {
          label: 'Files & image quality',
          translations: { 'zh-CN': '文件与画质' },
          items: [
            'learn/image-quality/raw-jpeg-exif',
            'learn/sensor-lens/depth-of-field',
            'learn/image-quality/resolution-and-image-quality',
          ],
        },
        {
          label: 'Exposure & focus controls',
          translations: { 'zh-CN': '曝光与对焦控制' },
          items: [
            'learn/exposure/pasm-modes',
            'learn/exposure/exposure-compensation',
            'learn/exposure/metering-modes',
            'learn/exposure/dynamic-range-histograms',
            'learn/image-quality/autofocus',
          ],
        },
        {
          label: 'Color',
          translations: { 'zh-CN': '色彩' },
          items: [
            'learn/image-quality/white-balance',
            'learn/image-quality/film-simulations',
          ],
        },
        {
          label: 'Light & Composition',
          translations: { 'zh-CN': '用光与构图' },
          items: [{ autogenerate: { directory: 'learn/composition' } }],
        },
        {
          label: 'Field Practice',
          translations: { 'zh-CN': '实拍练习' },
          items: [{ autogenerate: { directory: 'learn/field-practice' } }],
        },
        {
          label: 'Workflow',
          translations: { 'zh-CN': '照片工作流' },
          items: [{ autogenerate: { directory: 'learn/workflow' } }],
        },
        {
          label: 'Further reading',
          translations: { 'zh-CN': '延伸阅读' },
          items: ['learn/sensor-lens/camera-viewfinding'],
        },
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/ruoyuguan/photography-field-guide',
        },
      ],
      disable404Route: true,
      customCss: ['./src/assets/styles/starlight.css'],
      // Starlight applies Astro's base to this logical public asset path.
      favicon: '/favicon.ico',
      components: {
        LanguageSelect: './src/components/ui/starlight/LanguageSelect.astro',
        ThemeProvider: './src/components/ui/starlight/ThemeProvider.astro',
        SiteTitle: './src/components/ui/starlight/SiteTitle.astro',
        Head: './src/components/ui/starlight/Head.astro',
        MobileMenuFooter:
          './src/components/ui/starlight/MobileMenuFooter.astro',
        ThemeSelect: './src/components/ui/starlight/ThemeSelect.astro',
      },
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: socialImage },
        },
        {
          tag: 'meta',
          attrs: { property: 'twitter:image', content: socialImage },
        },
      ],
    }),
    // Process generated Starlight heading IDs before the MDX renderer consumes them.
    lessonTables(),
    mdx(),
  ],
  experimental: {
    clientPrerender: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
