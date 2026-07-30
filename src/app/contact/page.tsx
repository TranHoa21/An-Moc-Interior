import { PageHero } from "@/components/work/page-hero";
import { ContactForm } from "@/components/contact-form";
export const metadata = { title: "Liên hệ | An Mộc Interior" };
export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Bắt đầu câu chuyện của bạn."
        description="Hãy cho An Mộc biết về không gian bạn đang hình dung."
        image="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=85"
      />
      <section className="grid gap-16 px-7 py-16 md:grid-cols-2 md:px-[16%]">
        <div>
          <p className="eyebrow">Studio</p>
          <h2 className="serif mt-3 text-3xl">Ghé thăm chúng tôi.</h2>
          <p className="mt-6 text-sm leading-7 text-stone-600">
            120 Đỗ Đức Dục, Mễ Trì, Nam Từ Liêm, Hà Nội
            <br />
            +84 909 000 000
            <br />
            hello@anmocinterior.com
          </p>
          <div className="mt-8 aspect-video bg-stone-300 p-6 text-xs text-stone-500">
            Google Map — thêm Google Maps embed URL vào cấu hình CMS.
          </div>
        </div>
        <div>
          <p className="eyebrow">Send us a message</p>
          <h2 className="serif mt-3 text-3xl">Chúng tôi lắng nghe.</h2>
          <div className="mt-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
