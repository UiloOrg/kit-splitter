<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# USplitter Splitter

English | [简体中文](https://github.com/UiloOrg/kit-splitter/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Resizable split layout: horizontal or vertical panes with initial size, min/max limits, keyboard adjustment and nesting.

- Category: Layout
- Since: 0.1.0
- Repository: [UiloOrg/kit-splitter](https://github.com/UiloOrg/kit-splitter)
- Documentation: [uiloorg.github.io/kit/components/splitter](https://uiloorg.github.io/kit/components/splitter)

## Install

```bash
pnpm add @uilo/kit-splitter
```

## Usage

```ts
import { USplitter } from '@uilo/kit-splitter';
```

## Examples

### Horizontal split

```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue';

import { USplitter, USplitterPanel } from '@uilo/kit-splitter';

const compact = ref(false);
onMounted(() => {
  compact.value = window.matchMedia('(width < 640px)').matches;
});
</script>

<template>
  <div class="split-demo">
    <USplitter :key="compact ? 'compact' : 'wide'" label="Resize panes">
      <USplitterPanel :size="compact ? 100 : 160" :min="compact ? 60 : 120">
        <div class="pane">Left</div>
      </USplitterPanel>
      <USplitterPanel :min="compact ? 60 : 160">
        <div class="pane pane--alt">Right</div>
      </USplitterPanel>
      <USplitterPanel :size="compact ? 80 : 120" :min="compact ? 50 : 80" :resizable="false">
        <div class="pane pane--fixed">Fixed</div>
      </USplitterPanel>
    </USplitter>
  </div>
</template>

<style scoped>
.split-demo {
  display: flex;
  height: var(--uilo-size-240);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.pane {
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.pane--alt {
  background: var(--uilo-color-bg-canvas);
}

.pane--fixed {
  background: var(--uilo-color-bg-subtle);
}
</style>
```

### Vertical split

```vue
<script setup lang="ts">
import { USplitter, USplitterPanel } from '@uilo/kit-splitter';
</script>

<template>
  <div class="split-demo">
    <USplitter direction="vertical" label="Resize rows">
      <USplitterPanel :size="96" :min="64">
        <div class="pane">Top</div>
      </USplitterPanel>
      <USplitterPanel :min="120">
        <div class="pane pane--alt">Bottom</div>
      </USplitterPanel>
    </USplitter>
  </div>
</template>

<style scoped>
.split-demo {
  display: flex;
  height: calc(260 * var(--uilo-unit));
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.pane {
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.pane--alt {
  background: var(--uilo-color-bg-canvas);
}
</style>
```

### Nested splitters

```vue
<script setup lang="ts">
import { USplitter, USplitterPanel } from '@uilo/kit-splitter';
</script>

<template>
  <div class="split-demo">
    <USplitter direction="vertical" label="Resize rows">
      <USplitterPanel :size="88" :min="64">
        <div class="pane">Top</div>
      </USplitterPanel>
      <USplitterPanel :min="120">
        <USplitter class="nested" style="height: 100%">
          <USplitterPanel :size="180" :min="120">
            <div class="pane pane--alt">Bottom left</div>
          </USplitterPanel>
          <USplitterPanel :min="120">
            <div class="pane">Bottom right</div>
          </USplitterPanel>
        </USplitter>
      </USplitterPanel>
    </USplitter>
  </div>
</template>

<style scoped>
.split-demo {
  display: flex;
  height: var(--uilo-size-280);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.nested {
  height: 100%;
}

.pane {
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.pane--alt {
  background: var(--uilo-color-bg-canvas);
}
</style>
```

## API

### USplitter

#### Props

| Prop         | Type                | Default        | Description                     |
| ------------ | ------------------- | -------------- | ------------------------------- |
| `direction?` | `SplitterDirection` | `'horizontal'` | Split direction.                |
| `label?`     | `string`            | `''`           | Accessible name of the divider. |
| `tag?`       | `string`            | `'div'`        | Root element tag.               |

#### Events

| Event    | Payload                            | Description                                                                                   |
| -------- | ---------------------------------- | --------------------------------------------------------------------------------------------- |
| `resize` | `[index: number, sizes: number[]]` | Emitted after dragging or keyboard adjustment, with the divider index and current pane sizes. |

#### Slots

| Slot      | Payload | Description      |
| --------- | ------- | ---------------- |
| `default` | —       | Splitter panels. |

### USplitterPanel

#### Props

| Prop         | Type               | Default | Description                                               |
| ------------ | ------------------ | ------- | --------------------------------------------------------- |
| `size?`      | `number \| string` | `''`    | Initial size: number as pixels, string as any CSS length. |
| `min?`       | `number`           | `0`     | Minimum size in pixels.                                   |
| `max?`       | `number`           | `0`     | Maximum size in pixels; 0 means unlimited.                |
| `resizable?` | `boolean`          | `true`  | Whether this panel's divider can resize panes.            |
| `tag?`       | `string`           | `'div'` | Root element tag.                                         |

#### Events

| Event    | Payload                            | Description                                                                                   |
| -------- | ---------------------------------- | --------------------------------------------------------------------------------------------- |
| `resize` | `[index: number, sizes: number[]]` | Emitted after dragging or keyboard adjustment, with the divider index and current pane sizes. |

#### Slots

| Slot      | Payload | Description      |
| --------- | ------- | ---------------- |
| `default` | —       | Splitter panels. |

### Type definitions

#### `SplitterDirection`

Split direction.

```ts
'horizontal' | 'vertical';
```
