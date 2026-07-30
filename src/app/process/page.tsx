import { PageHero } from "@/components/work/page-hero";
const steps = [
  "Khám phá",
  "Thiết kế",
  "Phát triển",
  "Sản xuất & thi công",
  "Chăm sóc",
];
export default function Process() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title="Rõ ràng từng bước, an tâm từng giai đoạn."
        description="Quy trình được tổ chức để trải nghiệm của bạn luôn minh bạch và dễ theo dõi."
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=85"
      />
      <section className="px-7 py-16 md:px-[16%]">
        {steps.map((x, i) => (
          <div
            className="grid border-t border-stone-300 py-8 md:grid-cols-[100px_1fr_1fr]"
            key={x}
          >
            <span className="serif text-2xl text-[#a38a62]">0{i + 1}</span>
            <h2 className="serif text-3xl">{x}</h2>
            <p className="mt-3 text-sm leading-6 text-stone-500 md:mt-0">
              Lắng nghe nhu cầu, làm rõ phạm vi và đưa ra những lựa chọn phù hợp
              nhất cho không gian của bạn.
            </p>
          </div>
        ))}
      </section>
    </>
  );
}
