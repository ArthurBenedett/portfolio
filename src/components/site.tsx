import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function Nav({ links }: { links: [string, string][] }) {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-5">
        <a href="/" className="font-semibold">Arthur Benedetti</a>
        <nav aria-label="Principal" className="order-last flex w-full justify-center gap-1 text-sm sm:order-none sm:w-auto">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="rounded-full px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">{label}</a>
          ))}
        </nav>
        <Pill href="https://linkedin.com/in/arthurbenedetti" solid>LinkedIn</Pill>
      </div>
    </header>
  );
}

/** Botão em pílula: preto (principal) ou branco. */
export function Pill({ href, solid, children }: { href: string; solid?: boolean; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-transform duration-150 ease-out-strong active:scale-[0.97] ${
        solid ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-foreground"
      }`}
    >
      {children}
      {external && <ArrowUpRight aria-hidden="true" className="size-4" />}
    </a>
  );
}

export function Views<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <ToggleGroup type="single" value={value} onValueChange={(v) => v && onChange(v as T)} aria-label={label} className="rounded-full bg-secondary p-1">
      {options.map(([v, text]) => (
        <ToggleGroupItem key={v} value={v} className="h-9 !rounded-full px-4 data-[state=on]:bg-card data-[state=on]:shadow-sm">{text}</ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
