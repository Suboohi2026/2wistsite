import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import MenuExplorer from "@/components/MenuExplorer";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Menu",
  description: `The ${site.name} menu — summer sips, matcha, specialty coffee, mojitos and Cake in a Can. ${site.tagline}.`,
};

export default function MenuPage() {
  return (
    <>
      <PageHeader eyebrow="The Menu" title="Flavors Beyond Basic" accent="poured, whisked & layered nightly" />
      <MenuExplorer />
    </>
  );
}
