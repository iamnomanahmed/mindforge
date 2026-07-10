"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginInput) => {
    setServerError(null);
    setSubmitting(true);
    const result = await signIn("credentials", {
      ...data,
      redirect: false,
    });
    setSubmitting(false);

    if (result?.error) {
      setServerError("That email or password didn't match. Try again.");
      return;
    }

    router.push(searchParams.get("callbackUrl") ?? "/dashboard");
  };

  return (
    <div className="space-y-5">
      <Button
        type="button"
        variant="secondary"
        className="w-full"
        onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
      >
        Continue with Google
      </Button>

      <div className="flex items-center gap-3 text-xs text-parchment-faint">
        <span className="h-px flex-1 bg-forge-600" />
        or
        <span className="h-px flex-1 bg-forge-600" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="name@example.com" {...register("email")} />
          {errors.email ? (
            <p className="mt-1 text-xs text-ember-400">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="••••••••" {...register("password")} />
          {errors.password ? (
            <p className="mt-1 text-xs text-ember-400">{errors.password.message}</p>
          ) : null}
        </div>

        {serverError ? <p className="text-xs text-ember-400">{serverError}</p> : null}

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </div>
  );
}
