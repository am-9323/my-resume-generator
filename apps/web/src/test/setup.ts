import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// jsdom にない機能のうち、画面の部品が呼ぶもの
window.scrollTo = vi.fn();

afterEach(() => {
  cleanup();
});
