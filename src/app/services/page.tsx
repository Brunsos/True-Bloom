import type { Metadata } from "next";
import {
  Calculator,
  FlaskConical,
  PenLine,
  Globe,
  GraduationCap,
  ClipboardCheck,
} from "lucide-react";
import { generatePageMetadata } from "@/lib/metadata";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = generatePageMetadata({
  title: "Services",
  description:
    "Expert tutoring services in Math, Science, English, and more for high school and university students in Calgary and Airdrie.",
  path: "/services",
});

const iconMap: Record<string, React.ElementType> = {
  calculator: Calculator,
  "flask-conical": FlaskConical,
  "pen-line": PenLine,
  globe: Globe,
  "graduation-cap": GraduationCap,
  "clipboard-check": ClipboardCheck,
};

const audiences = [
  {
    title: "High School Students",
    description:
      "Struggling with a specific course or want to boost your grades for university applications? Our tutors specialize in Alberta curriculum including diploma exam prep.",
    subjects: ["Math 10/20/30", "Chemistry 20/30", "Physics 20/30", "Biology 20/30", "English 10/20/30", "Social Studies 10/20/30"],
  },
  {
    title: "University Students",
    description:
      "First or second-year university can be overwhelming. We help with foundational courses so you can build a strong academic base.",
    subjects: ["Calculus I & II", "Linear Algebra", "Introductory Physics", "General Chemistry", "Statistics", "Academic Writing"],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-muted-blue py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary font-semibold uppercase tracking-wider text-sm mb-2">
            What We Offer
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Tutoring <span className="text-primary">Services</span>
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
            Expert tutoring across all major subjects for high school and
            university students in Calgary and Airdrie.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <div
                  key={service.title}
                  className="bg-white border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/30 transition-all"
                >
                  <div className="p-3 rounded-lg bg-primary/10 inline-flex mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section className="bg-muted py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who We Help"
            title="Tailored for Every Level"
          />
          <div className="grid md:grid-cols-2 gap-8">
            {audiences.map((audience) => (
              <div
                key={audience.title}
                className="bg-white rounded-xl p-8 shadow-sm"
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {audience.title}
                </h3>
                <p className="text-text-secondary leading-relaxed mb-6">
                  {audience.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {audience.subjects.map((subject) => (
                    <span
                      key={subject}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Don&apos;t See Your Subject?
          </h2>
          <p className="text-text-secondary text-lg mb-8">
            We cover many more subjects than listed here. Get in touch and
            we&apos;ll match you with the right tutor.
          </p>
          <Button href="/#booking" size="lg">
            Book a Free Consultation
          </Button>
        </div>
      </section>
    </>
  );
}
