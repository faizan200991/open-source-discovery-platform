"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/site";

interface NavLinksProps {
  linkClassName: string;
}

export function NavLinks({ linkClassName }: NavLinksProps) {
  const pathname = usePathname();

  return navLinks.map(({ href, label }) => (
    <Link
      key={href}
      className={linkClassName}
      href={href}
      aria-current={pathname === href ? "page" : href !== "/" && pathname.startsWith(href + "/") ? "true" : undefined}
    >
      {label}
    </Link>
  ));
}
