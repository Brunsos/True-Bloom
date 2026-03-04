import Image from "next/image";
import { MessageSquare, UserCheck, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const steps = [
  {
    step: 1,
    title: "Book a Free Consultation",
    description:
      "Tell us about your goals and challenges in a quick, no-obligation call.",
    icon: MessageSquare,
  },
  {
    step: 2,
    title: "Get Matched with a Tutor",
    description:
      "We pair you with a tutor who fits your learning style and subject needs.",
    icon: UserCheck,
  },
  {
    step: 3,
    title: "See Real Results",
    description:
      "Watch grades improve with personalized, one-on-one support.",
    icon: TrendingUp,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Simple Process"
          title="How It Works"
          subtitle="Getting started is easy — just three simple steps to better grades."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Graphic */}
          <div className="flex justify-center order-2 lg:order-1">
            <Image
              src="/Graphic_Consult.png"
              alt="Book a free consultation with True Bloom Tutoring"
              width={480}
              height={480}
              className="w-72 md:w-80 lg:w-96 h-auto"
            />
          </div>

          {/* Steps */}
          <div className="order-1 lg:order-2 space-y-8">
            {steps.map(({ step, title, description, icon: Icon }) => (
              <div key={step} className="flex gap-5">
                {/* Step indicator */}
                <div className="flex flex-col items-center shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-bold text-lg">
                    {step}
                  </div>
                  {step < 3 && (
                    <div className="w-0.5 h-full bg-primary/20 mt-2" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-bold text-foreground">
                      {title}
                    </h3>
                  </div>
                  <p className="text-text-secondary leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}

            <div className="pl-17">
              <Button href="/#booking" size="lg">
                Book Your Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
