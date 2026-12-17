"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BLOOD_GROUPS } from "@/constants/user";
import { DISTRICTS, upazilasFor } from "@/constants/locations";
import { ApiRequestError } from "@/lib/api";
import { donationService } from "@/services/donation.service";
import type {
  CreateDonationInput,
  DonationRequestDetail,
} from "@/types/donation";

const schema = z
  .object({
    recipientName: z.string().trim().min(2).max(100),
    district: z.string().min(1),
    upazila: z.string().min(1),
    bloodGroup: z.enum(BLOOD_GROUPS),
    donationDate: z.string().min(1),
    donationTime: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, "Use HH:mm"),
    hospital: z.string().trim().min(2).max(150),
    address: z.string().trim().min(5).max(300),
    message: z.string().trim().max(1000).optional(),
  })
  .refine(
    (value) => value.donationDate >= new Date().toISOString().slice(0, 10),
    { path: ["donationDate"], message: "Date cannot be in the past" }
  )
  .refine(
    (value) => upazilasFor(value.district).includes(value.upazila),
    { path: ["upazila"], message: "Upazila does not belong to the district" }
  );

type Values = z.infer<typeof schema>;

function toValues(request?: DonationRequestDetail): Values {
  return {
    recipientName: request?.recipientName ?? "",
    district: request?.district ?? "",
    upazila: request?.upazila ?? "",
    bloodGroup: request?.bloodGroup ?? "O+",
    donationDate: request
      ? new Date(request.donationDate).toISOString().slice(0, 10)
      : new Date().toISOString().slice(0, 10),
    donationTime: request?.donationTime ?? "10:00",
    hospital: request?.hospital ?? "",
    address: request?.address ?? "",
    message: request?.message ?? "",
  };
}

export function DonationForm({
  initial,
  onSaved,
}: {
  initial?: DonationRequestDetail;
  onSaved: (request: DonationRequestDetail) => void;
}) {
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: toValues(initial),
  });
  const district = watch("district");

  async function onSubmit(values: Values) {
    setServerError(null);
    try {
      const input: CreateDonationInput = {
        recipientName: values.recipientName,
        district: values.district,
        upazila: values.upazila,
        bloodGroup: values.bloodGroup,
        donationDate: values.donationDate,
        donationTime: values.donationTime,
        hospital: values.hospital,
        address: values.address,
        message: values.message || null,
      };
      const result = initial
        ? await donationService.updateMine(initial.id, input)
        : await donationService.create(input);
      onSaved(result);
    } catch (error) {
      setServerError(
        error instanceof ApiRequestError ? error.message : "Could not save the request"
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="recipientName">Recipient name</Label>
          <Input id="recipientName" {...register("recipientName")} />
          {errors.recipientName ? <p className="text-sm text-destructive">{errors.recipientName.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="bloodGroup">Blood group</Label>
          <Controller
            control={control}
            name="bloodGroup"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="bloodGroup" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {BLOOD_GROUPS.map((group) => (
                    <SelectItem key={group} value={group}>{group}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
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
                  {DISTRICTS.map((item) => (
                    <SelectItem key={item} value={item}>{item}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="upazila">Upazila</Label>
          <Controller
            control={control}
            name="upazila"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="upazila" className="w-full">
                  <SelectValue placeholder="Select upazila" />
                </SelectTrigger>
                <SelectContent>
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
          <Label htmlFor="donationDate">Donation date</Label>
          <Input id="donationDate" type="date" {...register("donationDate")} />
          {errors.donationDate ? <p className="text-sm text-destructive">{errors.donationDate.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="donationTime">Donation time (HH:mm)</Label>
          <Input id="donationTime" type="time" {...register("donationTime")} />
          {errors.donationTime ? <p className="text-sm text-destructive">{errors.donationTime.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="hospital">Hospital</Label>
          <Input id="hospital" {...register("hospital")} />
          {errors.hospital ? <p className="text-sm text-destructive">{errors.hospital.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <Input id="address" {...register("address")} />
          {errors.address ? <p className="text-sm text-destructive">{errors.address.message}</p> : null}
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="message">Message (optional)</Label>
          <Textarea id="message" {...register("message")} />
        </div>
      </div>
      {serverError ? (
        <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {serverError}
        </p>
      ) : null}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
        {initial ? "Save changes" : "Create request"}
      </Button>
    </form>
  );
}
