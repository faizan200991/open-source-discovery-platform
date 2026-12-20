import Link from "next/link";
import { Suspense } from "react";
import { NavLinks } from "@/components/NavLinks";
import { navLinks, siteName } from "@/lib/site";

const focusClassName =
  "rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const linkClassName = `${focusClassName} hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:underline-offset-4 aria-[current=true]:font-semibold aria-[current=true]:underline aria-[current=true]:underline-offset-4`;

export function SiteHeader() {
  return (
    <header className="border-b border-black/10 px-6 py-4">
      <a
        href="#main"
        className={`${focusClassName} sr-only rounded bg-black font-medium text-white focus:not-sr-only focus:absolute focus:px-4 focus:py-2 focus:top-2 focus:left-2 focus:z-50`}
      >
        Skip to main content
      </a>
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link className={`${focusClassName} font-bold text-lg`} href="/">
          {siteName}
        </Link>
        <nav aria-label="Main" className="flex gap-6">
          {/* Reading the URL needs Suspense so routes still prerender with
              Cache Components. The fallback shows the same links. */}
          <Suspense
            fallback={navLinks.map(({ href, label }) => (
              <Link key={href} className={linkClassName} href={href}>
                {label}
              </Link>
            ))}
          >
            <NavLinks linkClassName={linkClassName} />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
