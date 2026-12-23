import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { signOut } = vi.hoisted(() => ({ signOut: vi.fn() }));
const mockUser = {
  id: "1",
  name: "Asha Rahman",
  email: "asha@test.com",
  image: null,
  role: "donor" as const,
  status: "active" as const,
};

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn(), refresh: vi.fn() }),
}));
vi.mock("@/contexts/auth-context", () => ({
  useAuth: () => ({ user: mockUser, signOut }),
}));

Object.defineProperty(Element.prototype, "hasPointerCapture", { value: () => false });
Object.defineProperty(Element.prototype, "setPointerCapture", { value: () => undefined });
Object.defineProperty(Element.prototype, "releasePointerCapture", { value: () => undefined });
Object.defineProperty(Element.prototype, "scrollIntoView", { value: () => undefined });

import { UserProfileMenu } from "./user-profile-menu";

describe("UserProfileMenu", () => {
  beforeEach(() => vi.clearAllMocks());

  it("shows the authenticated avatar initials, name and email", () => {
    render(<UserProfileMenu />);
    const trigger = screen.getByRole("button", { name: "Account menu" });
    expect(trigger).toHaveTextContent("Asha Rahman");
    expect(trigger).toHaveTextContent("asha@test.com");
    expect(screen.getByText("AR")).toBeInTheDocument();
  });

  it("opens a dropdown with Dashboard, My Profile and Logout", async () => {
    const user = userEvent.setup();
    render(<UserProfileMenu />);
    await user.click(screen.getByRole("button", { name: "Account menu" }));
    expect(await screen.findByRole("menuitem", { name: "Dashboard" })).toHaveAttribute("href", "/dashboard");
    expect(screen.getByRole("menuitem", { name: "My Profile" })).toHaveAttribute("href", "/dashboard/profile");
    expect(screen.getByRole("menuitem", { name: "Logout" })).toBeInTheDocument();
  });
});
