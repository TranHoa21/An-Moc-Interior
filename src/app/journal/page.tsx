import { PageHero } from "@/components/work/page-hero";
import { ContentCard } from "@/components/content-card";
import { postItems } from "@/lib/content";
export const metadata = { title: "Journal | An Mộc Interior" };
export default function Journal() {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Cảm hứng cho không gian sống đẹp."
        description="Góc nhìn của An Mộc về thiết kế, vật liệu và một đời sống được chăm chút."
        image={postItems[0].image}
      />
      <section className="px-7 py-16 md:px-[9%]">
        <div className="mb-10 flex gap-5 text-[10px] uppercase tracking-wider">
          <button>All</button>
          <button>Inspiration</button>
          <button>Materials</button>
          <button>Guide</button>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {postItems.map((i) => (
            <ContentCard key={i.slug} item={i} base="/journal" />
          ))}
        </div>
      </section>
    </>
  );
}
