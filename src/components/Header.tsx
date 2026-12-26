"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { Icon } from "./Icon";

const pages = [{ href: "/", label: "Home" }, ...nav];

export function Header() {
  const pathname = usePathname();
  // Only warm a navigation route after the visitor indicates intent.
  const [intent, setIntent] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const background = document.querySelectorAll<HTMLElement>(
      "body > :is(main, footer, .skip-link, .to-top, .cookie-banner):not([inert])"
    );
    background.forEach(el => { el.inert = true; });
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => {
      background.forEach(el => { el.inert = false; });
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  useEffect(() => { close(); }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 960px)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  function links(mobile: boolean) {
    return pages.map(({ href, label }, i) => (
      <Link key={href} href={href} prefetch={intent === href ? null : false}
        onMouseEnter={() => setIntent(href)} onFocus={() => setIntent(href)} onClick={mobile ? close : undefined}
        aria-current={pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined}>
        {mobile && <small aria-hidden="true">{String(i + 1).padStart(2, "0")}</small>}
        {mobile ? label : <span className="roll"><span>{label}</span><span aria-hidden="true">{label}</span></span>}
        {mobile && <Icon name="ne" />}
      </Link>
    ));
  }

  const logo = (
    <Link prefetch={false} className="nav-logo" href="/" aria-label="Cinmach Productions — home" onClick={close}>
      <Image src="/img/cinmach-logo-v2.png" alt="Cinmach Productions" width={758} height={178} loading="eager" sizes="(min-width: 960px) 172px, 137px" />
    </Link>
  );

  return (
    <header className="nav" id="nav" data-menu-open={open}>
      <div className="wrap">
        {logo}
        <nav className="nav-links" aria-label="Main">{links(false)}</nav>
        <Link prefetch={false} className="nav-cta" href="/contact#brief">
          Start a project <span><Icon name="ne" /></span>
        </Link>
        <button ref={toggle} type="button" className="menu-btn" aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"} aria-controls="mobileMenu"
          onClick={() => setOpen(value => !value)}>
          <span aria-hidden="true" />
        </button>
      </div>
      <div className="menu-panel" id="mobileMenu" inert={!open}>
        <nav aria-label="Main">{links(true)}</nav>
        <Link prefetch={false} className="btn btn-primary btn-xl" href="/contact#brief" onClick={close}>
          Start a project <Icon name="ne" />
        </Link>
        <a className="menu-email" href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </header>
  );
}
