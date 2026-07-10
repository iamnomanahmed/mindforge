import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <AuthShell
      title="Start training"
      subtitle="Three free challenges a day. No credit card."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="text-ember-400 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <SignupForm />
    </AuthShell>
  );
}
