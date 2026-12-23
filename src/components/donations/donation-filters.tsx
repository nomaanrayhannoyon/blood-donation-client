"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BLOOD_GROUPS } from "@/constants/user";
import { DISTRICTS } from "@/constants/locations";
import type { DonationListQuery } from "@/types/donation";

export function DonationFilters({
  onApply,
}: {
  onApply: (query: DonationListQuery) => void;
}) {
  const [status, setStatus] = useState("all");
  const [district, setDistrict] = useState("all");
  const [bloodGroup, setBloodGroup] = useState("all");

  return (
    <div className="grid gap-4 rounded-2xl border border-border/70 bg-card p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
      <div className="space-y-2">
        <Label htmlFor="filter-status">Status</Label>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger id="filter-status" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="pending">pending</SelectItem>
            <SelectItem value="inprogress">inprogress</SelectItem>
            <SelectItem value="done">done</SelectItem>
            <SelectItem value="canceled">canceled</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="filter-district">District</Label>
        <Select value={district} onValueChange={setDistrict}>
          <SelectTrigger id="filter-district" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All districts</SelectItem>
            {DISTRICTS.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="filter-blood-group">Blood group</Label>
        <Select value={bloodGroup} onValueChange={setBloodGroup}>
          <SelectTrigger id="filter-blood-group" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All groups</SelectItem>
            {BLOOD_GROUPS.map((group) => (
              <SelectItem key={group} value={group}>
                {group}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button onClick={() => onApply({ status: status === "all" ? undefined : (status as DonationListQuery["status"]), district: district === "all" ? undefined : district, bloodGroup: bloodGroup === "all" ? undefined : (bloodGroup as DonationListQuery["bloodGroup"]), page: 1 })}>
        <Search aria-hidden="true" />
        Apply filters
      </Button>
    </div>
  );
}