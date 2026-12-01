import type { SplitterDirection } from './USplitter.vue';
import type { ComputedRef, InjectionKey, Ref } from 'vue';

export interface SplitterPanelState {
  id: string;
  sizePx: Ref<number | null>;
  min: ComputedRef<number>;
  max: ComputedRef<number>;
  resizable: ComputedRef<boolean>;
  element: Ref<HTMLElement | null>;
}

export interface SplitterContext {
  direction: ComputedRef<SplitterDirection>;
  label: ComputedRef<string>;
  panels: SplitterPanelState[];
  register: (panel: SplitterPanelState) => void;
  unregister: (id: string) => void;
  readSize: (index: number) => number;
  resizeTo: (index: number, startA: number, startB: number, delta: number) => void;
  resizeBy: (index: number, delta: number) => void;
}

export const SPLITTER_CONTEXT: InjectionKey<SplitterContext> = Symbol('u-splitter');
