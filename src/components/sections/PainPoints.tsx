import Image from "next/image";
import { AlertCircle, TrendingDown, Frown, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const painPoints = [
  { icon: TrendingDown, text: "Falling behind in math or science?" },
  { icon: Frown, text: "Losing confidence in the classroom?" },
  { icon: AlertCircle, text: "Stressed about upcoming exams?" },
  { icon: HelpCircle, text: "Not sure where to get help?" },
];

export function PainPoints() {
  return (
    <section className="bg-muted py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <Image
              src="/Graphic_Confused.png"
              alt="Confused student wondering where to get help"
              width={400}
              height={400}
              className="w-64 md:w-80 lg:w-96 h-auto"
            />
          </div>

          {/* Copy */}
          <div>
            <p className="text-primary font-semibold uppercase tracking-wider text-sm mb-2">
              We Understand
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
              Is Your Student Struggling?
            </h2>

            <ul className="space-y-5">
              {painPoints.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <span className="text-lg text-text-secondary">{text}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-lg font-medium text-foreground">
              You&apos;re not alone — and we can help.
            </p>

            <div className="mt-6">
              <Button href="/#booking">Get Expert Help Today</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
