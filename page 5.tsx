import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PartnerForm from "@/components/PartnerForm";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Collaborate with TW2IST — influencers, brands, corporate orders, events and media.",
};

export default function PartnerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partner With Us"
        title="Let's Create Something Worth Sharing."
        accent="collaborations, done thoughtfully"
      />
      <PartnerForm />
    </>
  );
}
