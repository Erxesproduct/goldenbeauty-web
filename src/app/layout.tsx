import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastBanner } from "@/components/ToastBanner";
import { StoreProvider } from "@/lib/store-context";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#173B34",
};

export const metadata: Metadata = {
  title: {
    default: "Golden Beauty Store | БНСУ-ын албан ёсны гоо сайхны дэлгүүр",
    template: "%s | Golden Beauty Store",
  },
  description:
    "БНСУ-д үйлдвэрлэгдсэн олон улсын чанарын сертификаттай BOM Cosmetics, 2AN, Dearglam, TOVEGAN, RiRE гоо сайхны бүтээгдэхүүний албан ёсны дэлгүүр — GEM MALL 2F #211.",
  openGraph: {
    title: "Golden Beauty Store — Seoul Luxury, Curated in Gold",
    description:
      "БНСУ-д үйлдвэрлэгдсэн олон улсын чанарын сертификаттай гоо сайхны албан ёсны дэлгүүр.",
    type: "website",
    locale: "mn_MN",
    siteName: "Golden Beauty Store",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="min-h-[100dvh] flex flex-col bg-[#FDFBF8] text-[#162420] antialiased">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
          <QuickViewModal />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
