import {
  Calculator,
  FlaskConical,
  PenLine,
  Globe,
  GraduationCap,
  ClipboardCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  calculator: Calculator,
  "flask-conical": FlaskConical,
  "pen-line": PenLine,
  globe: Globe,
  "graduation-cap": GraduationCap,
  "clipboard-check": ClipboardCheck,
};

export function Services() {
  return (
    <section id="services" className="bg-muted-blue py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Offer"
          title="Subjects & Services"
          subtitle="Expert tutoring across all major subjects for high school and university students."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Card key={service.title}>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      {service.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <p className="text-center text-text-secondary mt-8">
          Don&apos;t see your subject? Contact us — we likely have a tutor for it!
        </p>

        <div className="text-center mt-6">
          <Button href="/#booking">Book a Consultation</Button>
        </div>
      </div>
    </section>
  );
}
