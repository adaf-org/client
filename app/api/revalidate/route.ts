import { revalidateTag } from "next/cache"
import { NextRequest, NextResponse } from "next/server"
import { getTagsForModel } from "@/lib/cache"

// Webhook from the CMS: mark tagged data stale ('max' profile, stale-while-
// revalidate). The next visit gets the cached page and triggers a background
// refetch; later visits see the new content. Unlike { expire: 0 }, a CMS
// outage right after a publish keeps serving the last good page instead of
// returning errors until the CMS is back.
const STALE_PROFILE = "max"

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.WEBHOOK_SECRET
  if (!expectedSecret || request.headers.get("authorization") !== `Bearer ${expectedSecret}`) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  let body: { model?: unknown; event?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 })
  }

  const { model, event } = body
  const tags = getTagsForModel(model)

  if (!tags) {
    // Not an error for Strapi: answer 200 so it doesn't retry, but log it so
    // a content type missing from lib/cache.ts gets noticed.
    console.warn(`[revalidate] No cache tags mapped for model: ${String(model)} (${String(event)})`)
    return NextResponse.json({ revalidated: false, model, event })
  }

  for (const tag of tags) revalidateTag(tag, STALE_PROFILE)
  console.log(`[revalidate] ${String(model)} (${String(event)}): ${tags.join(", ")}`)

  return NextResponse.json({
    revalidated: true,
    model,
    event,
    tags,
    timestamp: new Date().toISOString(),
  })
}

export async function GET() {
  return NextResponse.json({
    message: "Revalidation webhook endpoint is active",
    timestamp: new Date().toISOString(),
  })
}
