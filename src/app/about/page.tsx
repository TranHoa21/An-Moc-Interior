import { PageHero } from "@/components/work/page-hero";
export const metadata = { title: "Về An Mộc" };
export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Thiết kế cho một đời sống sâu sắc."
        description="An Mộc là studio nội thất lấy sự chân thành với vật liệu và con người làm gốc."
        image="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85"
      />
      <section className="grid gap-10 px-7 py-16 md:grid-cols-2 md:px-[16%]">
        <h2 className="serif text-4xl">
          Tạo tác những không gian bền vững cùng thời gian.
        </h2>
        <p className="text-sm leading-7 text-stone-600">
          Chúng tôi tin rằng nội thất không chỉ để ngắm nhìn. Đó là nơi lưu giữ
          nhịp sống, kết nối những người thân và nuôi dưỡng cảm xúc. Mỗi dự án
          là sự hợp tác giữa gia chủ, nhà thiết kế và những người thợ lành nghề.
        </p>
      </section>
    </>
  );
}
