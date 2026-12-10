import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"
import type { Footer as FooterType } from "@/types"
import * as LucideIcons from "lucide-react"
import { CTASection } from "./CTASection"
import { type Dictionary } from "@/lib/dictionaries"
import { GLOBAL_IDS } from "@/lib/contants"
import { LocalizedLink } from "@/components/global"
import { isPlaceholderHref, isUsableProfileUrl, splitContacts } from "@/lib/utils"

interface FooterProps {
  footer: FooterType
  dict: Dictionary
}

const getDynamicIcon = (iconName: string) => {
  const normalizedName = iconName.charAt(0).toUpperCase() + iconName.slice(1).toLowerCase()
  
  if (normalizedName in LucideIcons) {
    return (LucideIcons as unknown as Record<string, React.ComponentType>)[normalizedName]
  }
  
  const lowerCaseName = iconName.toLowerCase()
  const matchingIcon = Object.keys(LucideIcons).find(key => 
    key.toLowerCase() === lowerCaseName && typeof (LucideIcons as Record<string, unknown>)[key] === 'function'
  )
  
  if (matchingIcon) {
    return (LucideIcons as unknown as Record<string, React.ComponentType>)[matchingIcon]
  }
  
  return LucideIcons.X
}

export function Footer({ footer, dict }: Readonly<FooterProps>) {
  const socialLinks = footer.social_links.filter((social) => isUsableProfileUrl(social.url))
  const quickLinks = footer.quick_links.filter((link) => !isPlaceholderHref(link.href))
  const phones = splitContacts(footer.contact_phone)
  const emails = splitContacts(footer.contact_email)

  return (
    <footer className="relative z-0 bg-muted border-t" id={GLOBAL_IDS.FOOTER}>
      {footer.cta && (
        <CTASection cta={footer.cta} />
      )}

      <div className="mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-primary mb-4">{footer.title}</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              {footer.description}
            </p>

            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = getDynamicIcon(social.icon ?? social.platform)
                return (
                  <Link
                    key={social.platform}
                    href={social.url}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                    <span className="sr-only">{social.platform}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {quickLinks.length > 0 && (
            <div>
              <h4 className="font-semibold mb-4">{dict.footer.quick_links}</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <LocalizedLink href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </LocalizedLink>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="font-semibold mb-4">{dict.footer.contact_us}</h4>
            <div className="space-y-3">
              {phones.length > 0 && (
                <div className="flex items-start space-x-3 text-muted-foreground">
                  <Phone className="h-4 w-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col text-sm">
                    {phones.map((phone) => (
                      <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hover:text-primary transition-colors">
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              )}
              {emails.length > 0 && (
                <div className="flex items-start space-x-3 text-muted-foreground">
                  <Mail className="h-4 w-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col text-sm">
                    {emails.map((email) => (
                      <a key={email} href={`mailto:${email}`} className="hover:text-primary transition-colors break-all">
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex items-start space-x-3 text-muted-foreground">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm">{footer.contact_address}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} {footer.copyright_text}</p>
        </div>
      </div>
    </footer>
  )
}
