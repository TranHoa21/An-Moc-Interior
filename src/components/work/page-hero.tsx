import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PageHero() {
  return (
    <section className="relative h-[760px] overflow-hidden bg-black">
      {/* Background */}
      <Image
        src="/images/hero.png"
        alt="Luxury Interior"
        fill
        priority
        className="object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/90 via-30% to-transparent" />

      {/* Extra dark overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="ml-10 max-w-[520px] md:ml-20">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#b79a73]">
            Our Work
          </p>

          <h1 className="font-serif text-[74px] font-light leading-[0.92] text-[#f5f1eb]">
            Spaces
            <br />
            crafted with
            <br />
            <span className="italic text-[#c7a781]">purpose.</span>
          </h1>

          <p className="mt-10 max-w-[430px] text-[17px] leading-8 text-white/70">
            Mỗi công trình là sự kết hợp giữa thẩm mỹ, công năng và giá trị bền
            vững. Chúng tôi kiến tạo nên những không gian sống vượt thời gian.
          </p>

          <Link
            href="/about"
            className="group mt-14 inline-flex items-center gap-5"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-[#b79a73]">
              About Our Approach
            </span>

            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b79a73]/40 transition-all duration-300 group-hover:bg-[#b79a73] group-hover:text-black">
              <ArrowRight size={16} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
