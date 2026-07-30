import { PageHero } from "@/components/work/page-hero";
import { ContentCard } from "@/components/content-card";
import { materialItems } from "@/lib/content";
export default function Materials() {
  return (
    <>
      <PageHero
        eyebrow="Material library"
        title="Những vật liệu có câu chuyện."
        description="Một thư viện được tuyển chọn cẩn trọng cho những không gian có chiều sâu."
        image={materialItems[0].image}
      />
      <section className="px-7 py-16 md:px-[9%]">
        <div className="grid gap-8 md:grid-cols-3">
          {materialItems.map((i) => (
            <ContentCard key={i.slug} item={i} base="/materials" />
          ))}
        </div>
      </section>
    </>
  );
}
