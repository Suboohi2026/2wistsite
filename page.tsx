import Hero from "@/components/Hero";
import {
  SignatureCollection,
  StoryPreview,
  FeaturedDrinks,
  CakeInACan,
  LoyaltyStrip,
} from "@/components/home-sections";
import { InstagramSection, VisitStrip } from "@/components/home-sections-2";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SignatureCollection />
      <StoryPreview />
      <FeaturedDrinks />
      <CakeInACan />
      <LoyaltyStrip />
      <InstagramSection />
      <VisitStrip />
    </>
  );
}
