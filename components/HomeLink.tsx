"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * The site has three home pages (/, /product, /engineering). A visitor who
 * came in through one of them should get back to the same one from a case
 * study, so the home page they last opened is remembered for the tab.
 */
const KEY = "portfolio-home";
const HOMES = ["/", "/product", "/engineering"];

function readHome(): string {
  try {
    const stored = sessionStorage.getItem(KEY);
    return stored && HOMES.includes(stored) ? stored : "/";
  } catch {
    return "/";
  }
}

/** Placed on a home page: remembers it for this tab. */
export function HomeMarker({ path }: { path: string }) {
  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, path);
    } catch {
      // Storage blocked: links fall back to the main page.
    }
  }, [path]);
  return null;
}

/** The home page this visitor uses: the current one, or the last one opened. */
export function useHome(): string {
  const pathname = usePathname();
  const onHome = HOMES.includes(pathname) ? pathname : null;
  const [stored, setStored] = useState("/");
  useEffect(() => {
    if (!onHome) setStored(readHome());
  }, [onHome]);
  return onHome ?? stored;
}

/** `hash` like "#projects"; without it, the home page itself. */
export function homeHref(home: string, hash = "") {
  return home === "/" ? `/${hash}` : `${home}${hash}`;
}

/** A link to the visitor's home page, e.g. "Back to all projects". */
export function HomeLink({ hash, ...props }: Omit<React.ComponentProps<typeof Link>, "href"> & { hash?: string }) {
  const home = useHome();
  return <Link href={homeHref(home, hash)} {...props} />;
}
