import Image from "next/image";
import { ArrowRight } from "lucide-react";

const categories = ["All", "Residential", "Commercial", "Hospitality"];

const projects = [
  {
    title: "Villa Riverside",
    category: "Residential",
    area: "320m²",
    location: "HCMC",
    image: "/images/product1.png",
  },
  {
    title: "The Harmony House",
    category: "Residential",
    area: "180m²",
    location: "Vũng Tàu",
    image: "/images/product2.png",
  },
  {
    title: "The Garden Villa",
    category: "Residential",
    area: "320m²",
    location: "Đồng Nai",
    image: "/images/product3.png",
  },
  {
    title: "Penthouse Lumière",
    category: "Residential",
    area: "280m²",
    location: "HCMC",
    image: "/images/product4.png",
  },
  {
    title: "Sailing Club Lounge",
    category: "Hospitality",
    area: "450m²",
    location: "Phú Quốc",
    image: "/images/product5.png",
  },
  {
    title: "An Mộc Office",
    category: "Commercial",
    area: "600m²",
    location: "HCMC",
    image: "/images/product6.png",
  },
  {
    title: "Lakeside Retreat",
    category: "Hospitality",
    area: "500m²",
    location: "Đà Lạt",
    image: "/images/product7.png",
  },
  {
    title: "Mộc Dining",
    category: "Hospitality",
    area: "350m²",
    location: "HCMC",
    image: "/images/product8.png",
  },
];

export default function PortfolioGrid() {
  return (
    <section className="bg-[#0b0b0b] py-24">
      <div className="mx-auto max-w-[1550px] px-8">
        {/* Top */}

        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-xs uppercase tracking-[0.22em] text-[#bca27d]">
            ALL PROJECTS (18)
          </h2>

          <div className="flex gap-12">
            {categories.map((item, index) => (
              <button
                key={item}
                className={`relative pb-2 text-xs uppercase tracking-[0.18em] transition ${
                  index === 0 ? "text-white" : "text-[#9d8d74] hover:text-white"
                }`}
              >
                {item}

                {index === 0 && (
                  <span className="absolute bottom-0 left-0 h-px w-full bg-[#bca27d]" />
                )}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#bca27d]">
            Filter
            <span>☰</span>
          </button>
        </div>

        {/* Grid */}

        <div className="grid grid-cols-4 gap-5">
          {projects.map((item) => (
            <div
              key={item.title}
              className="group relative h-[540px] overflow-hidden rounded-sm border border-white/10"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />

              {/* overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

              {/* content */}

              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="mb-2 text-[11px] text-white/55">
                  {item.category}
                </p>

                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-serif text-[34px] leading-none text-white">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm text-white/70">
                      {item.area}
                      <span className="mx-3">•</span>
                      {item.location}
                    </p>
                  </div>

                  <button className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-black">
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
