import Image from "next/image"
import type { ImageAsset } from "@/types"
import { isUsableProfileUrl } from "@/lib/utils"

export interface Person {
  name: string
  role: string
  photo?: ImageAsset | null
  profileUrl?: string | null
}

interface PeopleGridProps {
  people: Person[]
  /** Accessible text of the profile link, e.g. "LinkedIn profile of". */
  profileLabel: (name: string) => string
}

/** Team members: portrait, name, role, optional LinkedIn link. */
export function PeopleGrid({ people, profileLabel }: Readonly<PeopleGridProps>) {
  if (!people.length) return null

  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {people.map((person) => (
        <li key={person.name}>
          <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-md bg-mist">
            {person.photo?.url && (
              <Image
                src={person.photo.url}
                alt=""
                fill
                sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 100vw"
                className="object-cover object-top"
              />
            )}
          </div>
          <h3 className="text-lg">{person.name}</h3>
          <p className="text-muted-ink">{person.role}</p>
          {isUsableProfileUrl(person.profileUrl) && (
            <a
              href={person.profileUrl!}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={profileLabel(person.name)}
              className="mt-2 inline-block text-sm font-semibold text-indigo-700 underline underline-offset-4 hover:text-heart-ink"
            >
              LinkedIn
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}
