import { describe, expect, it, vi } from "vitest"

const notFoundSignal = new Error("NEXT_NOT_FOUND")
vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw notFoundSignal
  }),
}))

const { CmsError, CmsNotFoundError, orNotFound } = await import("@/lib/api.client")

describe("orNotFound", () => {
  it("returns the data when the CMS call succeeds", async () => {
    await expect(orNotFound(Promise.resolve({ ok: 1 }))).resolves.toEqual({ ok: 1 })
  })

  it("turns a CMS 404 into the page's notFound()", async () => {
    await expect(orNotFound(Promise.reject(new CmsNotFoundError("/api/x")))).rejects.toBe(notFoundSignal)
  })

  it("rethrows CMS outages so ISR keeps the last good page", async () => {
    const outage = new CmsError("CMS unreachable", null, "/api/x")
    await expect(orNotFound(Promise.reject(outage))).rejects.toBe(outage)

    const serverError = new CmsError("CMS error 502", 502, "/api/x")
    await expect(orNotFound(Promise.reject(serverError))).rejects.toBe(serverError)
  })
})

describe("api client errors", () => {
  it("throws CmsNotFoundError on 404 and CmsError on other failures", async () => {
    const { api } = await import("@/lib/api.client")
    const fetchMock = vi.spyOn(globalThis, "fetch")

    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 404 }))
    await expect(api.get("/api/missing")).rejects.toBeInstanceOf(CmsNotFoundError)

    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 503, statusText: "Unavailable" }))
    const err = await api.get("/api/down").catch((e: unknown) => e)
    expect(err).toBeInstanceOf(CmsError)
    expect(err).not.toBeInstanceOf(CmsNotFoundError)
    expect((err as InstanceType<typeof CmsError>).status).toBe(503)

    fetchMock.mockRejectedValueOnce(new TypeError("fetch failed"))
    const unreachable = await api.get("/api/dead").catch((e: unknown) => e)
    expect(unreachable).toBeInstanceOf(CmsError)
    expect((unreachable as InstanceType<typeof CmsError>).status).toBeNull()

    fetchMock.mockRestore()
  })
})
