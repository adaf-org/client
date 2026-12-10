import { revalidateTag } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'
import { CACHE_TAGS } from '@/lib/contants'

// Webhook from the CMS: expire tagged data immediately so the next visit
// fetches fresh content (same behaviour as the Next 15 one-argument call).
const EXPIRE_NOW = { expire: 0 }

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    const expectedSecret = process.env.WEBHOOK_SECRET

    if (!expectedSecret || authHeader !== `Bearer ${expectedSecret}`) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { model, event } = body

    switch (model) {
      case 'client-blog':
        revalidateTag(CACHE_TAGS.BLOG_PAGE, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.BLOG_PAGE_EN, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.BLOG_PAGE_FR, EXPIRE_NOW)
        console.log(`✅ Revalidated blog page meta cache due to ${event} event`)
        break

      case 'client-post':
        revalidateTag(CACHE_TAGS.BLOG_POSTS, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.BLOG_POSTS_EN, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.BLOG_POSTS_FR, EXPIRE_NOW)
        console.log(`✅ Revalidated blog posts cache due to ${event} event`)
        break
      
      case 'client-home':
        revalidateTag(CACHE_TAGS.HOME_PAGE, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.HOME_PAGE_EN, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.HOME_PAGE_FR, EXPIRE_NOW)
        console.log(`✅ Revalidated home page cache due to ${event} event`)
        break
        
      case 'client-about':
        revalidateTag(CACHE_TAGS.ABOUT_PAGE, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.ABOUT_PAGE_EN, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.ABOUT_PAGE_FR, EXPIRE_NOW)
        console.log(`✅ Revalidated about page cache due to ${event} event`)
        break
        
      case 'client-partner':
        revalidateTag(CACHE_TAGS.PARTNERS_PAGE, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.PARTNERS_PAGE_EN, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.PARTNERS_PAGE_FR, EXPIRE_NOW)
        console.log(`✅ Revalidated partners page cache due to ${event} event`)
        break

      case 'client-global':
        revalidateTag(CACHE_TAGS.GLOBAL_DATA, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.GLOBAL_DATA_EN, EXPIRE_NOW)
        revalidateTag(CACHE_TAGS.GLOBAL_DATA_FR, EXPIRE_NOW)
        console.log(`✅ Revalidated global data cache due to ${event} event`)
        break

      case 'locale':
      case 'language':
        revalidateTag(CACHE_TAGS.LOCALES, EXPIRE_NOW)
        console.log(`✅ Revalidated locales cache due to ${event} event`)
        break
      
      case 'page':
        revalidateTag(CACHE_TAGS.PAGES, EXPIRE_NOW)
        console.log(`✅ Revalidated general pages cache due to ${event} event`)
        break
        
      default:
        console.log(`ℹ️ No revalidation configured for model: ${model}`)
        console.log(`📝 Received webhook payload:`, JSON.stringify(body, null, 2))
    }

    return NextResponse.json({
      message: 'Cache revalidated successfully',
      timestamp: new Date().toISOString(),
      model,
      event
    })

  } catch (error) {
    console.error('❌ Webhook revalidation error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Revalidation webhook endpoint is active',
    timestamp: new Date().toISOString()
  })
}
