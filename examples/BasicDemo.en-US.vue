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
      <USplitterPanel :size="120" :min="80" :resizable="false">
        <div class="pane pane--fixed">Fixed</div>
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

.pane--fixed {
  background: var(--uilo-color-bg-subtle);
}
</style>
