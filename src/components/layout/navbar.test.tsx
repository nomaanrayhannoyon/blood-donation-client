import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}));

import { Navbar } from "./navbar";
import { AuthProvider, useAuth } from "@/contexts/auth-context";

describe("Navbar", () => {
  it("shows only the required navigation and auth actions (unauthenticated)", () => {
    const { replace } = vi.hoisted(() => ({ replace: vi.fn() }));
    vi.mock("next/navigation", () => ({
      usePathname: () => "/",
      useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
    }));

    render(
      <AuthProvider>
        <Navbar />
      </AuthProvider>
    );

    expect(screen.getAllByRole("link", { name: "VitalDrop home" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Home" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Donation Requests" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Find a Donor" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Sign In" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Join as a Donor" }).length).toBeGreaterThan(0);

    expect(screen.queryByRole("link", { name: /donate now/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /find donors/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /how it works/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /contact/i })).not.toBeInTheDocument();
  });
});
