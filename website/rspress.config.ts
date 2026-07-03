import * as path from 'node:path';
import { defineConfig } from '@rspress/core';
import { pluginSitemap } from '@rspress/plugin-sitemap';

const englishNav = [
  { text: 'Docs', link: '/user-manual' },
  {
    text: 'Project',
    items: [
      {
        text: 'GitHub',
        link: 'https://github.com/vextjs/commflow'
      },
      {
        text: 'npm',
        link: 'https://www.npmjs.com/package/commflow'
      }
    ]
  }
];

const chineseNav = [
  { text: '文档', link: '/zh/user-manual' },
  {
    text: '项目',
    items: [
      {
        text: 'GitHub',
        link: 'https://github.com/vextjs/commflow'
      },
      {
        text: 'npm',
        link: 'https://www.npmjs.com/package/commflow'
      }
    ]
  }
];

const englishSidebar = {
  '/': [
    {
      text: 'Get Started',
      items: [
        { text: 'Start Here', link: '/user-manual' },
        { text: 'Feature Overview', link: '/runtime-guides' }
      ]
    },
    {
      text: 'Communication Features',
      items: [
        { text: 'Request Usage', link: '/request' },
        { text: 'SSE Usage', link: '/sse' },
        { text: 'RPC Usage', link: '/rpc' },
        { text: 'Socket Usage', link: '/socket' }
      ]
    },
    {
      text: 'Configuration And Recovery',
      items: [
        { text: 'Configuration', link: '/configuration' },
        { text: 'Errors And Retries', link: '/errors-and-retries' },
        { text: 'Troubleshooting', link: '/troubleshooting' }
      ]
    },
    {
      text: 'Integration',
      items: [
        { text: 'VextJS Integration', link: '/vext-integration' }
      ]
    },
    {
      text: 'Current Version And Reference',
      items: [
        { text: 'Current Package Quick Check', link: '/quick-start' },
        { text: 'Manifest API Reference', link: '/manifest-api' },
        { text: 'Transport Map', link: '/transports' },
        { text: 'Request Preview', link: '/request-preview' },
        { text: 'Documentation Index', link: '/doc-index' },
        { text: 'Landing Page', link: '/' }
      ]
    }
  ]
};

const chineseSidebar = {
  '/zh/': [
    {
      text: '开始使用',
      items: [
        { text: '开始使用', link: '/zh/user-manual' },
        { text: '功能总览', link: '/zh/runtime-guides' }
      ]
    },
    {
      text: '通信功能',
      items: [
        { text: 'Request 使用', link: '/zh/request' },
        { text: 'SSE 使用', link: '/zh/sse' },
        { text: 'RPC 使用', link: '/zh/rpc' },
        { text: 'Socket 使用', link: '/zh/socket' }
      ]
    },
    {
      text: '配置与恢复',
      items: [
        { text: '配置指南', link: '/zh/configuration' },
        { text: '错误与重试', link: '/zh/errors-and-retries' },
        { text: 'FAQ 与排错', link: '/zh/troubleshooting' }
      ]
    },
    {
      text: '集成',
      items: [
        { text: 'VextJS 集成方向', link: '/zh/vext-integration' }
      ]
    },
    {
      text: '当前版本与参考',
      items: [
        { text: '当前包快速验证', link: '/zh/quick-start' },
        { text: 'Manifest API 参考', link: '/zh/manifest-api' },
        { text: '通信能力地图', link: '/zh/transports' },
        { text: 'Request 预览', link: '/zh/request-preview' },
        { text: '文档地图', link: '/zh/doc-index' },
        { text: '落地页', link: '/zh/' }
      ]
    }
  ]
};

export default defineConfig({
  root: path.join(__dirname, '..', 'docs'),
  base: '/commflow/',
  lang: 'en',
  title: 'commflow',
  description:
    'Framework-agnostic communication orchestration for request, SSE, RPC, and socket flows.',
  icon: '/favicon.svg',
  logo: '/favicon.svg',
  logoText: 'commflow',
  globalStyles: path.join(__dirname, 'styles', 'commflow.css'),
  outDir: 'dist',
  locales: [
    {
      lang: 'en',
      label: 'English',
      title: 'commflow',
      description:
        'Framework-agnostic communication orchestration for Node.js.'
    },
    {
      lang: 'zh',
      label: '简体中文',
      title: 'commflow',
      description: '面向 Node.js 的框架无关通信编排层。'
    }
  ],
  plugins: [
    pluginSitemap({
      siteUrl: 'https://vextjs.github.io/commflow'
    })
  ],
  markdown: {
    link: {
      checkDeadLinks: false
    }
  },
  search: {
    codeBlocks: true
  },
  themeConfig: {
    nav: englishNav,
    sidebar: englishSidebar,
    locales: [
      {
        lang: 'en',
        label: 'English',
        nav: englishNav,
        sidebar: englishSidebar
      },
      {
        lang: 'zh',
        label: '简体中文',
        nav: chineseNav,
        sidebar: chineseSidebar
      }
    ],
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/vextjs/commflow'
      }
    ],
    footer: {
      message: 'Released under the Apache-2.0 License.'
    }
  }
});
