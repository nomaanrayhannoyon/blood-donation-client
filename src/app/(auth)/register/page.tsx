import type { Metadata } from "next";

import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create account",
  description: "Register as a blood donor with VitalDrop.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
