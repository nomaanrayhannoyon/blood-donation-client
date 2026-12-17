"use client";

import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ApiRequestError } from "@/lib/api";
import { adminService } from "@/services/admin.service";
import type { AdminUserQuery } from "@/types/admin";
import type { PublicUser, UserRole, UserStatus } from "@/types/user";

export function AdminUsers() {
  const [query, setQuery] = useState<AdminUserQuery>({ page: 1, limit: 10 });
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<PublicUser[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  function load() {
    adminService
      .users(query)
      .then((data) => {
        setUsers(data.items);
        setTotal(data.total);
        setError(null);
      })
      .catch((cause) =>
        setError(cause instanceof ApiRequestError ? cause.message : "Could not load users")
      );
  }

  useEffect(load, [query]);

  async function change(id: string, kind: "role" | "status", value: string) {
    setActionError(null);
    try {
      if (kind === "role") await adminService.setRole(id, value as UserRole);
      else await adminService.setStatus(id, value as UserStatus);
      load();
    } catch (cause) {
      setActionError(cause instanceof ApiRequestError ? cause.message : "Could not update user");
    }
  }

  const pages = Math.max(1, Math.ceil(total / (query.limit ?? 10)));

  return (
    <Card>
      <CardHeader className="flex flex-wrap items-center justify-between gap-3">
        <CardTitle>User management ({total})</CardTitle>
        <div className="flex flex-wrap gap-2">
          <Input placeholder="Search name/email" value={search} onChange={(e) => setSearch(e.target.value)} className="w-48" />
          <Button variant="outline" onClick={() => setQuery({ ...query, search: search || undefined, page: 1 })}>Search</Button>
          <Select value={query.role ?? "all"} onValueChange={(value) => setQuery({ ...query, role: value === "all" ? undefined : value as UserRole, page: 1 })}>
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">All roles</SelectItem><SelectItem value="donor">donor</SelectItem><SelectItem value="volunteer">volunteer</SelectItem><SelectItem value="admin">admin</SelectItem></SelectContent>
          </Select>
          <Select value={query.status ?? "all"} onValueChange={(value) => setQuery({ ...query, status: value === "all" ? undefined : value as UserStatus, page: 1 })}>
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">All statuses</SelectItem><SelectItem value="active">active</SelectItem><SelectItem value="blocked">blocked</SelectItem></SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {error || actionError ? <p role="alert" className="text-sm text-destructive">{error ?? actionError}</p> : null}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Role</TableHead><TableHead>Status</TableHead><TableHead>District</TableHead></TableRow></TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Select value={user.role} onValueChange={(value) => change(user.id, "role", value)}>
                      <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                      <SelectContent><SelectItem value="donor">donor</SelectItem><SelectItem value="volunteer">volunteer</SelectItem><SelectItem value="admin">admin</SelectItem></SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Badge variant={user.status === "active" ? "secondary" : "destructive"}>{user.status}</Badge>
                      <Button size="sm" variant="outline" onClick={() => change(user.id, "status", user.status === "active" ? "blocked" : "active")}>
                        {user.status === "active" ? "Block" : "Unblock"}
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell>{user.district ?? "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {users.length === 0 ? <p className="py-8 text-center text-sm text-muted-foreground">No users found.</p> : null}
        {pages > 1 ? (
          <div className="flex justify-center gap-3">
            <Button variant="outline" disabled={(query.page ?? 1) <= 1} onClick={() => setQuery({ ...query, page: (query.page ?? 1) - 1 })}>Previous</Button>
            <span className="py-2 text-sm text-muted-foreground">Page {query.page ?? 1} of {pages}</span>
            <Button variant="outline" disabled={(query.page ?? 1) >= pages} onClick={() => setQuery({ ...query, page: (query.page ?? 1) + 1 })}>Next</Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
