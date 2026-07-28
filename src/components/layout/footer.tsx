import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#8d6a3c]/20 bg-[#11100e] text-[#9a9288]">
      <div className="mx-auto grid max-w-[1700px] gap-12 px-7 py-14 md:grid-cols-[1.8fr_1fr_1fr_1fr_1fr_1.3fr] md:px-[4%]">
        {/* Logo */}
        <div>
          <Link href="/" className="group flex items-center gap-3">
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

          <p className="max-w-[230px] text-[12px] leading-6 pt-5">
            Premium interior design and craftsmanship, brought to life through
            exceptional execution.
          </p>

          <p className="mt-8 text-[11px] text-[#6f665b]">
            © 2026 An Mộc Interior. All rights reserved.
          </p>
        </div>

        {/* WORK */}

        <div>
          <h4 className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[#b69363]">
            Work
          </h4>

          <ul className="space-y-2 text-[13px]">
            <li>
              <Link href="#">All Projects</Link>
            </li>
            <li>
              <Link href="#">Residential</Link>
            </li>
            <li>
              <Link href="#">Hospitality</Link>
            </li>
            <li>
              <Link href="#">Commercial</Link>
            </li>
          </ul>
        </div>

        {/* MATERIALS */}

        <div>
          <h4 className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[#b69363]">
            Materials
          </h4>

          <ul className="space-y-2 text-[13px]">
            <li>
              <Link href="#">Wood</Link>
            </li>
            <li>
              <Link href="#">Stone</Link>
            </li>
            <li>
              <Link href="#">Metal</Link>
            </li>
            <li>
              <Link href="#">Fabric</Link>
            </li>
            <li>
              <Link href="#">Finishes</Link>
            </li>
          </ul>
        </div>

        {/* COMPANY */}

        <div>
          <h4 className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[#b69363]">
            Company
          </h4>

          <ul className="space-y-2 text-[13px]">
            <li>
              <Link href="#">About Us</Link>
            </li>
            <li>
              <Link href="#">Our Process</Link>
            </li>
            <li>
              <Link href="#">Workshop</Link>
            </li>
            <li>
              <Link href="#">Careers</Link>
            </li>
          </ul>
        </div>

        {/* JOURNAL */}

        <div>
          <h4 className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[#b69363]">
            Journal
          </h4>

          <ul className="space-y-2 text-[13px]">
            <li>
              <Link href="#">Articles</Link>
            </li>
            <li>
              <Link href="#">News</Link>
            </li>
            <li>
              <Link href="#">Inspiration</Link>
            </li>
          </ul>
        </div>

        {/* CONTACT */}

        <div>
          <h4 className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[#b69363]">
            Contact
          </h4>

          <p className="text-[13px] leading-6">
            120 Đường số 6, P. Thảo Điền,
            <br />
            TP. Thủ Đức, HCM
          </p>

          <a
            href="mailto:hello@anmocinterior.com"
            className="mt-4 block text-[13px]"
          >
            hello@anmocinterior.com
          </a>

          <a href="tel:+842012345670" className="mt-2 block text-[13px]">
            (+84) 20 1234 5670
          </a>
        </div>
      </div>

      {/* Bottom */}

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-[1700px] items-center justify-between px-7 py-5 md:px-[4%]">
          <div className="flex gap-8 text-[12px]">
            <Link href="#">Privacy Policy</Link>

            <Link href="#">Terms of Use</Link>
          </div>

          <div className="flex gap-4">
            <Link href="#">
              <Instagram size={16} className="text-[#8f857b]" />
            </Link>

            <Link href="#">
              <Facebook size={16} className="text-[#8f857b]" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
