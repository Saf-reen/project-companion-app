import type { ReactNode } from "react";

export function PageHeader({
  title,
  subtitle,
  badge,
}: {
  title: string;
  subtitle?: string;
  badge?: ReactNode;
}) {
  return (
    <div className="mb-8 space-y-2">
      {badge}
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      {subtitle && <p className="max-w-2xl text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export function Container({ children }: { children: ReactNode }) {
  return <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>;
}

export function LegalDraftNotice() {
  return (
    <p className="mb-6 rounded-md border border-pro bg-pro/10 px-3 py-2 text-sm">
      Draft content — must be reviewed by a qualified professional before production publication.
    </p>
  );
}
