import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "خرجني | KHARAGNY",
  description: "اكتشف خروجات وتجارب جديدة في مصر وخطط يومك على ميزانيتك."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
