import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn(), replace: vi.fn() }),
}));

vi.mock("@/contexts/auth-context", () => ({
  useAuth: () => ({ refresh: vi.fn() }),
}));

import { RegisterForm } from "./register-form";

// jsdom lacks the pointer-capture APIs Radix Select uses.
Object.defineProperty(Element.prototype, "hasPointerCapture", { value: () => false });
Object.defineProperty(Element.prototype, "setPointerCapture", { value: () => undefined });
Object.defineProperty(Element.prototype, "releasePointerCapture", { value: () => undefined });
Object.defineProperty(Element.prototype, "scrollIntoView", { value: () => undefined });

describe("RegisterForm location dropdowns", () => {
  it("loads real districts and cascades upazilas from the selected district", async () => {
    const user = userEvent.setup();
    render(<RegisterForm />);

    const districtTrigger = screen.getByLabelText("District");
    await user.click(districtTrigger);
    await user.click(await screen.findByRole("option", { name: "Dhaka" }));

    expect(districtTrigger).toHaveTextContent("Dhaka");

    const upazilaTrigger = screen.getByLabelText("Upazila");
    expect(upazilaTrigger).toBeEnabled();
    await user.click(upazilaTrigger);

    expect(await screen.findByRole("option", { name: "Dhamrai" })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "Bishwanath" })).not.toBeInTheDocument();
  });
});
