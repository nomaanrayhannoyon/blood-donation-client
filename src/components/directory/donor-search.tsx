"use client";

import { Droplet, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { DISTRICTS, upazilasFor } from "@/constants/locations";
import { BLOOD_GROUPS } from "@/constants/user";
import { ApiRequestError } from "@/lib/api";
import { directoryService } from "@/services/directory.service";
import type { BloodGroup } from "@/types/user";
import type { DonorSearchQuery, PublicDonor } from "@/types/admin";

export function DonorSearch() {
  const [district, setDistrict] = useState("all");
  const [upazila, setUpazila] = useState("all");
  const [bloodGroup, setBloodGroup] = useState("all");
  const [query, setQuery] = useState<DonorSearchQuery>({ page: 1, limit: 9 });
  const [items, setItems] = useState<PublicDonor[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    directoryService
      .searchDonors(query)
      .then((data) => {
        if (!active) return;
        setItems(data.items);
        setTotal(data.total);
        setError(null);
      })
      .catch((cause) => {
        if (!active) return;
        if (cause instanceof ApiRequestError && cause.status === 404) {
          setError(
            "Donor search endpoint not found. Check NEXT_PUBLIC_API_URL — it must include /api."
          );
        } else {
          setError(
            cause instanceof ApiRequestError ? cause.message : "Could not search donors"
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [query]);

  const pages = Math.max(1, Math.ceil(total / (query.limit ?? 9)));

  return (
    <div className="container-page space-y-10 py-14 lg:py-20">
      <div className="animate-rise">
        <p className="eyebrow">Donor directory</p>
        <h1 className="mt-4 font-heading text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
          Find a <span className="gradient-text">donor</span> near you
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
          Search verified donors by blood group and location, then reach out directly when it matters most.
        </p>
      </div>

      <div className="glass-panel grid gap-4 rounded-3xl p-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
        <div className="space-y-2">
          <Label htmlFor="donor-blood-group">Blood group</Label>
          <Select value={bloodGroup} onValueChange={setBloodGroup}>
            <SelectTrigger id="donor-blood-group" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All groups</SelectItem>
              {BLOOD_GROUPS.map((group) => <SelectItem key={group} value={group}>{group}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="donor-district">District</Label>
          <Select value={district} onValueChange={(value) => { setDistrict(value); setUpazila("all"); }}>
            <SelectTrigger id="donor-district" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All districts</SelectItem>
              {DISTRICTS.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="donor-upazila">Upazila</Label>
          <Select value={upazila} onValueChange={setUpazila} disabled={district === "all"}>
            <SelectTrigger id="donor-upazila" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All upazilas</SelectItem>
              {upazilasFor(district).map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={() => setQuery({ page: 1, limit: 9, bloodGroup: bloodGroup === "all" ? undefined : bloodGroup as BloodGroup, district: district === "all" ? undefined : district, upazila: upazila === "all" ? undefined : upazila })}>
          Search donors
        </Button>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((key) => <Skeleton key={key} className="h-40 rounded-xl" />)}
        </div>
      ) : error ? (
        <p role="alert" className="rounded-md bg-destructive/10 p-4 text-sm text-destructive">{error}</p>
      ) : items.length === 0 ? (
        <EmptyState title="No donors found" description="Try a different blood group or location." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((donor, index) => (
            <Card key={donor.id} className="animate-rise border-border/70 transition-all duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0" style={{ animationDelay: `${index * 70}ms` }}>
              <CardHeader>
                <CardTitle className="text-lg">{donor.name}</CardTitle>
                <div className="flex flex-wrap gap-2">
                  {donor.bloodGroup ? <Badge variant="secondary" className="gap-1"><Droplet className="size-3" />{donor.bloodGroup}</Badge> : null}
                  {donor.district ? <Badge variant="outline">{donor.district}</Badge> : null}
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                {donor.upazila ? <p className="flex items-center gap-2"><MapPin className="size-4 text-brand" />{donor.upazila}</p> : null}
                {donor.phone ? <a href={`tel:${donor.phone}`} className="flex items-center gap-2 hover:text-brand"><Phone className="size-4 text-brand" />{donor.phone}</a> : null}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {pages > 1 ? (
        <div className="flex items-center justify-center gap-3">
          <Button variant="outline" disabled={(query.page ?? 1) <= 1} onClick={() => setQuery({ ...query, page: (query.page ?? 1) - 1 })}>Previous</Button>
          <span className="text-sm text-muted-foreground">Page {query.page ?? 1} of {pages}</span>
          <Button variant="outline" disabled={(query.page ?? 1) >= pages} onClick={() => setQuery({ ...query, page: (query.page ?? 1) + 1 })}>Next</Button>
        </div>
      ) : null}
    </div>
  );
}
