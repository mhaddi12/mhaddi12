"use client";

import { Icon } from "./Artwork";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const links = [
  ["/projects", "Work"],
  ["/employment", "Experience"],
  ["/about", "About"],
  ["/blog", "Writing"],
];

export default function Navigation({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const query = matchMedia("(min-width: 621px)");
    const close = () => setOpen(false);
    query.addEventListener("change", close);
    return () => query.removeEventListener("change", close);
  }, []);
  return (
    <div
      className="navigation-shell"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        Menu <Icon name={open ? "close" : "menu"} />
      </button>
      <nav
        id="navigation"
        className={open ? "is-open" : ""}
        aria-label="Main navigation"
      >
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={current === href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
        <Link
          className="nav-contact"
          href="/#contact"
          onClick={() => setOpen(false)}
        >
          Get in touch <Icon name="external" size={17} />
        </Link>
      </nav>
    </div>
  );
}
