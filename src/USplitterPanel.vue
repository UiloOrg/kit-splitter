<script lang="ts">
/** 分割面板属性。 */
export interface USplitterPanelProps {
  /**
   * 初始尺寸：数字按像素，字符串按 CSS 长度；未设置时平分剩余空间。
   * @default ''
   */
  size?: number | string;
  /**
   * 最小像素尺寸。
   * @default 0
   */
  min?: number;
  /**
   * 最大像素尺寸；0 表示不限制。
   * @default 0
   */
  max?: number;
  /**
   * 是否允许通过该面板分割条调整尺寸。
   * @default true
   * @en Whether this panel's divider can resize panes.
   */
  resizable?: boolean;
  /**
   * 根元素标签。
   * @default 'div'
   */
  tag?: string;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed, inject, onBeforeUnmount, ref, shallowRef } from 'vue';

import { SPLITTER_CONTEXT, type SplitterPanelState } from './splitter-context';

import type { Slots } from './USplitter.vue';

const rawProps = withDefaults(defineProps<USplitterPanelProps>(), {
  size: '',
  min: 0,
  max: 0,
  resizable: true,
  tag: 'div',
});
const props = useComponentProps('USplitterPanel', rawProps);

defineOptions({ name: 'USplitterPanel' });

defineSlots<Slots>();

const context = inject(SPLITTER_CONTEXT, null);
if (!context) {
  throw new Error('[Uilo] USplitterPanel must be used inside USplitter');
}

const id = `${Math.random().toString(36).slice(2)}`;
const element = shallowRef<HTMLElement | null>(null);
const initial = typeof props.size === 'number' ? Math.max(props.size, props.min) : null;
const sizePx = ref<number | null>(initial);
const resolvedMin = computed(() => props.min);
const resolvedMax = computed(() => props.max);
const resolvedResizable = computed(() => props.resizable);

const state: SplitterPanelState = {
  id,
  sizePx,
  min: resolvedMin,
  max: resolvedMax,
  resizable: resolvedResizable,
  element,
};
context.register(state);
onBeforeUnmount(() => context.unregister(id));

const index = computed(() => context.panels.findIndex((panel) => panel.id === id));
const isLast = computed(() => index.value === context.panels.length - 1);
const isHorizontal = computed(() => context.direction.value === 'horizontal');
const canResize = computed(
  () => props.resizable && Boolean(context.panels[index.value + 1]?.resizable.value ?? true),
);

const style = computed(() => {
  const basis = sizePx.value !== null ? `${sizePx.value}px` : props.size || null;
  return basis ? { flex: `0 0 ${basis}` } : { flex: '1 1 0%' };
});

let dragStart = 0;
let dragStartA = 0;
let dragStartB = 0;
let dragging = false;

const onPointerDown = (event: PointerEvent): void => {
  const current = index.value;
  if (current < 0 || !canResize.value) return;
  dragging = true;
  dragStart = isHorizontal.value ? event.clientX : event.clientY;
  dragStartA = context.readSize(current);
  dragStartB = context.readSize(current + 1);
  const target = event.currentTarget as HTMLElement;
  try {
    target.setPointerCapture(event.pointerId);
  } catch {
    // 合成事件或指针已释放时忽略
  }
  event.preventDefault();
};

const onPointerMove = (event: PointerEvent): void => {
  if (!dragging) return;
  const point = isHorizontal.value ? event.clientX : event.clientY;
  context.resizeTo(index.value, dragStartA, dragStartB, point - dragStart);
};

const onPointerUp = (event: PointerEvent): void => {
  if (!dragging) return;
  dragging = false;
  const target = event.currentTarget as HTMLElement;
  try {
    target.releasePointerCapture(event.pointerId);
  } catch {
    // 指针未捕获时忽略
  }
};

const onKeydown = (event: KeyboardEvent): void => {
  if (!canResize.value) return;
  const step = event.shiftKey ? 48 : 16;
  const grow = isHorizontal.value ? 'ArrowRight' : 'ArrowDown';
  const shrink = isHorizontal.value ? 'ArrowLeft' : 'ArrowUp';
  if (event.key === grow) {
    event.preventDefault();
    context.resizeBy(index.value, step);
  } else if (event.key === shrink) {
    event.preventDefault();
    context.resizeBy(index.value, -step);
  } else if (event.key === 'Home') {
    event.preventDefault();
    context.resizeBy(index.value, -context.readSize(index.value));
  } else if (event.key === 'End') {
    event.preventDefault();
    context.resizeBy(index.value, Number.MAX_SAFE_INTEGER);
  }
};
</script>

<template>
  <component :is="tag" ref="element" class="u-splitter__panel" :style="style">
    <slot />
    <div
      v-if="!isLast"
      class="u-splitter__divider"
      :class="[isHorizontal ? 'is-horizontal' : 'is-vertical', { 'is-disabled': !canResize }]"
      role="separator"
      :tabindex="canResize ? 0 : -1"
      :aria-orientation="isHorizontal ? 'vertical' : 'horizontal'"
      :aria-label="context.label.value || undefined"
      :aria-disabled="canResize ? undefined : 'true'"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @keydown="onKeydown"
    />
  </component>
</template>

<style scoped>
.u-splitter__panel {
  position: relative;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
}

.u-splitter__divider {
  position: absolute;
  z-index: 1;
  touch-action: none;
  user-select: none;
}

.u-splitter__divider.is-horizontal {
  top: 0;
  right: calc(var(--uilo-space-2) / -2);
  width: var(--uilo-space-2);
  height: 100%;
  cursor: col-resize;
  touch-action: none;
}

.u-splitter__divider.is-vertical {
  bottom: calc(var(--uilo-space-2) / -2);
  left: 0;
  width: 100%;
  height: var(--uilo-space-2);
  cursor: row-resize;
  touch-action: none;
}

@media (pointer: coarse), (width <= 640px) {
  .u-splitter__divider.is-horizontal {
    right: calc(var(--uilo-control-height-touch-min) / -2);
    width: var(--uilo-control-height-touch-min);
  }

  .u-splitter__divider.is-vertical {
    bottom: calc(var(--uilo-control-height-touch-min) / -2);
    height: var(--uilo-control-height-touch-min);
  }
}

.u-splitter__divider::before {
  position: absolute;
  content: '';
  background: var(--uilo-color-border-default);
}

.u-splitter__divider.is-horizontal::before {
  top: 0;
  bottom: 0;
  left: 50%;
  width: var(--uilo-border-width-hairline);
}

.u-splitter__divider.is-vertical::before {
  top: 50%;
  right: 0;
  left: 0;
  height: var(--uilo-border-width-hairline);
}

.u-splitter__divider:hover::before,
.u-splitter__divider:focus-visible::before {
  background: var(--uilo-color-action-primary);
}

.u-splitter__divider.is-disabled {
  cursor: default;
  pointer-events: none;
}

.u-splitter__divider.is-disabled::before {
  opacity: 0.4;
}
</style>
