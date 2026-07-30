import Image from "next/image";
import { PageHero } from "@/components/work/page-hero";
export const metadata = { title: "Xưởng sản xuất | An Mộc Interior" };
export default function Workshop() {
  return (
    <>
      <PageHero
        eyebrow="Our workshop"
        title="Nơi ý tưởng được tạo tác."
        description="Xưởng sản xuất là trái tim của An Mộc: nơi vật liệu, công nghệ và bàn tay người thợ gặp nhau."
        image="https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1800&q=85"
      />
      <section className="grid gap-8 px-7 py-16 md:grid-cols-2 md:px-[12%]">
        <div>
          <p className="eyebrow">12000m²</p>
          <h2 className="serif mt-3 text-4xl">Chủ động từng chi tiết.</h2>
        </div>
        <p className="text-sm leading-7 text-stone-600">
          Từ chọn phôi gỗ, gia công, sơn hoàn thiện đến kiểm định trước bàn
          giao, đội ngũ sản xuất làm việc theo quy trình nghiêm ngặt để đảm bảo
          chất lượng đồng nhất.
        </p>
      </section>
      <div className="relative mx-7 min-h-[380px] md:mx-[9%]">
        <Image
          src="https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1800&q=85"
          alt="Xưởng An Mộc"
          fill
          className="object-cover"
        />
      </div>
    </>
  );
}
