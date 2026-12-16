import { describe, expect, it } from "vitest"
import { jsonLdScript, organizationId, siteJsonLd } from "@/lib/structured-data"

const input = {
  siteUrl: "https://www.example.test",
  logo: "https://cdn.example.test/logo.png",
  phones: ["+237 222 20 07 67"],
  emails: ["contact@adaf-cm.com"],
  sameAs: [],
}

describe("site structured data", () => {
  it("describes ADAF and its website as one linked graph", () => {
    const { "@graph": graph } = siteJsonLd({ ...input, locale: "fr" })
    const [ngo, website] = graph
    expect(ngo["@type"]).toBe("NGO")
    expect(ngo["@id"]).toBe(organizationId(input.siteUrl))
    expect(website).toMatchObject({ "@type": "WebSite", url: "https://www.example.test/fr", inLanguage: "fr" })
    expect(website.publisher).toEqual({ "@id": ngo["@id"] })
  })

  it("speaks the page's language and leaves out empty contact lists", () => {
    const fr = siteJsonLd({ ...input, locale: "fr" })["@graph"][0]
    const en = siteJsonLd({ ...input, locale: "en" })["@graph"][0]
    expect(fr.description).toMatch(/fondée au Cameroun en 1992/)
    expect(en.description).toMatch(/founded in Cameroon in 1992/)
    expect(fr).not.toHaveProperty("sameAs")
    expect(fr.telephone).toEqual(input.phones)
  })

  it("offers donating only once the Faire un don page is public", () => {
    expect(siteJsonLd({ ...input, locale: "fr" })["@graph"][0]).not.toHaveProperty("potentialAction")
    const ngo = siteJsonLd({ ...input, locale: "fr", donateUrl: "https://www.example.test/fr/faire-un-don" })["@graph"][0]
    expect(ngo.potentialAction).toEqual({
      "@type": "DonateAction",
      target: "https://www.example.test/fr/faire-un-don",
      recipient: { "@id": organizationId(input.siteUrl) },
    })
  })

  it("cannot close its script tag early", () => {
    expect(jsonLdScript({ name: "</script><script>alert(1)</script>" })).not.toContain("</script>")
  })
})
