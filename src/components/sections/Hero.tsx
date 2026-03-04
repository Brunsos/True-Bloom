import Image from "next/image";
import { MapPin, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div className="order-2 lg:order-1">
            <p className="text-primary font-semibold uppercase tracking-wider text-sm mb-4">
              Tutoring in Calgary &amp; Airdrie
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Help Your Student{" "}
              <span className="text-primary">Bloom</span> to Their Full
              Potential
            </h1>
            <p className="mt-6 text-lg text-text-secondary leading-relaxed max-w-xl">
              Personalized one-on-one tutoring for high school and university
              students. Expert tutors. Real results.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button href="/#booking" size="lg">
                Book a Free Consultation
              </Button>
              <Button href="/#how-it-works" variant="outline" size="lg">
                See How It Works
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 mt-10 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <span>Est. 2022</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Calgary &amp; Airdrie</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <span>100+ Students Helped</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[440px] lg:h-[440px]">
              <div className="absolute inset-0 rounded-full bg-primary/10" />
              <Image
                src="/Nathan Cadieux.png"
                alt="Nathanial Cadieux, Founder of True Bloom Tutoring"
                fill
                className="object-cover object-top rounded-full p-2"
                priority
                sizes="(max-width: 768px) 288px, (max-width: 1024px) 384px, 440px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative background */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-muted to-transparent" />
    </section>
  );
}
