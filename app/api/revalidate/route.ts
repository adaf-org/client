'use server'

import { revalidateTag } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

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
      case 'blog-post':
      case 'post':
        revalidateTag('blog-posts')
        revalidateTag('blog-posts-en')
        revalidateTag('blog-posts-fr')
        console.log(`✅ Revalidated blog posts cache due to ${event} event`)
        break
      
      case 'home-page':
      case 'homepage':
        revalidateTag('home-page')
        revalidateTag('home-page-en')
        revalidateTag('home-page-fr')
        console.log(`✅ Revalidated home page cache due to ${event} event`)
        break
        
      case 'about-page':
      case 'about':
        revalidateTag('about-page')
        revalidateTag('about-page-en')
        revalidateTag('about-page-fr')
        console.log(`✅ Revalidated about page cache due to ${event} event`)
        break
        
      case 'partner':
      case 'partners-page':
        revalidateTag('partners-page')
        revalidateTag('partners-page-en')
        revalidateTag('partners-page-fr')
        console.log(`✅ Revalidated partners page cache due to ${event} event`)
        break

      case 'global':
      case 'global-data':
        revalidateTag('global-data')
        revalidateTag('global-data-en')
        revalidateTag('global-data-fr')
        console.log(`✅ Revalidated global data cache due to ${event} event`)
        break

      case 'locale':
      case 'language':
        revalidateTag('locales')
        console.log(`✅ Revalidated locales cache due to ${event} event`)
        break
      
      case 'page':
        revalidateTag('pages')
        console.log(`✅ Revalidated general pages cache due to ${event} event`)
        break
        
      default:
        console.log(`ℹ️ No revalidation configured for model: ${model}`)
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
