import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, Sprout, Users, Heart, Target, Lightbulb } from "lucide-react";
import { generatePageMetadata } from "@/lib/metadata";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = generatePageMetadata({
  title: "About",
  description:
    "Meet Nathanial Cadieux and the True Bloom Tutoring team. Personalized tutoring in Calgary and Airdrie since 2022.",
  path: "/about",
});

const values = [
  {
    icon: Heart,
    title: "Student-Centered",
    description:
      "Every student learns differently. We tailor our approach to match each student's unique needs and learning style.",
  },
  {
    icon: Target,
    title: "Results-Driven",
    description:
      "We set clear goals and track progress to ensure students see real, measurable improvements in their grades.",
  },
  {
    icon: Lightbulb,
    title: "Building Confidence",
    description:
      "Beyond grades, we help students develop confidence and independent learning skills that last a lifetime.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-muted py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-semibold uppercase tracking-wider text-sm mb-2">
                About Us
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                The Story Behind{" "}
                <span className="text-primary">True Bloom</span>
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed mb-4">
                {SITE.owner.bio}
              </p>
              <p className="text-lg text-text-secondary leading-relaxed">
                What started as one-on-one tutoring sessions has grown into a
                dedicated team of tutors committed to helping students across
                Calgary and Airdrie reach their full potential.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                <Image
                  src={SITE.owner.photo}
                  alt={`${SITE.owner.name}, ${SITE.owner.title}`}
                  fill
                  className="object-cover object-top rounded-2xl shadow-lg"
                  sizes="(max-width: 768px) 320px, 384px"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: GraduationCap, label: "University of Calgary", sub: "Architecture Student" },
              { icon: Sprout, label: "Founded in 2022", sub: "3+ Years of Impact" },
              { icon: Users, label: "100+ Students", sub: "Across Calgary & Airdrie" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="p-6">
                <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{label}</h3>
                <p className="text-text-secondary">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-muted-blue py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Approach"
            title="What Makes Us Different"
          />
          <div className="grid md:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-white rounded-xl p-8 text-center shadow-sm">
                <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-text-secondary text-lg mb-8">
            Book a free consultation and see how True Bloom can help your
            student succeed.
          </p>
          <Button href="/#booking" size="lg">
            Book a Free Consultation
          </Button>
        </div>
      </section>
    </>
  );
}
