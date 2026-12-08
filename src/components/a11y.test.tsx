import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { axe } from "vitest-axe";
import { Button } from "./ui/button";
import { Input, Textarea } from "./ui/input";

describe("accessibility (axe)", () => {
  it("button has no axe violations", async () => {
    const { container } = render(<Button>Book a stay</Button>);
    const results = await axe(container);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (expect(results) as any).toHaveNoViolations();
  });

  it("labeled input has no axe violations", async () => {
    const { container } = render(
      <div>
        <label htmlFor="name">Name</label>
        <Input id="name" />
      </div>
    );
    const results = await axe(container);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (expect(results) as any).toHaveNoViolations();
  });

  it("labeled textarea has no axe violations", async () => {
    const { container } = render(
      <div>
        <label htmlFor="msg">Message</label>
        <Textarea id="msg" />
      </div>
    );
    const results = await axe(container);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (expect(results) as any).toHaveNoViolations();
  });
});
