import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import LoyaltyCards from "@/components/LoyaltyCards";

export const metadata: Metadata = {
  title: "Loyalty Program",
  description:
    "The TW2IST loyalty program — earn points with every purchase, no minimums, redeem whenever you want.",
};

export default function LoyaltyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Loyalty Program"
        title="Every visit counts."
        accent="no fine print, we promise"
      />
      <LoyaltyCards />
    </>
  );
}
