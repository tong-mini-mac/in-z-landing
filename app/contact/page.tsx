import type { Metadata } from "next";
import { ContactPageView } from "@/components/ContactPageView";
import { parseContactChannel } from "@/lib/contact";

type ContactPageProps = {
  searchParams: Promise<{ channel?: string }>;
};

export const metadata: Metadata = {
  title: "Contact — Vittaya Lertbuasin | IN Z",
  description: "Contact Vittaya Lertbuasin directly via email or LinkedIn.",
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const channel = parseContactChannel(params.channel);
  return <ContactPageView channel={channel} />;
}
