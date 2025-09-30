import { Button } from '@/components/ui/button'
import { TypographyH1, TypographyP } from '@/components/ui/typography'
import { LocalizedLink } from '@/components/global'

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
            <LocalizedLink href="/">Go Home</LocalizedLink>
          </Button>
          <Button variant="outline" asChild>
            <LocalizedLink href="/blog">Visit Blog</LocalizedLink>
          </Button>
        </div>
      </div>
    </div>
  )
}
