import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'LosDol UI',
  description: 'Accessible, headless Vue 3 component library',
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Components', link: '/components/accordion' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'Accessibility', link: '/guide/accessibility' },
          ],
        },
      ],
      '/components/': [
        {
          text: 'Components',
          items: [{ text: 'Accordion', link: '/components/accordion' }],
        },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/yourusername/losdol-ui' },
    ],
  },
})