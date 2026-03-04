import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = generatePageMetadata({
  title: "Contact",
  description:
    "Get in touch with True Bloom Tutoring. We serve students in Calgary and Airdrie, Alberta.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="py-8">
      <Contact />
    </div>
  );
}
