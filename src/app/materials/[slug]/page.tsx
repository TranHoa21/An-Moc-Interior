import { use } from "react";
import { notFound } from "next/navigation";
import { materialItems } from "@/lib/content";
import { PageHero } from "@/components/work/page-hero";
export function generateStaticParams() {
  return materialItems.map((x) => ({ slug: x.slug }));
}
export default function Material({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const x = materialItems.find((i) => i.slug === slug);
  if (!x) return notFound();
  return (
    <>
      <PageHero
        eyebrow={x.category}
        title={x.title}
        description={x.excerpt}
        image={x.image}
      />
      <section className="px-7 py-16 md:px-[25%]">
        <p className="text-lg leading-8 text-stone-600">
          Chúng tôi tìm kiếm vật liệu vì vẻ đẹp tự nhiên, khả năng lão hóa duyên
          dáng và cảm giác chân thực mà nó đem lại trong mỗi lần chạm.
        </p>
      </section>
    </>
  );
}
