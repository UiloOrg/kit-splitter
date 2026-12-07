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
