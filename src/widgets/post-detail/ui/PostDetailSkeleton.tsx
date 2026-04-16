import { Skeleton } from "@/shared/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/shared/ui/card"
import { Separator } from "@/shared/ui/separator"

export const PostDetailSkeleton = () => (
  <div className="max-w-2xl mx-auto py-8 px-4 space-y-6">
    <Skeleton className="h-8 w-20" />
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-24" />
        </div>
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
      </CardHeader>
      <Separator />
      <CardContent className="pt-6 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </CardContent>
    </Card>
  </div>
)
