import * as path from 'node:path';
import { defineConfig } from '@rspress/core';
import { pluginSitemap } from '@rspress/plugin-sitemap';

const englishNav = [
  { text: 'User Guide', link: '/user-manual' },
  { text: 'Current Version', link: '/quick-start' },
  {
    text: 'Project',
    items: [
      {
        text: 'GitHub',
        link: 'https://github.com/devcodex-labs/commflow'
      },
      {
        text: 'npm',
        link: 'https://www.npmjs.com/package/commflow'
      }
    ]
  }
];

const chineseNav = [
  { text: '用户手册', link: '/zh/user-manual' },
  { text: '当前版本', link: '/zh/quick-start' },
  {
    text: '项目',
    items: [
      {
        text: 'GitHub',
        link: 'https://github.com/devcodex-labs/commflow'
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
        { text: 'User Guide', link: '/user-manual' },
        { text: 'Feature Overview', link: '/runtime-guides' }
      ]
    },
    {
      text: 'Communication',
      items: [
        { text: 'Request', link: '/request' },
        { text: 'SSE', link: '/sse' },
        { text: 'RPC', link: '/rpc' },
        { text: 'Socket', link: '/socket' }
      ]
    },
    {
      text: 'Configuration & Reliability',
      items: [
        { text: 'Configuration', link: '/configuration' },
        { text: 'Errors And Retries', link: '/errors-and-retries' },
        { text: 'Troubleshooting', link: '/troubleshooting' }
      ]
    },
    {
      text: 'VextJS',
      items: [
        { text: 'VextJS Adoption', link: '/vext-integration' }
      ]
    },
    {
      text: 'Current Version 0.0.1',
      items: [
        { text: 'Quick Start', link: '/quick-start' },
        { text: 'Manifest API Reference', link: '/manifest-api' },
        { text: 'Capability Status', link: '/transports' }
      ]
    },
    {
      text: 'Design Preview',
      items: [
        { text: 'Request Draft', link: '/request-preview' }
      ]
    }
  ]
};

const chineseSidebar = {
  '/zh/': [
    {
      text: '开始使用',
      items: [
        { text: '用户手册', link: '/zh/user-manual' },
        { text: '功能总览', link: '/zh/runtime-guides' }
      ]
    },
    {
      text: '通信方式',
      items: [
        { text: 'Request', link: '/zh/request' },
        { text: 'SSE', link: '/zh/sse' },
        { text: 'RPC', link: '/zh/rpc' },
        { text: 'Socket', link: '/zh/socket' }
      ]
    },
    {
      text: '配置与可靠性',
      items: [
        { text: '配置指南', link: '/zh/configuration' },
        { text: '错误与重试', link: '/zh/errors-and-retries' },
        { text: 'FAQ 与排错', link: '/zh/troubleshooting' }
      ]
    },
    {
      text: 'VextJS 接入',
      items: [
        { text: '接入 commflow', link: '/zh/vext-integration' }
      ]
    },
    {
      text: '当前版本 0.0.1',
      items: [
        { text: '快速开始', link: '/zh/quick-start' },
        { text: 'Manifest API 参考', link: '/zh/manifest-api' },
        { text: '能力状态', link: '/zh/transports' }
      ]
    },
    {
      text: '设计预览',
      items: [
        { text: 'Request 草案', link: '/zh/request-preview' }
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
  siteOrigin: 'https://devcodex-labs.github.io',
  globalStyles: path.join(__dirname, 'styles', 'commflow.css'),
  globalUIComponents: [
    path.join(__dirname, 'components', 'NavigationA11yPatch.tsx')
  ],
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
      siteUrl: 'https://devcodex-labs.github.io/commflow'
    })
  ],
  markdown: {
    link: {
      checkDeadLinks: true,
      checkAnchors: true
    }
  },
  route: {
    useTransitions: false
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
        content: 'https://github.com/devcodex-labs/commflow'
      }
    ],
    footer: {
      message: 'Released under the Apache-2.0 License.'
    }
  }
});
