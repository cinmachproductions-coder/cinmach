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
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => dialog.current?.close();

  useEffect(() => { close(); }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 960px)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  function links(mobile: boolean) {
    return pages.map(({ href, label }, i) => (
      <Link key={href} href={href} onClick={mobile ? close : undefined}
        aria-current={pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined}>
        {mobile && <small aria-hidden="true">{String(i + 1).padStart(2, "0")}</small>}
        {mobile ? label : <span className="roll"><span>{label}</span><span aria-hidden="true">{label}</span></span>}
        {mobile && <Icon name="ne" />}
      </Link>
    ));
  }

  const logo = (
    <Link className="nav-logo" href="/" aria-label="Cinmach Productions — home" onClick={close}>
      <Image src="/img/cinmach-logo-v2.png" alt="Cinmach Productions" width={758} height={178} priority sizes="172px" />
    </Link>
  );

  return (
    <>
      <header className="nav" id="nav">
        <div className="wrap">
          {logo}
          <nav className="nav-links" aria-label="Main">{links(false)}</nav>
          <Link className="nav-cta" href="/contact#brief">
            Start a project <span><Icon name="ne" /></span>
          </Link>
          <button className="menu-btn" aria-expanded={open} aria-haspopup="dialog" aria-controls="mobileMenu"
            onClick={() => { dialog.current?.showModal(); setOpen(true); }}>
            Menu <span />
          </button>
        </div>
      </header>
      <dialog ref={dialog} id="mobileMenu" aria-label="Site menu" onClose={() => setOpen(false)}>
        <div className="menu-head">
          {logo}
          <button className="menu-btn" autoFocus onClick={close}>Close <span /></button>
        </div>
        <div className="menu-panel">
          <nav aria-label="Main">{links(true)}</nav>
          <Link className="btn btn-primary btn-xl" href="/contact#brief" onClick={close}>
            Start a project <Icon name="ne" />
          </Link>
          <a className="menu-email" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </dialog>
    </>
  );
}
