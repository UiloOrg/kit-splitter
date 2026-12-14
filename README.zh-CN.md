<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# USplitter 分割面板

[English](https://github.com/UiloOrg/kit-splitter/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

可拖拽的分割布局：水平或垂直分栏，支持初始尺寸、最小/最大限制、面板级禁用、键盘调整与嵌套。

- 分类：布局
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-splitter](https://github.com/UiloOrg/kit-splitter)
- 文档：[uiloorg.github.io/kit/zh-CN/components/splitter](https://uiloorg.github.io/kit/zh-CN/components/splitter)

## 安装

```bash
pnpm add @uilo/kit-splitter
```

## 使用

```ts
import { USplitter } from '@uilo/kit-splitter';
```

## 示例

### 左右分栏（含固定面板）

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
    <USplitter :key="compact ? 'compact' : 'wide'" label="调整分栏宽度">
      <USplitterPanel :size="compact ? 100 : 160" :min="compact ? 60 : 120">
        <div class="pane">左侧</div>
      </USplitterPanel>
      <USplitterPanel :min="compact ? 60 : 160">
        <div class="pane pane--alt">右侧</div>
      </USplitterPanel>
      <USplitterPanel :size="compact ? 80 : 120" :min="compact ? 50 : 80" :resizable="false">
        <div class="pane pane--fixed">固定</div>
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

### 上下分栏

```vue
<script setup lang="ts">
import { USplitter, USplitterPanel } from '@uilo/kit-splitter';
</script>

<template>
  <div class="split-demo">
    <USplitter direction="vertical" label="调整上下高度">
      <USplitterPanel :size="96" :min="64">
        <div class="pane">顶部</div>
      </USplitterPanel>
      <USplitterPanel :min="120">
        <div class="pane pane--alt">底部</div>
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

### 嵌套分栏

```vue
<script setup lang="ts">
import { USplitter, USplitterPanel } from '@uilo/kit-splitter';
</script>

<template>
  <div class="split-demo">
    <USplitter direction="vertical" label="调整上下高度">
      <USplitterPanel :size="88" :min="64">
        <div class="pane">顶部</div>
      </USplitterPanel>
      <USplitterPanel :min="120">
        <USplitter class="nested" style="height: 100%">
          <USplitterPanel :size="180" :min="120">
            <div class="pane pane--alt">左下</div>
          </USplitterPanel>
          <USplitterPanel :min="120">
            <div class="pane">右下</div>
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

#### 属性

| 属性         | 类型                | 默认值         | 说明                                                   |
| ------------ | ------------------- | -------------- | ------------------------------------------------------ |
| `direction?` | `SplitterDirection` | `'horizontal'` | 分割方向；horizontal 为左右分栏，vertical 为上下分栏。 |
| `label?`     | `string`            | `''`           | 分割条的可访问名称。                                   |
| `tag?`       | `string`            | `'div'`        | 根元素标签。                                           |

#### 事件

| 事件     | 参数                               | 说明                                                         |
| -------- | ---------------------------------- | ------------------------------------------------------------ |
| `resize` | `[index: number, sizes: number[]]` | 拖拽或键盘调整后触发，参数为分割条索引与各面板当前像素尺寸。 |

#### 插槽

| 插槽      | 参数 | 说明       |
| --------- | ---- | ---------- |
| `default` | —    | 分割面板。 |

### USplitterPanel

#### 属性

| 属性         | 类型               | 默认值  | 说明                                                            |
| ------------ | ------------------ | ------- | --------------------------------------------------------------- |
| `size?`      | `number \| string` | `''`    | 初始尺寸：数字按像素，字符串按 CSS 长度；未设置时平分剩余空间。 |
| `min?`       | `number`           | `0`     | 最小像素尺寸。                                                  |
| `max?`       | `number`           | `0`     | 最大像素尺寸；0 表示不限制。                                    |
| `resizable?` | `boolean`          | `true`  | 是否允许通过该面板分割条调整尺寸。                              |
| `tag?`       | `string`           | `'div'` | 根元素标签。                                                    |

#### 事件

| 事件     | 参数                               | 说明                                                         |
| -------- | ---------------------------------- | ------------------------------------------------------------ |
| `resize` | `[index: number, sizes: number[]]` | 拖拽或键盘调整后触发，参数为分割条索引与各面板当前像素尺寸。 |

#### 插槽

| 插槽      | 参数 | 说明       |
| --------- | ---- | ---------- |
| `default` | —    | 分割面板。 |

### 类型定义

#### `SplitterDirection`

分割方向。

```ts
'horizontal' | 'vertical';
```
