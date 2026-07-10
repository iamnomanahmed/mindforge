import Link from "next/link";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="grain flex min-h-screen items-center justify-center bg-forge-900 bg-ember-glow px-6 py-16">
      <div className="w-full max-w-sm">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ember-500 text-sm font-bold text-forge-950">
            M
          </span>
          <span className="font-display text-lg font-semibold text-parchment">
            MindForge
          </span>
        </Link>

        <div className="rounded-panel border border-forge-600 bg-forge-800 p-8 rivet">
          <h1 className="font-display text-xl font-semibold text-parchment">
            {title}
          </h1>
          <p className="mt-1 text-sm text-parchment-dim">{subtitle}</p>

          <div className="mt-6">{children}</div>
        </div>

        <p className="mt-6 text-center text-sm text-parchment-faint">{footer}</p>
      </div>
    </div>
  );
}
