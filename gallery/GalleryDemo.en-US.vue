<script setup lang="ts">
import { USplitter, USplitterPanel } from '@uilo/kit-splitter';
</script>

<template>
  <div class="gallery-demo">
    <USplitter label="Resize panes">
      <USplitterPanel :size="64" :min="40">
        <div class="pane" />
      </USplitterPanel>
      <USplitterPanel>
        <div class="pane pane--alt" />
      </USplitterPanel>
    </USplitter>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  width: calc(180 * var(--uilo-unit));
  height: calc(110 * var(--uilo-unit));
  padding: var(--uilo-space-2);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.pane {
  width: 100%;
  height: 100%;
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-subtle);
}

.pane--alt {
  background: var(--uilo-color-bg-canvas);
}
</style>
