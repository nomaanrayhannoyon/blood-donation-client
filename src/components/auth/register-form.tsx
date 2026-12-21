"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { AvatarUpload } from "@/components/shared/avatar-upload";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BLOOD_GROUPS } from "@/constants/user";
import { DISTRICTS, upazilasFor } from "@/constants/locations";
import { useAuth } from "@/contexts/auth-context";
import { ApiRequestError } from "@/lib/api";
import { authService } from "@/services/auth.service";

const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name").max(100),
    email: z.string().trim().email("Enter a valid email address"),
    avatar: z
      .string()
      .trim()
      .url("Enter a valid image URL")
      .optional()
      .or(z.literal(""))
      .nullable(),
    bloodGroup: z.enum(BLOOD_GROUPS),
    district: z.string().trim().min(2, "Enter your district"),
    upazila: z.string().trim().min(2, "Enter your upazila"),
    password: z.string().min(8, "Use at least 8 characters"),
    confirmPassword: z.string().min(8, "Use at least 8 characters"),
  })
  .refine(
    (values) => upazilasFor(values.district).includes(values.upazila) || values.upazila === "",
    { path: ["upazila"], message: "Upazila does not belong to the selected district" }
  )
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type RegisterValues = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const router = useRouter();
  const { refresh } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      avatar: "",
      bloodGroup: "O+",
      district: "",
      upazila: "",
      password: "",
      confirmPassword: "",
    },
  });

  const district = watch("district");
  const upazila = watch("upazila");

  useEffect(() => {
    // When district changes, reset upazila to prevent invalid state
    // (upazila must belong to the newly selected district)
    if (district !== "" && upazila !== "") {
      const validUpazilas = upazilasFor(district);
      if (!validUpazilas.includes(upazila)) {
        setValue("upazila", "");
      }
    }
  }, [district, upazila, setValue]);

  async function onSubmit(values: RegisterValues) {
    setServerError(null);
    try {
      await authService.signUp({
        name: values.name,
        email: values.email,
        password: values.password,
        image: values.avatar,
        bloodGroup: values.bloodGroup,
        district: values.district,
        upazila: values.upazila,
      });
      // Registration successful: show popup and redirect to Sign In
      // Do NOT auto-login (autoSignIn: false in auth config)
      setSuccess("Registration successful! Please sign in.");
      router.push("/login");
    } catch (error) {
      setServerError(
        error instanceof ApiRequestError
          ? error.message
          : "Unable to create your account. Please try again."
      );
    }
  }

  return (
    <Card className="glass-panel mx-auto w-full max-w-xl border-border/70 p-1 shadow-2xl">
      <CardHeader className="items-center gap-4 text-center">
        <BrandLogo />
        <CardTitle className="text-3xl font-bold tracking-tight">Create your account</CardTitle>
        <CardDescription>
          Join the network and start making a difference.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
              {errors.name ? <p className="text-sm text-destructive">{errors.name.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
              {errors.email ? <p className="text-sm text-destructive">{errors.email.message}</p> : null}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label>Avatar (optional)</Label>
              <AvatarUpload
                value={watch("avatar") ?? ""}
                onChange={(url) => setValue("avatar", url, { shouldValidate: true })}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="avatar">Avatar URL (optional)</Label>
              <Input id="avatar" type="url" placeholder="https://example.com/avatar.png" aria-invalid={!!errors.avatar} {...register("avatar")} />
              {errors.avatar ? <p className="text-sm text-destructive">{errors.avatar.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="bloodGroup">Blood group</Label>
              <Controller
                control={control}
                name="bloodGroup"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="bloodGroup" className="w-full">
                      <SelectValue placeholder="Select blood group" />
                    </SelectTrigger>
                    <SelectContent>
                      {BLOOD_GROUPS.map((group) => (
                        <SelectItem key={group} value={group}>
                          {group}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.bloodGroup ? <p className="text-sm text-destructive">{errors.bloodGroup.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="district">District</Label>
              <Controller
                control={control}
                name="district"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="district" className="w-full">
                      <SelectValue placeholder="Select district" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All districts</SelectItem>
                      {DISTRICTS.map((item) => (
                        <SelectItem key={item} value={item}>{item}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.district ? <p className="text-sm text-destructive">{errors.district.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="upazila">Upazila</Label>
              <Controller
                control={control}
                name="upazila"
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={district === ""}
                  >
                    <SelectTrigger id="upazila" className="w-full">
                      <SelectValue placeholder="Select upazila" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All upazilas</SelectItem>
                      {upazilasFor(district).map((item) => (
                        <SelectItem key={item} value={item}>{item}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.upazila ? <p className="text-sm text-destructive">{errors.upazila.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  aria-invalid={!!errors.password}
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md hover:bg-brand/5 focus:outline-none focus:ring-2 focus:ring-brand/20"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {errors.password ? <p className="text-sm text-destructive">{errors.password.message}</p> : null}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <Input id="confirmPassword" type="password" autoComplete="new-password" aria-invalid={!!errors.confirmPassword} {...register("confirmPassword")} />
              {errors.confirmPassword ? <p className="text-sm text-destructive">{errors.confirmPassword.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Button type="button" onClick={() => router.push("/api/auth/google")} className="w-full flex items-center justify-center gap-2">
                <img src="https://ssl.gstatic.com/identity/images/g-logo.svg" alt="Google" className="h-5 w-auto" />
                Sign in with Google
              </Button>
            </div>
          </div>

          {serverError ? (
            <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {serverError}
            </p>
          ) : null}
          {success ? (
            <p role="alert" className="rounded-md bg-brand/10 px-3 py-2 text-sm text-brand">
              {success}
            </p>
          ) : null}

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Creating account...
              </>
            ) : (
              "Create account"
            )}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-brand hover:underline">
            Sign in
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}