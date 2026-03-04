import { Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StarRating } from "@/components/ui/StarRating";
import { Button } from "@/components/ui/Button";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-muted py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What Students & Parents Say"
          title="Reviews"
        />

        {/* Google Rating Badge */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                className="w-6 h-6 fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>
          <span className="text-2xl font-bold text-foreground">5.0</span>
          <span className="text-text-secondary">on Google</span>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <Card key={testimonial.name} hover={false}>
              <div className="relative">
                {/* Decorative quote */}
                <span className="absolute -top-2 -left-1 text-6xl text-primary/10 font-serif leading-none select-none">
                  &ldquo;
                </span>

                <div className="mb-3">
                  <StarRating rating={testimonial.rating} />
                </div>

                <p className="text-foreground leading-relaxed mb-4 italic relative z-10">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-text-secondary">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10 space-y-4">
          <p className="text-text-secondary">
            Ready to join them?
          </p>
          <Button href="/#booking" size="lg">
            Book a Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
