import { ApiRequestError } from "@/lib/api";
import { apiClient } from "@/lib/api";

const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

function toDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new ApiRequestError(0, "Could not read the selected image"));
    reader.readAsDataURL(file);
  });
}

export const uploadService = {
  async uploadAvatar(file: File): Promise<string | null> {
    if (!file.type.startsWith("image/")) {
      throw new ApiRequestError(0, "Please choose an image file");
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      throw new ApiRequestError(0, "Use a PNG, JPEG, WebP or GIF image");
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new ApiRequestError(0, "Image must be smaller than 5 MB");
    }

    const image = await toDataUrl(file);
    const result = await apiClient.post<{ url: string }>("/upload/avatar", { image });
    return result.url;
  },
};
