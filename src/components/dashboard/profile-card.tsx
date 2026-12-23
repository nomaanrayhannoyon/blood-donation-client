"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Pencil } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { AvatarUpload } from "@/components/shared/avatar-upload";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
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
import { Skeleton } from "@/components/ui/skeleton";
import {
  DISTRICTS,
  isValidDistrict,
  isValidUpazilaForDistrict,
  upazilasFor,
} from "@/constants/locations";
import { BLOOD_GROUPS } from "@/constants/user";
import { useAuth } from "@/contexts/auth-context";
import { ApiRequestError } from "@/lib/api";
import { userService } from "@/services/user.service";
import type { PublicUser, UpdateProfileInput } from "@/types/user";

const profileSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name").max(100),
    image: z
      .string()
      .trim()
      .url("Enter a valid image URL")
      .optional()
      .or(z.literal("")),
    bloodGroup: z.enum(BLOOD_GROUPS),
    district: z.string().refine(isValidDistrict, "Select a valid district"),
    upazila: z.string().min(1, "Select an upazila"),
  })
  .superRefine((values, ctx) => {
    if (
      values.district &&
      values.upazila &&
      !isValidUpazilaForDistrict(values.upazila, values.district)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["upazila"],
        message: "Upazila does not belong to the selected district",
      });
    }
  });

type ProfileValues = z.infer<typeof profileSchema>;

function messageFrom(error: unknown, fallback: string): string {
  return error instanceof ApiRequestError ? error.message : fallback;
}

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function ProfileCard() {
  const { refresh } = useAuth();
  const [profile, setProfile] = useState<PublicUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({ resolver: zodResolver(profileSchema) });

  const district = watch("district");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await userService.getMe();
        if (active) setProfile(data);
      } catch (error) {
        if (active) setLoadError(messageFrom(error, "Could not load your profile."));
      } finally {
        if (active) setIsLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!profile) return;
    reset({
      name: profile.name,
      image: profile.image ?? "",
      bloodGroup: profile.bloodGroup ?? "O+",
      district: profile.district ?? "",
      upazila: profile.upazila ?? "",
    });
  }, [profile, reset]);

  const startEditing = useCallback(() => {
    setSaveError(null);
    setSuccess(null);
    setIsEditing(true);
  }, []);

  const cancelEditing = useCallback(() => {
    if (profile) {
      reset({
        name: profile.name,
        image: profile.image ?? "",
        bloodGroup: profile.bloodGroup ?? "O+",
        district: profile.district ?? "",
        upazila: profile.upazila ?? "",
      });
    }
    setSaveError(null);
    setIsEditing(false);
  }, [profile, reset]);

  async function onSubmit(values: ProfileValues) {
    setSaveError(null);
    setSuccess(null);
    try {
      const input: UpdateProfileInput = {
        name: values.name,
        image: values.image || null,
        bloodGroup: values.bloodGroup,
        district: values.district,
        upazila: values.upazila,
      };
      const updated = await userService.updateMe(input);
      setProfile(updated);
      await refresh();
      setIsEditing(false);
      setSuccess("Profile updated successfully.");
    } catch (error) {
      setSaveError(messageFrom(error, "Could not save your profile."));
    }
  }

  if (isLoading) {
    return (
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="size-16 rounded-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (loadError || !profile) {
    return (
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>{loadError ?? "No profile data available."}</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-3xl border-border/80 shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-1.5">
          <CardTitle className="text-2xl">My profile</CardTitle>
          <CardDescription>Keep your donor details up to date.</CardDescription>
        </div>
        {!isEditing ? (
          <Button variant="outline" size="sm" onClick={startEditing}>
            <Pencil aria-hidden="true" />
            Edit
          </Button>
        ) : null}
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          <Avatar className="size-16">
            <AvatarImage src={profile.image ?? undefined} alt={profile.name} />
            <AvatarFallback className="bg-brand-soft text-brand">
              {initials(profile.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{profile.name}</p>
            <Badge variant="outline" className="mt-1">
              {profile.role}
            </Badge>
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" aria-invalid={!!errors.name} {...register("name")} />
                {errors.name ? <p className="text-sm text-destructive">{errors.name.message}</p> : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="profile-email">Email (read-only)</Label>
                <Input id="profile-email" value={profile.email} readOnly disabled className="opacity-70" />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label>Avatar</Label>
                <AvatarUpload
                  value={watch("image") ?? ""}
                  onChange={(url) => setValue("image", url ?? "", { shouldValidate: true })}
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="avatar">Avatar URL</Label>
                <Input id="avatar" type="url" placeholder="https://example.com/avatar.png" aria-invalid={!!errors.image} {...register("image")} />
                {errors.image ? <p className="text-sm text-destructive">{errors.image.message}</p> : null}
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
                    <Select
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value);
                        setValue("upazila", "", { shouldValidate: false });
                      }}
                    >
                      <SelectTrigger id="district" className="w-full">
                        <SelectValue placeholder="Select district" />
                      </SelectTrigger>
                      <SelectContent>
                        {DISTRICTS.map((item) => (
                          <SelectItem key={item} value={item}>{item}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.district ? <p className="text-sm text-destructive">{errors.district.message}</p> : null}
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="upazila">Upazila</Label>
                <Controller
                  control={control}
                  name="upazila"
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={!district}
                    >
                      <SelectTrigger id="upazila" className="w-full">
                        <SelectValue placeholder="Select upazila" />
                      </SelectTrigger>
                      <SelectContent>
                        {field.value && !upazilasFor(district).includes(field.value) ? (
                          <SelectItem value={field.value}>{field.value}</SelectItem>
                        ) : null}
                        {upazilasFor(district).map((item) => (
                          <SelectItem key={item} value={item}>{item}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.upazila ? <p className="text-sm text-destructive">{errors.upazila.message}</p> : null}
                {!district ? <p className="text-xs text-muted-foreground">Select a district first.</p> : null}
              </div>
            </div>

            {saveError ? (
              <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {saveError}
              </p>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Saving...
                  </>
                ) : (
                  "Save changes"
                )}
              </Button>
              <Button type="button" variant="outline" onClick={cancelEditing} disabled={isSubmitting}>
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Full name</p>
              <p className="font-medium">{profile.name}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Email (read-only)</p>
              <p className="font-medium">{profile.email}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Blood group</p>
              <p className="font-medium">{profile.bloodGroup ?? "Not set"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">District</p>
              <p className="font-medium">{profile.district ?? "Not set"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Upazila</p>
              <p className="font-medium">{profile.upazila ?? "Not set"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Avatar</p>
              <p className="truncate font-medium">{profile.image ?? "Not set"}</p>
            </div>
            {success ? (
              <p role="status" className="text-sm font-medium text-brand sm:col-span-2">
                {success}
              </p>
            ) : null}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
