import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { HOW_IT_WORKS_STEPS } from "@/lib/constants";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Simple Process"
          title="How It Works"
          subtitle="Getting started is easy — just three simple steps to better grades."
        />

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {HOW_IT_WORKS_STEPS.map(({ step, title, description, image }) => (
            <div key={step} className="text-center relative">
              {/* Connector line (desktop only) */}
              {step < 3 && (
                <div className="hidden md:block absolute top-24 left-[60%] w-[80%] h-0.5 bg-primary/20" />
              )}

              {/* Step badge */}
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold text-lg mb-4">
                {step}
              </div>

              {/* Graphic */}
              <div className="flex justify-center mb-6">
                <Image
                  src={image}
                  alt={title}
                  width={200}
                  height={200}
                  className="w-40 h-40 object-contain"
                />
              </div>

              {/* Text */}
              <h3 className="text-xl font-bold text-foreground mb-2">
                {title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/#booking" size="lg">
            Book Your Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
