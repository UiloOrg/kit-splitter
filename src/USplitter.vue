<script lang="ts">
/**
 * 分割方向。
 * @en Split direction.
 */
export type SplitterDirection = 'horizontal' | 'vertical';

/** 分割容器属性。 */
export interface USplitterProps {
  /**
   * 分割方向；horizontal 为左右分栏，vertical 为上下分栏。
   * @default 'horizontal'
   */
  direction?: SplitterDirection;
  /**
   * 分割条的可访问名称。
   * @default ''
   */
  label?: string;
  /**
   * 根元素标签。
   * @default 'div'
   */
  tag?: string;
}

/** 分割容器事件。 */
export interface Emits {
  /** 拖拽或键盘调整后触发，参数为分割条索引与各面板当前像素尺寸。 */
  resize: [index: number, sizes: number[]];
}

/** 共享插槽。 */
export interface Slots {
  /** 分割面板。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps, useInputMode } from '@uilo/kit-config';
import { computed, provide, shallowReactive } from 'vue';

import { SPLITTER_CONTEXT, type SplitterPanelState } from './splitter-context';

const rawProps = withDefaults(defineProps<USplitterProps>(), {
  direction: 'horizontal',
  label: '',
  tag: 'div',
});
const emit = defineEmits<Emits>();

const props = useComponentProps('USplitter', rawProps);

defineOptions({ name: 'USplitter' });

defineSlots<Slots>();

const panels = shallowReactive<SplitterPanelState[]>([]);
const inputMode = useInputMode();
const resolvedDirection = computed<SplitterDirection>(() =>
  props.direction === 'horizontal' && inputMode.value.compactTouch ? 'vertical' : props.direction,
);
const resolvedLabel = computed(() => props.label);

const readSize = (index: number): number => {
  const element = panels[index]?.element.value;
  if (!element) return 0;
  const rect = element.getBoundingClientRect();
  return resolvedDirection.value === 'horizontal' ? rect.width : rect.height;
};

const resizeTo = (index: number, startA: number, startB: number, delta: number): void => {
  const first = panels[index];
  const second = panels[index + 1];
  if (!first || !second) return;
  if (!first.resizable.value || !second.resizable.value) return;

  const total = startA + startB;
  const maxA = first.max.value > 0 ? first.max.value : Number.POSITIVE_INFINITY;
  const maxB = second.max.value > 0 ? second.max.value : Number.POSITIVE_INFINITY;

  let nextA = Math.min(Math.max(startA + delta, first.min.value), maxA);
  nextA = Math.max(nextA, total - maxB);
  nextA = Math.min(nextA, total - second.min.value);

  first.sizePx.value = nextA;
  second.sizePx.value = total - nextA;
  emit(
    'resize',
    index,
    panels.map((panel) => panel.sizePx.value ?? 0),
  );
};

const resizeBy = (index: number, delta: number): void => {
  const first = panels[index];
  const second = panels[index + 1];
  if (!first || !second) return;
  if (!first.resizable.value || !second.resizable.value) return;
  resizeTo(index, readSize(index), readSize(index + 1), delta);
};

provide(SPLITTER_CONTEXT, {
  direction: resolvedDirection,
  label: resolvedLabel,
  panels,
  register: (panel) => {
    panels.push(panel);
  },
  unregister: (id) => {
    const index = panels.findIndex((panel) => panel.id === id);
    if (index >= 0) panels.splice(index, 1);
  },
  readSize,
  resizeTo,
  resizeBy,
});
</script>

<template>
  <component :is="tag" class="u-splitter" :class="`u-splitter--${resolvedDirection}`">
    <slot />
  </component>
</template>

<style scoped>
.u-splitter {
  display: flex;
  flex: 1;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
}

.u-splitter--horizontal {
  flex-direction: row;
}

.u-splitter--vertical {
  flex-direction: column;
}
</style>
