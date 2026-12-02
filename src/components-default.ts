import type {
  USplitterProps,
  Emits as USplitterEmits,
  Slots as USplitterSlots,
} from './USplitter.vue';
import type { USplitterPanelProps } from './USplitterPanel.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    USplitter?: UiloComponentDefault<USplitterProps, USplitterEmits, USplitterSlots>;
    USplitterPanel?: UiloComponentDefault<USplitterPanelProps, object, object>;
  }
}
