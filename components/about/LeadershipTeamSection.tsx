import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import type { LeadershipTeam } from "@/types"

interface LeadershipTeamSectionProps {
  team: LeadershipTeam
}

export function LeadershipTeamSection({ team }: LeadershipTeamSectionProps) {
  return (
    <section className="py-20">
      <div className="container px-4 mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">
            {team.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {team.description}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.members.map((member, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-8">
                {member.image && (
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <Image
                      src={member.image.url}
                      alt={member.image.alt || member.name}
                      fill
                      className="object-cover rounded-full"
                    />
                  </div>
                )}
                <h3 className="text-xl font-semibold mb-2">
                  {member.name}
                </h3>
                <p className="text-muted-foreground">
                  {member.position}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
