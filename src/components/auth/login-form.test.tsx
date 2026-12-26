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

  it("renders email and password form fields", () => {
    render(<LoginForm />);
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("routes donors to the donor dashboard via database role", async () => {
    const user = userEvent.setup();
    refresh.mockResolvedValue({ id: "1", name: "Admin", email: "admin@test.com", role: "admin" });
    render(<LoginForm />);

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

  it("routes admins to the admin dashboard", async () => {
    const user = userEvent.setup();
    refresh.mockResolvedValue({ id: "3", name: "Admin", email: "admin@test.com", role: "admin" });
    render(<LoginForm />);

    await user.type(screen.getByLabelText("Email address"), "donor@test.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(replace).toHaveBeenCalledWith("/dashboard/admin");
  });
});
