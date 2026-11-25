# USplitter Splitter

English | [简体中文](https://github.com/UiloOrg/kit-splitter/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Resizable split layout: horizontal or vertical panes with initial size, min/max limits, keyboard adjustment and nesting.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-splitter](https://github.com/UiloOrg/kit-splitter)

## Install

```bash
pnpm add @uilo/kit-splitter
```

## Usage

```vue
<script setup lang="ts">
import { USplitter, USplitterPanel } from '@uilo/kit-splitter';
</script>

<template>
  <div class="split-demo">
    <USplitter label="Resize panes">
      <USplitterPanel :size="160" :min="120">
        <div class="pane">Left</div>
      </USplitterPanel>
      <USplitterPanel :min="160">
        <div class="pane pane--alt">Right</div>
      </USplitterPanel>
    </USplitter>
  </div>
</template>

<style scoped>
.split-demo {
  display: flex;
  height: 240px;
  overflow: hidden;
  border: 1px solid var(--uilo-color-border-subtle);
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

## Examples

- `BasicDemo.en-US.vue`: Horizontal split
- `VerticalDemo.en-US.vue`: Vertical split
- `NestedDemo.en-US.vue`: Nested splitters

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

| Prop    | Type               | Default | Description                                               |
| ------- | ------------------ | ------- | --------------------------------------------------------- |
| `size?` | `number \| string` | `''`    | Initial size: number as pixels, string as any CSS length. |
| `min?`  | `number`           | `0`     | Minimum size in pixels.                                   |
| `max?`  | `number`           | `0`     | Maximum size in pixels; 0 means unlimited.                |
| `tag?`  | `string`           | `'div'` | Root element tag.                                         |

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

分割方向。

```ts
'horizontal' | 'vertical';
```
