import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { TypographyH1, TypographyP } from '@/components/ui/typography'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-md mx-auto">
        <TypographyH1 className="text-6xl font-bold text-muted-foreground mb-4">
          404
        </TypographyH1>
        <TypographyH1 className="text-2xl font-semibold mb-4">
          Page Not Found
        </TypographyH1>
        <TypographyP className="text-muted-foreground mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </TypographyP>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/blog">Visit Blog</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
