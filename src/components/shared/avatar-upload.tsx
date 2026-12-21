"use client";

import { Loader2, Upload } from "lucide-react";
import { useRef, useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ApiRequestError } from "@/lib/api";
import { uploadService } from "@/services/upload.service";

export function AvatarUpload({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upload(file?: File) {
    if (!file) {
      onChange(null);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const result = await uploadService.uploadAvatar(file);
      onChange(result);
    } catch (cause) {
      setError(cause instanceof ApiRequestError ? cause.message : "Upload failed");
      onChange(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Avatar className="size-12">
        <AvatarImage src={value || undefined} alt="Avatar preview" />
        <AvatarFallback className="bg-brand-soft text-brand">You</AvatarFallback>
      </Avatar>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => void upload(event.target.files?.[0])}
      />
      <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()} disabled={busy}>
        {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Upload className="size-4" aria-hidden="true" />}
        Upload photo
      </Button>
      {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
