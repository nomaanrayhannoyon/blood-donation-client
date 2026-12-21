import { apiClient } from "@/lib/api";
import type { ContactInput, ContactResponse } from "@/types/contact";

export const contactService = {
  submit: (input: ContactInput) =>
    apiClient.post<ContactResponse>("/contact", input),
};
