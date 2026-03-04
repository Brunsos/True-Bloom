import { SectionHeading } from "@/components/ui/SectionHeading";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { Button } from "@/components/ui/Button";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQ() {
  return (
    <section id="faq" className="bg-muted-blue py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
        />

        <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
          {FAQ_ITEMS.map((item) => (
            <AccordionItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-text-secondary mb-4">
            Still have questions?
          </p>
          <Button href="/#contact">Contact Us</Button>
        </div>
      </div>
    </section>
  );
}
