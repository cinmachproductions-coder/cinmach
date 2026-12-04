"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { Icon } from "./Icon";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className="nav" id="nav">
        <div className="wrap">
          <Link className="nav-logo" href="/" aria-label="Cinmach Productions — home">
            <Image src="/img/cinmach-logo-v2.png" alt="Cinmach Productions" width={758} height={178} priority sizes="143px" />
          </Link>
          <ul className="nav-links">
            {pathname !== "/" && (
              <li>
                <Link className="nav-home" href="/" aria-label="Home">
                  <Icon name="home" />
                </Link>
              </li>
            )}
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link className="btn btn-primary btn-sm nav-cta magnetic" href="/contact">
            Start a project <Icon name="arrow" />
          </Link>
          <button
            className="menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobileMenu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
      </header>

      <div className="mobile-menu" id="mobileMenu" aria-hidden={!open} inert={!open}>
        <ul>
          <li>
            <Link className="big" href="/" onClick={() => setOpen(false)} aria-current={pathname === "/" ? "page" : undefined}>
              Home<small>01</small>
            </Link>
          </li>
          {nav.map((n, i) => (
            <li key={n.href}>
              <Link className="big" href={n.href} onClick={() => setOpen(false)} aria-current={isCurrent(n.href) ? "page" : undefined}>
                {n.label}
                <small>0{i + 2}</small>
              </Link>
            </li>
          ))}
        </ul>
        <Link className="btn btn-primary btn-xl" href="/contact" onClick={() => setOpen(false)}>
          Start a project
        </Link>
        <div className="mm-foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span className="tagline" style={{ marginTop: 12, fontSize: 11 }}>
            {site.tagline}
          </span>
        </div>
      </div>
    </>
  );
}
