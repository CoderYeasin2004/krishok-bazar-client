import Link from "next/link"

import { Leaf, Sprout } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100svh-6.5rem)] flex-col items-center justify-center gap-6 px-4 py-12 text-center">
      <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
        <Sprout className="size-10" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary/70 uppercase">
          404
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Page not found
        </h1>
        <p className="max-w-md text-sm text-muted-foreground">
          The page you are looking for has wandered off the farm. Let us guide
          you back to familiar ground.
        </p>
      </div>
      <Button render={<Link href="/" />} className="rounded-lg">
        <Leaf className="size-4" aria-hidden="true" />
        Back to Home
      </Button>
    </div>
  )
}