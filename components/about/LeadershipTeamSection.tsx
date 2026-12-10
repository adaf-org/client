import Image from "next/image"
import Link from "next/link"
import type { LeadershipTeam } from "@/types"
import { TypographyH2, TypographyLead } from "@/components/ui/typography"
import { PLACEHOLDER_IMAGE } from "@/lib/contants"
import { LinkIcon } from "lucide-react"
import { getHighlightedTitleParts, isUsableProfileUrl } from "@/lib/utils"
import type { Dictionary } from "@/lib/dictionaries"

interface LeadershipTeamSectionProps {
  team: LeadershipTeam
  dict: Dictionary
}

export function LeadershipTeamSection({ team, dict }: Readonly<LeadershipTeamSectionProps>) {
  return (
    <section className="bg-muted/30 py-16 md:py-32 dark:bg-transparent">
      <div className="mx-auto max-w-5xl border-t px-6">
        <span className="text-caption text-primary -ml-6 -mt-3.5 block w-max bg-gray-50 px-6 dark:bg-gray-950">
          {dict.common.team}
        </span>

        <div className="mt-12 gap-4 sm:grid sm:grid-cols-2 md:mt-24">
          <div className="sm:w-2/5">
            <TypographyH2 className="border-0 p-0 text-2xl font-bold sm:text-3xl">
            {getHighlightedTitleParts(team.title ?? "Our dream team", { mode: 'indices', indices: [2, 4] }).map((p, i) => (
              <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
            ))}
            </TypographyH2>
          </div>
          <div className="mt-6 sm:mt-0">
            {team.description && (
              <TypographyLead className="mt-0">
                {team.description}
              </TypographyLead>
            )}
          </div>
        </div>

        <div className="mt-12 md:mt-24">
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {team.members.map((member, index) => (
              <div key={index} className="group overflow-hidden">
                <Image
                  className="h-96 w-full rounded-md object-cover object-top grayscale transition-all duration-500 hover:grayscale-0 group-hover:h-[22.5rem] group-hover:rounded-xl"
                  src={member.image?.url ?? PLACEHOLDER_IMAGE}
                  alt={member.image?.alt ?? member.name}
                  width={826}
                  height={1239}
                />
                <div className="px-2 pt-2 sm:pb-0 sm:pt-4">
                  <div className="flex justify-between">
                    <TypographyLead className="m-0 text-base font-medium transition-all duration-500 group-hover:tracking-wider">
                      {member.name}
                    </TypographyLead>
                    <span className="text-xs">
                      _{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-1 flex gap-2 items-center justify-between">
                    <span className="text-muted-foreground inline-block translate-y-6 text-sm opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      {member.position}
                    </span>
                    {isUsableProfileUrl(member.social_network) && (
                      <Link
                        href={member.social_network}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} (LinkedIn)`}
                        className="group-hover:text-primary inline-block translate-y-8 text-sm tracking-wide opacity-0 transition-all duration-500 hover:underline group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
                      >
                        <LinkIcon className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
