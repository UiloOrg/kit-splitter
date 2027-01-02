import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'USplitter',
      slug: 'splitter',
      siteId: 'kit',
      sitePath: 'components/splitter',
      category: { 'zh-CN': '布局', 'en-US': 'Layout' },
      since: '1.0.1',
      examplesOrder: ['BasicDemo', 'VerticalDemo', 'NestedDemo'],
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
