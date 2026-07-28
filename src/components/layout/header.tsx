"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navigation = [
  {
    label: "Work",
    href: "/work",
  },
  {
    label: "Materials",
    href: "/materials",
  },
  {
    label: "Process",
    href: "/process",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Journal",
    href: "/journal",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Header() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-[70] border-b border-white/5 bg-black/20 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 md:px-8 xl:px-12">
          {/* Logo */}

          <Link
            href="/"
            className="group flex items-center gap-3"
          >
            <div className="text-[34px] font-light leading-none text-[#B4966A] transition group-hover:opacity-80">
              Λ
            </div>

            <div className="leading-none">
              <h2 className="text-[18px] font-semibold uppercase tracking-[0.22em] text-[#D6C4A4]">
                AN MỘC
              </h2>

              <p className="mt-1 text-[9px] uppercase tracking-[0.45em] text-[#867761]">
                INTERIOR
              </p>
            </div>
          </Link>

          {/* Desktop */}

          <nav className="hidden items-center gap-8 lg:flex xl:gap-12">
            {navigation.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[11px] uppercase tracking-[0.18em] transition ${
                    active
                      ? "text-[#D8C4A0]"
                      : "text-white/75 hover:text-[#D8C4A0]"
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute -bottom-2 left-0 h-px bg-[#B69469] transition-all duration-300 ${
                      active
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right */}

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden rounded-full border border-[#8E7550] px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-[#DDD0B7] transition hover:bg-[#A88C62] hover:text-black lg:block"
            >
              Let's Connect
            </Link>

            <button
              onClick={() => setOpen((current) => !current)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8E7550] text-[#D8C4A0] transition hover:bg-white/10 lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile */}

      <div
        id="mobile-navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] bg-[#0B0B0B] pt-20 transition-all duration-500 lg:hidden ${
          open
            ? "visible pointer-events-auto opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-center gap-10 px-8">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`text-3xl font-light uppercase tracking-[0.15em] transition ${
                pathname === item.href
                  ? "text-[#B89668]"
                  : "text-white hover:text-[#B89668]"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex w-fit rounded-full border border-[#8E7550] px-8 py-4 text-sm uppercase tracking-[0.18em] text-[#D6C5A9]"
          >
            Let's Connect
          </Link>
        </div>
      </div>
    </>
  );
}
