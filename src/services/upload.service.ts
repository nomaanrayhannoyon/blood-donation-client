import { ApiRequestError } from "@/lib/api";

export const uploadService = {
  async uploadAvatar(file: File): Promise<string> {
    const key = process.env.NEXT_PUBLIC_IMAGEBB_API_KEY;
    if (!key) {
      throw new ApiRequestError(0, "Image upload is not configured");
    }
    if (!file.type.startsWith("image/")) {
      throw new ApiRequestError(0, "Please choose an image file");
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new ApiRequestError(0, "Image must be smaller than 5 MB");
    }

    const body = new FormData();
    body.append("image", file);

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(key)}`,
      { method: "POST", body }
    );
    const payload = (await response.json()) as {
      data?: { url?: string };
      error?: { message?: string };
    };
    if (!response.ok || !payload.data?.url) {
      throw new ApiRequestError(
        response.status,
        payload.error?.message ?? "Image upload failed"
      );
    }
    return payload.data.url;
  },
};
