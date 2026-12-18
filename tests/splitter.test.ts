import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { h, nextTick } from 'vue';

import { USplitter, USplitterPanel } from '../src';

const panel = (props: Record<string, unknown>, label: string) =>
  h(USplitterPanel, props, {
    default: () => h('div', { style: 'width: 100%; height: 100%' }, label),
  });

const mountSplitter = (props: Record<string, unknown> = {}) =>
  mount(USplitter, {
    props,
    attrs: { style: 'width: 600px; height: 300px' },
    attachTo: document.body,
    slots: {
      default: () => [panel({ size: 200, min: 120 }, 'A'), panel({ min: 100 }, 'B')],
    },
  });

const firePointer = (divider: HTMLElement, type: string, clientX: number): void => {
  divider.dispatchEvent(
    new PointerEvent(type, { clientX, clientY: 0, pointerId: 1, bubbles: true }),
  );
};

describe('USplitter', () => {
  it('渲染面板与分割条，并提供可访问名称', async () => {
    const wrapper = mountSplitter({ label: '调整分栏' });
    await nextTick();

    expect(wrapper.findAll('.u-splitter__panel')).toHaveLength(2);
    const divider = wrapper.find('.u-splitter__divider');
    expect(divider.exists()).toBe(true);
    expect(divider.attributes('role')).toBe('separator');
    expect(divider.attributes('aria-orientation')).toBe('vertical');
    expect(divider.attributes('aria-label')).toBe('调整分栏');
    expect(divider.attributes('tabindex')).toBe('0');

    wrapper.unmount();
  });

  it('方向切换为 vertical 时分割条为水平方向', async () => {
    const wrapper = mountSplitter({ direction: 'vertical' });
    await nextTick();
    expect(wrapper.classes()).toContain('u-splitter--vertical');
    expect(wrapper.find('.u-splitter__divider').attributes('aria-orientation')).toBe('horizontal');
    wrapper.unmount();
  });

  it('键盘方向键按步长调整相邻面板', async () => {
    const wrapper = mountSplitter();
    await nextTick();
    const divider = wrapper.find('.u-splitter__divider');
    await divider.trigger('keydown', { key: 'ArrowRight' });

    const panels = wrapper.findAll('.u-splitter__panel');
    expect(panels[0]!.attributes('style')).toContain('flex: 0 0 216px');
    expect(wrapper.emitted('resize')?.[0]?.[0]).toBe(0);

    wrapper.unmount();
  });

  it('不突破面板的最小尺寸', async () => {
    const wrapper = mountSplitter();
    await nextTick();
    const divider = wrapper.find('.u-splitter__divider');
    for (let index = 0; index < 12; index += 1) {
      await divider.trigger('keydown', { key: 'ArrowLeft' });
    }
    expect(wrapper.findAll('.u-splitter__panel')[0]!.attributes('style')).toContain(
      'flex: 0 0 120px',
    );
    wrapper.unmount();
  });

  it('指针拖拽更新相邻面板尺寸', async () => {
    const wrapper = mountSplitter();
    await nextTick();
    const divider = wrapper.find('.u-splitter__divider').element as HTMLElement;

    firePointer(divider, 'pointerdown', 200);
    firePointer(divider, 'pointermove', 240);
    firePointer(divider, 'pointerup', 240);
    await nextTick();

    expect(wrapper.findAll('.u-splitter__panel')[0]!.attributes('style')).toContain(
      'flex: 0 0 240px',
    );
    expect(wrapper.findAll('.u-splitter__panel')[1]!.attributes('style')).toContain(
      'flex: 0 0 360px',
    );
    wrapper.unmount();
  });

  it('面板脱离 USplitter 使用时抛出错误', () => {
    expect(() => mount(USplitterPanel, { props: { size: 100 } })).toThrow(
      'USplitterPanel must be used inside USplitter',
    );
  });

  it('指针捕获抛错时忽略异常并继续拖拽', async () => {
    const wrapper = mountSplitter();
    await nextTick();
    const divider = wrapper.find('.u-splitter__divider').element as HTMLElement;
    const setPointerCapture = vi.fn(() => {
      throw new Error('capture unavailable');
    });
    const releasePointerCapture = vi.fn(() => {
      throw new Error('capture unavailable');
    });
    Object.defineProperty(divider, 'setPointerCapture', {
      value: setPointerCapture,
      configurable: true,
    });
    Object.defineProperty(divider, 'releasePointerCapture', {
      value: releasePointerCapture,
      configurable: true,
    });
    firePointer(divider, 'pointerdown', 200);
    firePointer(divider, 'pointermove', 230);
    firePointer(divider, 'pointerup', 230);
    await nextTick();
    expect(setPointerCapture).toHaveBeenCalledWith(1);
    expect(releasePointerCapture).toHaveBeenCalledWith(1);
    expect(wrapper.findAll('.u-splitter__panel')[0]!.attributes('style')).toContain(
      'flex: 0 0 230px',
    );
    wrapper.unmount();
  });

  it('Home 与 End 键将面板调整到最小与最大边界', async () => {
    const wrapper = mountSplitter();
    await nextTick();
    const divider = wrapper.find('.u-splitter__divider');
    await divider.trigger('keydown', { key: 'Home' });
    expect(wrapper.emitted('resize')?.at(-1)?.[1]).toEqual([120, 480]);
    await divider.trigger('keydown', { key: 'End' });
    expect(wrapper.emitted('resize')?.at(-1)?.[1]).toEqual([500, 100]);
    wrapper.unmount();
  });

  it('相邻面板不可调整时禁用分割条', async () => {
    const wrapper = mount(USplitter, {
      props: { label: '固定分栏' },
      attachTo: document.body,
      slots: {
        default: () => [panel({ size: 200 }, 'A'), panel({ min: 100, resizable: false }, 'B')],
      },
    });
    await nextTick();
    const divider = wrapper.find('.u-splitter__divider');
    expect(divider.attributes('aria-disabled')).toBe('true');
    expect(divider.attributes('tabindex')).toBe('-1');
    await divider.trigger('keydown', { key: 'ArrowRight' });
    expect(wrapper.emitted('resize')).toBeUndefined();
    wrapper.unmount();
  });
});
