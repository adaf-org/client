import Image from "next/image";
import { CheckCircle } from "lucide-react";
import type { WhyChooseUs } from "@/types";
import { PLACEHOLDER_IMAGE } from "@/lib/contants";
import { getHighlightedTitleParts } from "@/lib/utils";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { TypographyH2 } from "../ui/typography";

interface WhyChooseUsSectionProps {
  whyChooseUs: WhyChooseUs;
}

export function WhyChooseUsSection({
  whyChooseUs,
}: Readonly<WhyChooseUsSectionProps>) {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <TypographyH2 className="text-3xl lg:text-4xl font-bold">
                {getHighlightedTitleParts(whyChooseUs.title, {
                  mode: "indices",
                  indices: [2, 4],
                }).map((p, i) => (
                  <span
                    key={i}
                    className={
                      p.isWord && p.highlight ? "text-primary" : undefined
                    }
                  >
                    {p.text}
                  </span>
                ))}
              </TypographyH2>
              <p className="text-lg text-muted-foreground">
                {whyChooseUs.description}
              </p>
            </div>
            <div className="mx-auto max-w-xl">
              <Accordion type="single" collapsible className="w-full border rounded-card p-4">
                {whyChooseUs.benefits.map((benefit, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="font-normal text-base">
                      <span className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="font-medium">{benefit.title}</span>
                      </span>
                    </AccordionTrigger>
                    {benefit.description && (
                      <AccordionContent className="px-3 text-base text-muted-foreground">
                        {benefit.description}
                      </AccordionContent>
                    )}
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={whyChooseUs.image.url ?? PLACEHOLDER_IMAGE}
                alt={whyChooseUs.image.alt ?? "Why choose us"}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
