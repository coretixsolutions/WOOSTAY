import "@testing-library/jest-dom";
import { vi, expect } from "vitest";
import * as matchers from "vitest-axe/matchers";
expect.extend(matchers);

// Mock next/navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), back: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

// Mock next/image
vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => props,
}));
