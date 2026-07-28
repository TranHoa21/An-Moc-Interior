import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "An Mộc Interior | Timeless Spaces",
  description: "Nội thất đương đại được tạo tác với sự tinh tế.",
  openGraph: {
    title: "An Mộc Interior",
    description: "Nội thất đương đại được tạo tác với sự tinh tế.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="bg-[#14110f] text-white antialiased">
        <Header />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}