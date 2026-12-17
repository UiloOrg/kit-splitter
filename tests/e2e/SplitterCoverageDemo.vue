<script setup lang="ts">
import { ref } from 'vue';

import { USplitter, USplitterPanel } from '@uilo/kit-splitter';

const resized = ref('');
const showThird = ref(true);

const onResize = (index: number, sizes: number[]): void => {
  resized.value = `${index}:${sizes.map((size) => Math.round(size)).join(',')}`;
};
</script>

<template>
  <div class="coverage-split">
    <div class="coverage-split__body">
      <USplitter label="带最大宽度的分栏" @resize="onResize">
        <USplitterPanel :size="200" :min="100" :max="260">
          <div class="coverage-pane">A</div>
        </USplitterPanel>
        <USplitterPanel :min="100" :max="240">
          <div class="coverage-pane">B</div>
        </USplitterPanel>
        <USplitterPanel v-if="showThird" :size="120" :min="80">
          <div class="coverage-pane">C</div>
        </USplitterPanel>
      </USplitter>
    </div>
    <p class="coverage-resize">{{ resized }}</p>
    <button id="splitter-toggle-third" type="button" @click="showThird = !showThird">
      切换第三面板
    </button>
  </div>
</template>

<style scoped>
.coverage-split {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: min(100%, var(--uilo-size-480));
}

.coverage-split__body {
  display: flex;
  height: var(--uilo-size-160);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
}

.coverage-pane {
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}
</style>
