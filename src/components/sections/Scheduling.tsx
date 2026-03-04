import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/constants";
import { Calendar, Mail, Phone } from "lucide-react";

export function Scheduling() {
  return (
    <section id="booking" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get Started"
          title="Book Your Free Consultation"
          subtitle="Pick a time that works for you. No commitment, no pressure — just a quick chat about your student's goals."
        />

        {/* Calendly Embed Placeholder */}
        <div className="border-2 border-dashed border-primary/30 rounded-xl bg-muted min-h-[500px] flex flex-col items-center justify-center p-8 text-center">
          <Calendar className="w-16 h-16 text-primary/40 mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Scheduling Widget
          </h3>
          <p className="text-text-secondary mb-6 max-w-md">
            Calendly booking widget will appear here. Choose a time that works
            best for your free consultation.
          </p>
          <a
            href={SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
          >
            <Calendar className="w-5 h-5" />
            Schedule on Calendly
          </a>
        </div>

        {/* Alternative Contact */}
        <div className="mt-10 text-center">
          <p className="text-text-secondary mb-4">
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
