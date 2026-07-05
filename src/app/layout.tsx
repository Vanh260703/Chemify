import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { Toaster } from "sonner";
import QueryProvider from "@/components/QueryProvider";
import StoreHydrator from "@/components/StoreHydrator";
import LoginRequiredModal from "@/components/ui/LoginRequiredModal";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bvp",
});

export const metadata: Metadata = {
  title: "Hoá Học Online — Học Hoá theo chuyên đề",
  description:
    "Khoá học Hoá học online theo chuyên đề: bài giảng video, học thử miễn phí, theo dõi tiến độ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} h-full antialiased`}>
      <body className="min-h-full">
        <StoreHydrator />
        <QueryProvider>{children}</QueryProvider>
        <LoginRequiredModal />
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
