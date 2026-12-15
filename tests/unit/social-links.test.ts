import { describe, expect, it } from "vitest"
import { socialLinks } from "@/lib/contact-content"

const link = (platform: string, url: string) => ({ platform, url, icon: platform })

describe("socialLinks", () => {
  it("fills a placeholder with ADAF's known profile and drops the others", () => {
    const result = socialLinks([link("Facebook", "#"), link("Instagram", "#"), link("LinkedIn", "https://linkedin.com")])
    expect(result).toEqual([link("Facebook", "https://www.facebook.com/share/1dRCviC6ee/")])
  })

  it("keeps a real CMS link over the known profile", () => {
    const cms = link("Facebook", "https://www.facebook.com/adaf.cameroun")
    expect(socialLinks([cms])).toEqual([cms])
  })

  it("accepts a missing list", () => {
    expect(socialLinks(undefined)).toEqual([])
  })
})
