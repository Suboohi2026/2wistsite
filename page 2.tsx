import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import MasonryGallery from "@/components/MasonryGallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A slow scroll through TW2IST — interiors, drinks and quiet evenings in Salalah.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader eyebrow="Gallery" title="A place, in pictures." accent="salalah, after four" />
      <MasonryGallery />
    </>
  );
}
