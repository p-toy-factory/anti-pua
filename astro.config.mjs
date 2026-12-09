import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import md3Theme from 'starlight-theme-md3';

export default defineConfig({
  site: 'https://anti-pua.vercel.app',
  prefetch: true,
  integrations: [
    starlight({
      title: 'Anti-PUA',
      description:
        '对 AI 说清楚，比施压管用。去掉骂人和威胁，把排查步骤留下来。',
      defaultLocale: 'root',
      locales: {
        root: {
          label: '简体中文',
          lang: 'zh-CN',
        },
      },
      favicon: '/favicon.svg',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/p-toy-factory/anti-pua',
        },
      ],
      editLink: {
        baseUrl:
          'https://github.com/p-toy-factory/anti-pua/edit/main/src/content/docs/',
      },
      sidebar: [
        {
          label: '使用指南',
          items: [
            { label: '快速开始', slug: 'guide' },
            { label: '使用示例与场景', slug: 'guide/usage' },
          ],
        },
        {
          label: 'Skills',
          items: [
            { label: 'anti-pua', slug: 'skills/anti-pua' },
            { label: 'self-correct', slug: 'skills/self-correct' },
            { label: 'rethink', slug: 'skills/rethink' },
            { label: 'nvc', slug: 'skills/nvc' },
          ],
        },
        {
          label: '原理与证据',
          items: [
            { label: '理论概述', slug: 'theory' },
            { label: '证据与局限', slug: 'theory/evidence' },
            { label: '7 类 PUA 模式解析', slug: 'theory/pua-patterns' },
            { label: 'NVC 四要素入门', slug: 'theory/nvc' },
          ],
        },
      ],
      plugins: [
        md3Theme({
          seed: '#1d4ed8',
          variant: 'tonalSpot',
          density: 'compact',
          motion: false,
        }),
      ],
      customCss: ['./src/styles/global.css'],
      components: {
        Head: './src/components/starlight/Head.astro',
        Search: './src/components/starlight/Search.astro',
        PageTitle: './src/components/starlight/PageTitle.astro',
        Footer: './src/components/starlight/Footer.astro',
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
