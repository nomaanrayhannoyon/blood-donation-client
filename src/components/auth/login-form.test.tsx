import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { signIn, refresh, replace } = vi.hoisted(() => ({
  signIn: vi.fn(),
  refresh: vi.fn(),
  replace: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace, refresh: vi.fn(), push: vi.fn() }),
}));
vi.mock("@/contexts/auth-context", () => ({
  useAuth: () => ({ refresh }),
}));
vi.mock("@/services/auth.service", () => ({
  authService: { signIn },
}));

import { LoginForm } from "./login-form";

describe("LoginForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    signIn.mockResolvedValue(undefined);
  });

  it("shows guidance entry links for Donor, Volunteer and Admin on one login form", () => {
    render(<LoginForm />);
    expect(screen.getByRole("button", { name: /Donor sign in/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Volunteer sign in/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Admin sign in/i })).toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("routes by the authenticated database role regardless of the selected guidance card", async () => {
    const user = userEvent.setup();
    refresh.mockResolvedValue({ id: "1", name: "Admin", email: "admin@test.com", role: "admin" });
    render(<LoginForm />);

    await user.click(screen.getByRole("button", { name: /Volunteer sign in/i }));
    await user.type(screen.getByLabelText("Email address"), "admin@test.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(signIn).toHaveBeenCalledWith({ email: "admin@test.com", password: "password123" });
    expect(replace).toHaveBeenCalledWith("/dashboard/admin");
  });

  it("routes volunteers to the volunteer dashboard", async () => {
    const user = userEvent.setup();
    refresh.mockResolvedValue({ id: "2", name: "Vol", email: "vol@test.com", role: "volunteer" });
    render(<LoginForm />);

    await user.type(screen.getByLabelText("Email address"), "vol@test.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(replace).toHaveBeenCalledWith("/dashboard/volunteer");
  });
});
