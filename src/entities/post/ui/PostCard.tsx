import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import type { Post } from "../model/types"
import { Button } from "@/shared/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

interface Props {
  post: Post
}

export const PostCard = ({ post }: Props) => {
  return (
    <Card className="h-full flex flex-col hover:-translate-y-0.5 hover:border-primary/50 transition-all duration-150 cursor-pointer">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-1.5 w-fit bg-primary/10 text-primary text-[11px] font-medium px-2 py-1 rounded-full mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          post #{post.id}
        </div>
        <CardTitle className="text-sm font-medium capitalize line-clamp-2 leading-snug">
          {post.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between gap-4">
        <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
          {post.body}
        </p>
        <div className="flex items-center justify-between border-t border-border pt-3">
          <Button variant="ghost" size="sm" asChild className="gap-1.5 text-muted-foreground hover:text-foreground group">
            <Link href={`/posts/${post.id}`}>
              Детальніше
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
