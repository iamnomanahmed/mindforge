"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-parchment-dim transition-colors hover:bg-forge-800 hover:text-parchment"
    >
      <LogOut size={17} strokeWidth={1.75} />
      Sign out
    </button>
  );
}
