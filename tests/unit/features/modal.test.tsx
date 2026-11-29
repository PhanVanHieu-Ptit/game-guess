import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { Modal } from '@/features/ui/modal';

beforeEach(() => {
  // JSDOM chưa triển khai API dialog; dùng thuộc tính open như trình duyệt.
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: {
      configurable: true,
      value: function (this: HTMLDialogElement) {
        this.setAttribute('open', '');
      },
    },
    close: {
      configurable: true,
      value: function (this: HTMLDialogElement) {
        this.removeAttribute('open');
      },
    },
  });
});

it('thả một lượt giữ từ cảnh không bấm nút mới; lượt chạm mới trong hộp vẫn dùng được', () => {
  const next = vi.fn();
  fireEvent.pointerDown(document.body);
  render(
    <Modal open label="Kết quả" variant="full">
      <button onClick={next}>Màn tiếp</button>
    </Modal>,
  );
  const button = screen.getByRole('button', { name: 'Màn tiếp' });
  fireEvent.pointerUp(button);
  fireEvent.click(button, { detail: 1 });
  expect(next).not.toHaveBeenCalled();

  fireEvent.pointerDown(button);
  fireEvent.pointerUp(button);
  fireEvent.click(button, { detail: 1 });
  expect(next).toHaveBeenCalledTimes(1);
});

it('bàn phím và công cụ trợ năng không cần lượt chạm để kích hoạt nút', () => {
  const next = vi.fn();
  render(
    <Modal open label="Kết quả">
      <button onClick={next}>Màn tiếp</button>
    </Modal>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Màn tiếp' }), {
    detail: 0,
  });
  expect(next).toHaveBeenCalledTimes(1);
});

it('mở lại hộp không dùng lại lượt chạm chưa kết thúc của lần mở trước', () => {
  const next = vi.fn();
  const content = (open: boolean) => (
    <Modal open={open} label="Kết quả">
      <button onClick={next}>Màn tiếp</button>
    </Modal>
  );
  const view = render(content(true));
  fireEvent.pointerDown(screen.getByRole('button', { name: 'Màn tiếp' }));
  view.rerender(content(false));
  view.rerender(content(true));
  fireEvent.click(screen.getByRole('button', { name: 'Màn tiếp' }), {
    detail: 1,
  });
  expect(next).not.toHaveBeenCalled();
});
