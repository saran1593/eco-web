import type { Metadata } from "next";
import PageContent from "@/components/PageContent";

export const metadata: Metadata = {
  title: "EcoTribers | Premium Sustainable Heritage",
  description:
    "Handcrafted palm leaf products for gifting, weddings, home décor, pooja essentials, and everyday living. Premium sustainable heritage from local artisans.",
  openGraph: {
    title: "EcoTribers | Premium Sustainable Heritage",
    description:
      "Discover beautifully crafted palm leaf products. Sustainable, plastic-free, and handmade by local artisans.",
  },
};

export default function Index() {
  return <PageContent />;
}
