import { PageHero } from "@/components/work/page-hero";
import { services } from "@/lib/content";
export const metadata = { title: "Dịch vụ | An Mộc Interior" };
export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Từ ý tưởng đến không gian hoàn thiện."
        description="Một đội ngũ thống nhất từ thiết kế, kỹ thuật, sản xuất đến thi công."
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85"
      />
      <section className="px-7 py-16 md:px-[16%]">
        {services.map((x, i) => (
          <article
            className="grid border-t border-stone-300 py-8 md:grid-cols-[100px_1fr_1fr]"
            key={x}
          >
            <span className="text-[#a38a62]">0{i + 1}</span>
            <h2 className="serif text-3xl">{x}</h2>
            <p className="mt-3 text-sm leading-6 text-stone-500 md:mt-0">
              Đồng hành sát sao để ý tưởng được chuyển hóa thành một không gian
              chỉn chu, đúng tiến độ và giàu cảm xúc.
            </p>
          </article>
        ))}
      </section>
    </>
  );
}
