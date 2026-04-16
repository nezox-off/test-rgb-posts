"use client"

import { useGetPostById } from "@/entities/post"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Badge } from "@/shared/ui/badge"
import { Button } from "@/shared/ui/button"
import { Separator } from "@/shared/ui/separator"
import { AlertCircle, ArrowLeft, UserRound } from "lucide-react"
import { useRouter } from "next/navigation"
import { PostDetailSkeleton } from "./PostDetailSkeleton"

interface PostDetailProps {
  postId: string
}

export const PostDetail = ({ postId }: PostDetailProps) => {
  const router = useRouter()
  const { data: post, isPending, error } = useGetPostById({ postId })

  if (isPending) return <PostDetailSkeleton />

  if (error) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-muted-foreground w-full">
        <AlertCircle className="h-10 w-10 text-destructive" />
        <p className="text-sm">Не вдалося завантажити пост</p>
        <Button variant="outline" size="sm" onClick={() => router.push("/")}>
          Повернутися
        </Button>
      </div>
    )
  }

  if (!post) return null

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 space-y-6 w-full flex-1">
      <Button
        variant="ghost"
        size="sm"
        className="gap-2 text-muted-foreground"
        onClick={() => router.back()}
      >
        <ArrowLeft className="h-4 w-4" />
        Назад
      </Button>

      <Card>
        <CardHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge variant="secondary">Пост #{post.id}</Badge>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <UserRound className="h-3.5 w-3.5" />
              <span>Автор #{post.userId}</span>
            </div>
          </div>

          <CardTitle className="text-xl leading-snug capitalize">
            {post.title}
          </CardTitle>
        </CardHeader>

        <Separator />

        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground leading-relaxed capitalize">
            {post.body}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
