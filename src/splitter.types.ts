/** 分割方向。 */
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
