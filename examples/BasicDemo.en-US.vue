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
