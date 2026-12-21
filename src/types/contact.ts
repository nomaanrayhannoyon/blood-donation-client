export interface ContactInput {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ContactResponse {
  id: string;
  message: string;
}
