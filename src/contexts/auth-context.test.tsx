import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { replaceMock } = vi.hoisted(() => ({ replaceMock: vi.fn() }));

vi.mock("@/services/auth.service", () => ({
  authService: {
    getSession: vi.fn(),
    getMe: vi.fn(),
    issueToken: vi.fn(),
    signOut: vi.fn(),
  },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock, push: vi.fn(), refresh: vi.fn() }),
}));

import { ProtectedRoute } from "@/components/auth/protected-route";
import { AuthProvider, useAuth } from "./auth-context";
import { authService } from "@/services/auth.service";
import type { AuthSession } from "@/types/auth";

const session: AuthSession = {
  user: {
    id: "1",
    name: "Donor One",
    email: "donor@test.com",
    image: null,
    role: "donor",
    status: "active",
  },
  session: { id: "s1", userId: "1", expiresAt: "2030-01-01T00:00:00.000Z" },
};

function CurrentUser() {
  const { user, isLoading } = useAuth();
  return <div>{isLoading ? "Loading" : (user?.name ?? "Anonymous")}</div>;
}

describe("session persistence and route protection", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(authService.getMe).mockResolvedValue(session.user as NonNullable<typeof session.user>);
    vi.mocked(authService.issueToken).mockResolvedValue({
      token: "jwt",
      tokenType: "Bearer",
      expiresIn: 900,
    });
  });

  it("restores the session again after a simulated page refresh", async () => {
    vi.mocked(authService.getSession).mockResolvedValue(session);

    const first = render(
      <AuthProvider>
        <CurrentUser />
      </AuthProvider>
    );
    expect(await screen.findByText("Donor One")).toBeInTheDocument();
    first.unmount();

    render(
      <AuthProvider>
        <CurrentUser />
      </AuthProvider>
    );
    expect(await screen.findByText("Donor One")).toBeInTheDocument();
    expect(authService.getSession).toHaveBeenCalledTimes(2);
  });

  it("uses the DB-backed role even when the cached session role is stale", async () => {
    vi.mocked(authService.getSession).mockResolvedValue(session);
    vi.mocked(authService.getMe).mockResolvedValue({
      ...(session.user as NonNullable<typeof session.user>),
      role: "admin",
    });

    function RoleView() {
      const { user } = useAuth();
      return <div>ROLE={user?.role}</div>;
    }

    render(
      <AuthProvider>
        <RoleView />
      </AuthProvider>
    );

    expect(await screen.findByText("ROLE=admin")).toBeInTheDocument();
  });

  it("redirects unauthenticated users away from protected routes", async () => {
    vi.mocked(authService.getSession).mockResolvedValue({
      user: null,
      session: null,
    });

    render(
      <AuthProvider>
        <ProtectedRoute>
          <div>Private content</div>
        </ProtectedRoute>
      </AuthProvider>
    );

    await waitFor(() => expect(replaceMock).toHaveBeenCalledWith("/login"));
    expect(screen.queryByText("Private content")).not.toBeInTheDocument();
  });

  it("renders protected content for a restored session", async () => {
    vi.mocked(authService.getSession).mockResolvedValue(session);

    render(
      <AuthProvider>
        <ProtectedRoute>
          <div>Private content</div>
        </ProtectedRoute>
      </AuthProvider>
    );

    expect(await screen.findByText("Private content")).toBeInTheDocument();
    expect(replaceMock).not.toHaveBeenCalled();
  });
});
