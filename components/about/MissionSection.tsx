import Image from "next/image"
import type { Section } from "@/types"

interface MissionSectionProps {
  mission: Section
}

export function MissionSection({ mission }: MissionSectionProps) {
  return (
    <section className="py-20">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {mission.image && (
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src={mission.image.url}
                  alt={mission.image.alt || "Mission image"}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}
          
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold">
              {mission.title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {mission.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
