import type { Metadata } from "next";
import { Calendar, Mail, Phone } from "lucide-react";
import { generatePageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = generatePageMetadata({
  title: "Book a Session",
  description:
    "Book a free tutoring consultation with True Bloom Tutoring in Calgary and Airdrie. Pick a time that works for you.",
  path: "/booking",
});

export default function BookingPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold uppercase tracking-wider text-sm mb-2">
            Get Started
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Book Your <span className="text-primary">Free Consultation</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Pick a time that works for you. No commitment, no pressure — just a
            quick chat about your student&apos;s goals.
          </p>
        </div>

        {/* Calendly Placeholder */}
        <div className="border-2 border-dashed border-primary/30 rounded-xl bg-muted min-h-[600px] flex flex-col items-center justify-center p-8 text-center">
          <Calendar className="w-20 h-20 text-primary/40 mb-6" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Scheduling Widget
          </h2>
          <p className="text-text-secondary mb-8 max-w-md">
            Calendly booking widget will appear here. Choose a time that works
            best for your free consultation.
          </p>
          <a
            href={SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors text-lg"
          >
            <Calendar className="w-5 h-5" />
            Schedule on Calendly
          </a>
        </div>

        {/* Alternative Contact */}
        <div className="mt-12 text-center">
          <p className="text-text-secondary mb-4 text-lg">
            Prefer to reach out directly?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-medium transition-colors"
            >
              <Mail className="w-5 h-5" />
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-medium transition-colors"
            >
              <Phone className="w-5 h-5" />
              {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
