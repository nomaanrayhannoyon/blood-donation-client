"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, ShieldCheck, UserRound, UsersRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getDashboardPath } from "@/constants/navigation";
import { useAuth } from "@/contexts/auth-context";
import { ApiRequestError } from "@/lib/api";
import { authService } from "@/services/auth.service";
import type { UserRole } from "@/types/user";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginValues = z.infer<typeof loginSchema>;

const roleGuides: {
  role: UserRole;
  title: string;
  description: string;
  icon: typeof UserRound;
}[] = [
  {
    role: "donor",
    title: "Donor",
    description: "Manage your profile, post requests and respond to people in need.",
    icon: UserRound,
  },
  {
    role: "volunteer",
    title: "Volunteer",
    description: "Review all requests and update their status. Promoted by an admin.",
    icon: UsersRound,
  },
  {
    role: "admin",
    title: "Admin",
    description: "Full platform statistics, user management and status controls.",
    icon: ShieldCheck,
  },
];

export function LoginForm() {
  const router = useRouter();
  const { refresh } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const emailField = register("email");

  async function onSubmit(values: LoginValues) {
    setServerError(null);
    try {
      await authService.signIn(values);
      const user = await refresh();
      if (!user) {
        setServerError("Signed in, but the session could not be restored.");
        return;
      }
      // Role comes from the authenticated database user, never from the URL or
      // from the role guidance selected on this page.
      router.replace(getDashboardPath(user.role));
      router.refresh();
    } catch (error) {
      setServerError(
        error instanceof ApiRequestError
          ? error.message
          : "Unable to sign in. Please try again."
      );
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <Card className="glass-panel border-border/70 p-1 shadow-2xl">
        <CardHeader className="items-center gap-4 text-center">
          <BrandLogo />
          <CardTitle className="text-3xl font-bold tracking-tight">Welcome back</CardTitle>
          <CardDescription>
            One secure sign-in for Donors, Volunteers and Admins.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
                {...emailField}
                ref={(node) => {
                  emailField.ref(node);
                  emailRef.current = node;
                }}
              />
              {errors.email ? <p className="text-sm text-destructive">{errors.email.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="pr-11"
                  aria-invalid={!!errors.password}
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password ? <p className="text-sm text-destructive">{errors.password.message}</p> : null}
            </div>

            {serverError ? (
              <p role="alert" className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {serverError}
              </p>
            ) : null}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New to VitalDrop?{" "}
            <Link href="/register" className="font-medium text-brand hover:underline">
              Create a donor account
            </Link>
          </p>
        </CardContent>
      </Card>

      <section
        id="role-guide"
        aria-label="Role sign-in guidance"
        className="rounded-2xl border border-border/70 bg-card/80 p-5 backdrop-blur"
      >
        <p className="eyebrow">Sign in by role</p>
        <h2 className="mt-1 text-lg font-semibold">
          Choose your role to see what&apos;s available
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Every role uses the same email and password form above. Your permissions and
          destination dashboard are verified from your database account after sign-in;
          no role is selected in the URL or sent with your credentials.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {roleGuides.map((guide) => {
            const Icon = guide.icon;
            const selected = selectedRole === guide.role;
            return (
              <div
                key={guide.role}
                className={`flex flex-col items-start gap-2 rounded-xl border p-4 transition-colors motion-reduce:transition-none ${
                  selected
                    ? "border-brand/70 bg-brand-soft"
                    : "border-border/70 bg-surface/60 hover:border-brand/40 hover:bg-brand-soft/50"
                }`}
              >
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setSelectedRole(guide.role);
                    emailRef.current?.focus();
                  }}
                  className="flex flex-col items-start gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon className="size-5 text-brand-text" aria-hidden="true" />
                  <span className="text-sm font-semibold">{guide.title} sign in</span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {guide.description}
                  </span>
                </button>
                {guide.role === "donor" ? (
                  <Link
                    href="/register"
                    className="mt-auto pt-1 text-xs font-medium text-brand-text hover:underline"
                  >
                    No account yet? Register as a donor
                  </Link>
                ) : (
                  <span className="mt-auto pt-1 text-xs font-medium text-brand-text">
                    Use your registered credentials above
                  </span>
                )}
              </div>
            );
          })}
        </div>
        {selectedRole ? (
          <p className="mt-3 rounded-xl bg-brand-soft px-3 py-2 text-xs text-brand-text">
            {selectedRole === "admin"
              ? "Admin access is granted server-side to promoted accounts only. No default admin credentials exist."
              : selectedRole === "volunteer"
                ? "Volunteer access is granted by an admin from User Management. Sign in with your own registered email and password."
                : "Donors are assigned automatically at registration. Sign in with your registered email and password."}
          </p>
        ) : null}
      </section>
    </div>
  );
}
