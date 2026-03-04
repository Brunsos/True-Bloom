import Image from "next/image";
import { GraduationCap, Sprout, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

const credentials = [
  {
    icon: GraduationCap,
    text: "Architecture Student, University of Calgary",
  },
  {
    icon: Sprout,
    text: "Founded True Bloom Tutoring in 2022",
  },
  {
    icon: Users,
    text: "Team of dedicated tutors across Calgary & Airdrie",
  },
];

export function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Photo */}
          <div className="flex justify-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <Image
                src={SITE.owner.photo}
                alt={`${SITE.owner.name}, ${SITE.owner.title}`}
                fill
                className="object-cover object-top rounded-2xl shadow-lg"
                sizes="(max-width: 768px) 320px, 384px"
              />
            </div>
          </div>

          {/* Bio */}
          <div>
            <SectionHeading
              eyebrow="Meet Your Tutor"
              title={SITE.owner.name}
              centered={false}
            />

            <p className="text-text-secondary text-lg leading-relaxed mb-8 -mt-4">
              {SITE.owner.bio}
            </p>

            <ul className="space-y-4 mb-8">
              {credentials.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{text}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Button href="/#booking">Book a Free Consultation</Button>
              <a
                href={SITE.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent hover:text-accent-dark font-medium transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.98a8.21 8.21 0 0 0 4.76 1.52V7.05a4.84 4.84 0 0 1-1-.36z" />
                </svg>
                Follow on TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
