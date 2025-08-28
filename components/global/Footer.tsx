import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Footer as FooterType } from "@/types"
import { PLACEHOLDER_IMAGE } from "@/lib/contants"
import * as LucideIcons from "lucide-react"
import { CTASection } from "./CTASection"
import { type Dictionary } from "@/lib/dictionaries"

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
  return (
    <footer className="bg-background border-t" id="footer">
      {footer.cta && (
        <CTASection cta={footer.cta} />
      )}

      <div className="mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-primary mb-4">ADAF</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Empowering African communities through sustainable development, inclusive finance, and grassroots
              innovation.
            </p>

            <div className="flex space-x-4">
              {footer.social_links.map((social) => {
                const IconComponent = getDynamicIcon(social.icon ?? social.platform)
                return (
                  <Link
                    key={social.platform}
                    href={social.url}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconComponent className="h-5 w-5" />
                    <span className="sr-only">{social.platform}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{dict.footer.quick_links}</h4>
            <ul className="space-y-2">
              {footer.quick_links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{dict.footer.contact_us}</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">{footer.contact_phone}</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">{footer.contact_email}</span>
              </div>
              <div className="flex items-start space-x-3 text-muted-foreground">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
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
