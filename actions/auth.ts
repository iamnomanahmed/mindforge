"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { signupSchema } from "@/lib/validations/auth";

export type SignupResult =
  | { ok: true }
  | { ok: false; error: string };

export async function signup(formData: FormData): Promise<SignupResult> {
  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { ok: false, error: "That email's already registered. Try signing in." };
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: "STUDENT",
      },
    });

    await tx.profile.create({
      data: { userId: user.id, displayName: name },
    });

    await tx.settings.create({
      data: { userId: user.id },
    });

    await tx.subscription.create({
      data: { userId: user.id, plan: "FREE", status: "ACTIVE" },
    });

    await tx.auditLog.create({
      data: {
        actorId: user.id,
        action: "user.signup",
        targetType: "User",
        targetId: user.id,
      },
    });
  });

  return { ok: true };
}
