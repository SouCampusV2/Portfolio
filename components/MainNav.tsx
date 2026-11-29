"use client";

import Link from "next/link";
import { useHome } from "@/components/HomeLink";

type NavLink = { label: string; href: string };

/** Header links of the home page this visitor uses (see HomeLink). */
export function MainNav({ navs }: { navs: Record<string, NavLink[]> }) {
  const home = useHome();
  const links = navs[home] ?? navs["/"];
  return (
    <ul className="nav-scroll flex items-center gap-1 overflow-x-auto whitespace-nowrap text-sm text-muted">
      {links.map((item) => (
        <li key={item.href}>
          <Link className="block rounded-full px-3 py-1.5 transition-colors hover:bg-ink/10 hover:text-ink" href={item.href}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
