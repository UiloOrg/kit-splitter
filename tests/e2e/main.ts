import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import VerticalDemo from '../../examples/VerticalDemo.vue';

import SplitterCoverageDemo from './SplitterCoverageDemo.vue';

createApp(BasicDemo).mount('#app');

if (new URLSearchParams(window.location.search).has('coverage')) {
  for (const [id, component] of [
    ['vertical', VerticalDemo],
    ['splitter-coverage', SplitterCoverageDemo],
  ] as const) {
    const container = document.createElement('div');
    container.id = id;
    document.body.appendChild(container);
    createApp(component).mount(container);
  }
}
