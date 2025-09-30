import Image from "next/image";
import type { BrandSection } from "@/types";
import { InfiniteSlider } from "../ui/infinite-slider";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { PARTNERS_PAGE_IDS, PLACEHOLDER_IMAGE } from "@/lib/contants";
import { getHighlightedTitleParts } from "@/lib/utils";
import { TypographyH2, TypographyLead } from "../ui/typography";
import type { Dictionary } from "@/lib/dictionaries";

interface BrandSectionProps {
  brand: BrandSection;
  dict: Dictionary;
}

export function BrandSection({ brand, dict }: Readonly<BrandSectionProps>) {
  return (
    <section className="py-20 bg-muted/50" id={PARTNERS_PAGE_IDS.BRAND}>
      <div className="container px-4 mx-auto">
        <div className="text-center space-y-4 mb-16">
          <TypographyH2 className="text-3xl sm:text-4xl font-bold">
            {getHighlightedTitleParts(brand.title, { mode: 'indices', indices: [2, 4] }).map((p, i) => (
              <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
            ))}
          </TypographyH2>
          <TypographyLead className="sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            {brand.description}
          </TypographyLead>
        </div>

        <div className="relative overflow-hidden py-6">
          <div className="flex flex-col items-center md:flex-row">
            <div className="md:max-w-44 md:border-r md:pr-6 mb-12 md:mb-0">
              <p className="text-center md:text-end text-lg md:text-sm text-muted-foreground">
                {dict.common.powering_best_impact}
              </p>
            </div>
            <div className="relative flex-1 md:ml-0">
              <InfiniteSlider speedOnHover={20} speed={40} gap={112}>
                {brand.brands.map((brandItem) => (
                  <div 
                    key={brandItem.name}
                    className="flex items-center justify-center"
                  >
                    <Image
                      className="h-14 w-auto object-contain grayscale hover:grayscale-0 transition-all dark:invert"
                      src={brandItem.logo.url ?? PLACEHOLDER_IMAGE}
                      alt={brandItem.logo.alt ?? brandItem.name}
                      width={120}
                      height={32}
                      title={brandItem.name}
                    />
                  </div>
                ))}
              </InfiniteSlider>

              <ProgressiveBlur
                className="pointer-events-none absolute left-0 top-0 h-full w-20"
                direction="left"
                blurIntensity={1}
              />
              <ProgressiveBlur
                className="pointer-events-none absolute right-0 top-0 h-full w-20"
                direction="right"
                blurIntensity={1}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
