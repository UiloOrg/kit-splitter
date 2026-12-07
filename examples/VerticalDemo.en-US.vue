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
