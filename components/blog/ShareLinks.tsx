import { Mail } from "lucide-react"
import { SocialIcon } from "@/components/global/SocialIcon"
import { cn } from "@/lib/utils"
import { CopyLink } from "./CopyLink"

export interface ShareLabels {
  share_label: string
  share_on: string
  share_email: string
  copy_link: string
  link_copied: string
}

interface ShareLinksProps {
  url: string
  title: string
  labels: ShareLabels
  /** "row" under the title, "column" for the rail beside the text. */
  layout?: "row" | "column"
  className?: string
}

/**
 * Share the article: plain links to each network's own share page (no
 * third-party script, nothing loads until the reader clicks), e-mail, and a
 * copy-link button.
 */
export function ShareLinks({ url, title, labels, layout = "row", className }: Readonly<ShareLinksProps>) {
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  const networks = [
    { id: "whatsapp", name: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { id: "facebook", name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { id: "linkedin", name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { id: "x", name: "X", href: `https://x.com/intent/post?url=${u}&text=${t}` },
  ]
  const button =
    "inline-flex size-10 items-center justify-center rounded-full text-ink ring-1 ring-line transition-colors hover:bg-ink hover:text-white hover:ring-ink motion-reduce:transition-none"

  return (
    <div className={cn("flex items-center gap-3", layout === "column" && "flex-col items-start", className)}>
      <p className="text-sm font-semibold text-muted-ink">{labels.share_label}</p>
      <ul className={cn("flex gap-2", layout === "column" && "flex-col")}>
        {networks.map((network) => (
          <li key={network.id}>
            <a
              href={network.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={labels.share_on.replace("{network}", network.name)}
              title={labels.share_on.replace("{network}", network.name)}
              className={button}
            >
              <SocialIcon platform={network.id} className="size-[1.1rem]" />
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:?subject=${t}&body=${u}`} aria-label={labels.share_email} title={labels.share_email} className={button}>
            <Mail aria-hidden="true" className="size-[1.1rem]" />
          </a>
        </li>
        <li>
          <CopyLink url={url} label={labels.copy_link} done={labels.link_copied} className={button} />
        </li>
      </ul>
    </div>
  )
}
