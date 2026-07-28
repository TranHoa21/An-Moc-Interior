import Image from "next/image";
import { Arrow, Play } from "@/components/icons";
import { projects } from "@/lib/site-data";

const hero = "/images/villa-riverside.png";
const differences = [
  {
    no: "01",
    title: "In-house\nManufacturing",
    desc: "Our own workshop ensures complete control over quality, craftsmanship, and delivery timelines.",
  },
  {
    no: "02",
    title: "Crafted\nfor Detail",
    desc: "Every piece is meticulously crafted with precision and exceptional attention to detail.",
  },
  {
    no: "03",
    title: "Timeless\nAesthetics",
    desc: "Designs that seamlessly balance functionality with enduring elegance.",
  },
  {
    no: "04",
    title: "End-to-End\nService",
    desc: "From concept and design to installation and after-sales support, we're with you every step of the way.",
  },
  {
    no: "05",
    title: "Sustainable\n& Responsible",
    desc: "Thoughtfully sourced materials and environmentally responsible manufacturing practices.",
  },
];
const stats = [
  {
    value: "8+",
    title: "YEARS",
    subtitle: "OF EXPERIENCE",
  },
  {
    value: "1200+",
    title: "PROJECTS",
    subtitle: "COMPLETED",
  },
  {
    value: "12,000 m²",
    title: "MANUFACTURING",
    subtitle: "FACILITY",
  },
  {
    value: "50+",
    title: "SKILLED",
    subtitle: "CRAFTSMEN",
  },
  {
    value: "100%",
    title: "QUALITY",
    subtitle: "COMMITMENT",
  },
];
const process = [
  {
    no: "01",
    title: "DISCOVER",
    desc: "Understanding your vision, needs, and the character of your space.",
  },
  {
    no: "02",
    title: "DESIGN",
    desc: "Transforming ideas into detailed concepts and realistic 3D visualizations.",
  },
  {
    no: "03",
    title: "DEVELOP",
    desc: "Preparing technical drawings, selecting materials, and planning execution.",
  },
  {
    no: "04",
    title: "BUILD",
    desc: "Crafting and installing with precision through our in-house workshop.",
  },
  {
    no: "05",
    title: "CARE",
    desc: "Providing long-term warranty, maintenance, and dedicated aftercare.",
  },
];

const journals = [
  {
    date: "10.06.2024",
    title: "Top 10 Interior Design Trends for 2024",
    image: "/images/blog-1.png",
  },
  {
    date: "20.04.2024",
    title: "Walnut Wood: A Timeless Expression of Elegance",
    image: "/images/blog-2.png",
  },
  {
    date: "15.05.2024",
    title: "Japandi: Where Minimalism Meets Warmth",
    image: "/images/blog-3.png",
  },
  {
    date: "02.04.2024",
    title: "Understanding the Cost of Luxury Villa Interiors",
    image: "/images/blog-4.png",
  },
];

export default function Home() {
  return (
    <main id="top">
      <section className="relative h-[780px] overflow-hidden bg-[#0B0B0B] text-[#F5F0E8] pt-20">
        {/* Background */}
        <Image
          src={hero}
          alt="Luxury Interior"
          fill
          priority
          className="object-cover object-[70%_center]"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Left Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/85 via-[42%] to-transparent" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] ">
          {/* Left */}
          <div className="flex w-full max-w-[560px] flex-col justify-center px-8 pt-20 md:px-14 xl:px-0">
            <p className="mb-5 text-[11px] uppercase tracking-[0.32em] text-[#A88E65]">
              AN MỘC INTERIOR
            </p>

            <h1 className="font-serif text-[58px] leading-[0.92] tracking-[-0.03em] lg:text-[82px]">
              We craft
              <br />
              timeless interiors
              <br />
              <span className="italic text-[#B89969]">
                from the inside out.
              </span>
            </h1>

            <p className="mt-8 max-w-[430px] text-[14px] leading-8 text-[#B8B0A5]">
              We design and craft premium interiors through our in-house
              workshop, creating timeless spaces defined by elegance,
              exceptional craftsmanship, and enduring quality.
            </p>

            <a
              href="#work"
              className="group mt-12 inline-flex items-center gap-5 uppercase tracking-[0.2em]"
            >
              <span className="text-[11px]">Explore our work</span>

              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#907654] transition-all duration-300 group-hover:bg-[#A98D63] group-hover:text-black">
                <Arrow />
              </span>
            </a>

            {/* Scroll */}
            <div className="mt-20 flex items-center gap-4">
              <span className="h-[5px] w-[5px] rounded-full bg-[#B89969]" />

              <span className="text-[10px] uppercase tracking-[0.28em] text-[#8E867B]">
                Scroll
              </span>

              <span className="h-px w-24 bg-white/10" />
            </div>
          </div>

          {/* Right */}
          <div className="flex-1" />
        </div>

        {/* Current Project */}
        <div className="absolute bottom-14 right-16 z-10 hidden text-right lg:block">
          <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-[#8D857A]">
            Current Project
          </p>

          <h3 className="font-serif text-[42px] leading-none">
            Villa Riverside
          </h3>

          <p className="mt-2 text-[12px] text-[#A99F92]">250m² · HCMC</p>
        </div>
      </section>
      <section className="border-y border-white/5 bg-[#0D0D0D]">
        <div className="mx-auto max-w-[1600px] px-6 py-14 lg:px-12">
          <p className="mb-12 text-center text-[10px] uppercase tracking-[0.35em] text-[#9D8A6A]">
            The An Mộc Difference
          </p>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {differences.map((item) => (
              <div key={item.no}>
                <p className="text-[10px] tracking-[0.18em] text-[#8C806F]">
                  {item.no}
                </p>

                <h3 className="mt-4 whitespace-pre-line font-serif text-[28px] leading-[1.05] text-[#F2EEE7]">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-[180px] text-[13px] leading-6 text-[#8F8A82]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="grid bg-[#14110e] text-white md:grid-cols-[34%_66%]">
        {/* LEFT */}
        <div className="relative flex min-h-[420px] flex-col justify-center overflow-hidden border-r border-white/5 px-10 md:px-14">
          {/* texture */}
          <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.08]" />

          <div className="relative z-10">
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#b69363]">
              Featured Project
            </p>

            <h2 className="font-serif text-[58px] leading-[0.88] tracking-[-0.03em]">
              Villa
              <br />
              Riverside
            </h2>

            <p className="mt-6 max-w-[250px] text-[13px] leading-6 text-stone-400">
              A contemporary riverside villa that harmonizes breathtaking views
              with the warmth of natural materials.
            </p>

            <a
              href="#work"
              className="group mt-8 inline-flex items-center gap-4 uppercase tracking-[0.18em] text-[11px] text-[#b69363]"
            >
              View Project
              <span className="grid h-9 w-9 place-items-center rounded-full border border-[#6e5736] transition group-hover:border-[#b69363]">
                <Arrow />
              </span>
            </a>

            <div className="mt-14 flex items-center gap-4">
              <span className="text-xs text-[#b69363]">01</span>

              <span className="h-px w-14 bg-[#6e5736]" />

              <span className="text-xs text-stone-500">04</span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative min-h-[420px] overflow-hidden">
          <Image
            src={hero}
            alt="Villa"
            fill
            priority
            className="object-cover"
          />

          {/* dark overlay */}
          <div className="absolute inset-0 bg-black/30" />

          {/* play */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="grid h-20 w-20 place-items-center rounded-full border border-white/40 bg-black/20 backdrop-blur-sm transition hover:scale-105">
              <Play />
            </button>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden border-y border-[#2b241d] bg-[#14110f]">
        {/* Noise */}
        <div className="absolute inset-0 opacity-[0.04] bg-[url('/images/noise.png')]" />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-5">
          {stats.map((item) => (
            <div
              key={item.value}
              className="flex flex-col items-center justify-center py-8 transition duration-300 hover:bg-white/[0.02]"
            >
              <h3 className="font-serif text-[42px] leading-none font-light text-[#d6c3a5]">
                {item.value}
              </h3>

              <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-[#9d8d77]">
                {item.title}
              </p>

              <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-[#9d8d77]">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section
        id="work"
        className="bg-[#14110f] px-7 py-20 text-white md:px-[6%]"
      >
        <div className="grid gap-8 md:grid-cols-[300px_1fr]">
          {/* LEFT */}
          <div className="flex flex-col">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#b69363]">
              Our Work
            </p>

            <h2 className="serif mt-3 text-[44px] leading-[1.02]">
              Every space,
              <br />a story of its own.
            </h2>

            <a
              href="/work"
              className="group mt-8 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#b69363]"
            >
              View all projects
              <span className="grid h-9 w-9 place-items-center rounded-full border border-[#6f593a]">
                <Arrow />
              </span>
            </a>

            <div className="mt-auto flex gap-3 pt-12">
              <button className="grid h-10 w-10 place-items-center rounded-full border border-[#3d3226] hover:border-[#b69363]">
                ←
              </button>

              <button className="grid h-10 w-10 place-items-center rounded-full border border-[#3d3226] hover:border-[#b69363]">
                →
              </button>
            </div>
          </div>

          {/* PROJECTS */}

          <div className="grid gap-5 md:grid-cols-4">
            {projects.map(([title, meta, image]) => (
              <article key={title} className="group">
                <div className="relative aspect-[1.28] overflow-hidden">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition" />
                </div>

                <h3 className="serif mt-4 text-[22px] leading-tight">
                  {title}
                </h3>

                <p className="mt-1 text-[12px] tracking-wide text-stone-400">
                  {meta}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        id="materials"
        className="relative isolate min-h-[430px] overflow-hidden bg-[#0e0d0c] py-8 text-[#d8d0c5]"
      >
        {/* Background */}
        <Image
          src="/images/Go.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0c0b] via-[#0d0c0b]/90 to-[#0d0c0b]/30" />

        <div className="relative z-10 mx-auto max-w-[1700px] px-7 md:px-[4%]">
          {/* Tabs */}
          <div className="mb-8 ml-auto flex max-w-[700px] justify-between">
            {["WOOD", "STONE", "METAL", "FABRIC", "GLASS", "CRAFT"].map(
              (item, index) => (
                <button
                  key={item}
                  className={`relative pb-2 text-[10px] uppercase tracking-[0.22em]
            ${
              index === 0
                ? "text-[#d6c3a5]"
                : "text-stone-500 hover:text-stone-300"
            }`}
                >
                  {item}

                  {index === 0 && (
                    <span className="absolute bottom-0 left-0 h-px w-full bg-[#b69363]" />
                  )}
                </button>
              ),
            )}
          </div>

          <div className="grid items-center md:grid-cols-[28%_72%]">
            {/* LEFT */}
            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[0.28em] text-[#a48862]">
                Material Story
              </p>

              <h2 className="serif text-[42px] leading-[0.92] text-[#d9d1c7]">
                Materials
                <br />
                shape the soul
                <br />
                of every space.
              </h2>

              <p className="mt-5 max-w-[250px] text-[12px] leading-6 text-[#8d857b]">
                Thoughtfully selected natural materials define the character of
                each interior, combining timeless aesthetics with enduring
                performance.
              </p>

              <a href="#contact" className="line-button mt-7">
                Discover Materials <Arrow />
              </a>
            </div>

            {/* RIGHT */}
            <div className="relative h-[300px] w-full">
              {/* Product Card */}
              <div className="absolute left-[6%] top-1/2 z-20 w-[250px] -translate-y-1/2">
                <div className="overflow-hidden border border-white/5 bg-[#171310]/80 backdrop-blur-sm">
                  {/* Preview Image */}
                  <div className="relative h-[88px] w-full">
                    <Image
                      src="/images/1.png"
                      alt="Walnut"
                      fill
                      className="object-cover"
                    />

                    <div className="absolute inset-0 bg-black/30" />
                  </div>

                  <div className="p-5">
                    <p className="mb-3 text-[9px] uppercase tracking-[0.22em] text-[#b89666]">
                      Walnut
                    </p>

                    <p className="text-[10px] leading-5 text-[#9d9388]">
                      Rich walnut grain with deep, elegant tones, offering
                      timeless beauty and exceptional durability.
                    </p>

                    <a
                      href="#"
                      className="mt-5 inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-[#b89666]"
                    >
                      Explore
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#765c3e]">
                        <Arrow />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="process"
        className="relative isolate overflow-hidden bg-[#14110f] py-10 text-white"
      >
        {/* Background */}
        <Image
          src="/images/book.png"
          alt=""
          fill
          className="object-cover object-right opacity-40"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#14110f] via-[#14110f]/92 to-[#14110f]/40" />

        <div className="relative z-10 mx-auto grid max-w-[1700px] items-start gap-12 px-7 md:grid-cols-[24%_76%] md:px-[4%]">
          {/* LEFT */}
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.28em] text-[#b69363]">
              Our Process
            </p>

            <h2 className="serif text-[42px] leading-[0.92] text-[#e5ddd2]">
              A clear process,
              <br />
              exceptional results.
            </h2>
          </div>

          {/* RIGHT */}
          <div className="relative pt-4">
            {/* Line */}
            <div className="absolute left-0 right-0 top-[18px] h-px bg-[#5b4730]" />

            <div className="grid grid-cols-5 gap-6">
              {process.map((item) => (
                <div key={item.no} className="relative">
                  {/* Circle */}
                  <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#8c6a40] bg-[#14110f]">
                    <span className="text-[11px] text-[#b69363]">⌂</span>
                  </div>

                  <p className="mt-5 text-[11px] text-[#b69363]">{item.no}</p>

                  <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#d7c6aa]">
                    {item.title}
                  </p>

                  <p className="mt-3 max-w-[130px] text-[10px] leading-5 text-[#8f857b]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section
        id="workshop"
        className="relative isolate overflow-hidden bg-[#14110f] text-white p-10"
      >
        {/* Background */}
        <Image
          src="/images/workshop.png"
          alt="Workshop"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Left gradient */}
        <div className="absolute inset-y-0 left-0 w-[38%] bg-gradient-to-r from-[#0d0c0b] via-[#0d0c0bf2] to-transparent" />

        <div className="relative z-10 mx-auto grid min-h-[270px] max-w-[1700px] md:grid-cols-[30%_70%]">
          {/* LEFT */}
          <div className="flex flex-col justify-center border-r border-white/5 px-8 md:px-10">
            <p className="mb-3 text-[10px] uppercase tracking-[0.28em] text-[#b69363]">
              From Our Workshop
            </p>

            <h2 className="serif text-[42px] leading-[0.92] text-[#e6ddd2]">
              From our workshop
              <br />
              to your living space.
            </h2>

            <p className="mt-5 max-w-[270px] text-[12px] leading-6 text-[#8d857b]">
              We oversee every stage of manufacturing and installation, ensuring
              exceptional quality through skilled craftsmanship and an
              unwavering commitment to excellence.
            </p>

            {/* Button */}
            <a
              href="#"
              className="mt-7 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#b69363]"
            >
              TAKE A TOUR
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#7a613f] transition hover:border-[#b69363]">
                <Arrow />
              </span>
            </a>
          </div>

          {/* RIGHT */}
          <div className="relative">
            {/* Play button */}
            <button
              className="
          absolute
          left-1/2
          top-1/2
          z-20
          flex
          h-20
          w-20
          -translate-x-1/2
          -translate-y-1/2
          items-center
          justify-center
          rounded-full
          border
          border-[#9a784d]
          bg-black/25
          backdrop-blur-sm
          transition
          hover:scale-105
        "
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="ml-1 h-6 w-6 text-white"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
        </div>
      </section>
      <section
        id="testimonial"
        className="relative isolate min-h-[230px] overflow-hidden bg-[#14110f] text-white md:min-h-[250px] border-y  border-[#8d6a3c]/20"
      >
        {/* Background */}
        <Image
          src="/images/interior-banner.png"
          alt="Interior"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Left gradient */}
        <div className="absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-[#0d0c0b] via-[#0d0c0bf0] to-transparent" />

        <div className="relative z-10 mx-auto flex h-full min-h-[230px] max-w-[1700px] items-center px-7 md:min-h-[250px] md:px-[4%]">
          <div className="flex max-w-[640px] gap-8">
            {/* Quote */}
            <div className="pt-1">
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                className="text-[#b69363]"
              >
                <path
                  d="M8.5 5C5.5 7 4 9.5 4 13h5c0 3-2 5-5 6v1c5-1 8-5 8-10V5H8.5zm11 0c-3 2-4.5 4.5-4.5 8h5c0 3-2 5-5 6v1c5-1 8-5 8-10V5h-3.5z"
                  fill="currentColor"
                />
              </svg>
            </div>

            {/* Content */}
            <div>
              <p className="max-w-[520px] text-[15px] leading-7 text-[#d8d0c5]">
                At An Mộc, we create more than beautiful interiors—we deliver a
                seamless experience and complete peace of mind throughout every
                stage of the journey.
              </p>
              <div className="mt-7">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#b69363]">
                  MR. MINH TUẤN
                </p>

                <p className="mt-1 text-[12px] italic text-[#8f857b]">
                  Villa Riverside
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="journal"
        className="border-t border-[#8d6a3c]/20 bg-[#14110f] py-16 text-white"
      >
        <div className="mx-auto grid max-w-[1700px] gap-10 px-7 md:grid-cols-[24%_76%] md:px-[4%]">
          {/* LEFT */}
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.28em] text-[#b69363]">
              Journal
            </p>

            <h2 className="serif text-[42px] leading-[0.92] text-[#e6ddd2]">
              Inspiration for
              <br />
              beautiful living.
            </h2>
          </div>

          {/* RIGHT */}
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {journals.map((item) => (
              <article key={item.title} className="group cursor-pointer">
                <div className="relative aspect-[1.65] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                </div>

                <p className="mt-3 text-[9px] uppercase tracking-[0.2em] text-[#8e867d]">
                  {item.date}
                </p>

                <h3 className="mt-2 serif text-[17px] leading-6 text-[#d8d0c5] transition group-hover:text-[#b69363]">
                  {item.title}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
