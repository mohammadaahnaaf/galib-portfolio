import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { media, site } from "@/data/site";
import { MotionProvider } from "@/components/motion/Reveal";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  icons: { icon: media.favicon },
  openGraph: { title: site.ogTitle, description: site.ogDescription, images: [media.ogImage] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sora.variable}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
