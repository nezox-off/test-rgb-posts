"use client"

import { useGetAllPosts, PostList } from '@/entities/post'
import { PostFeedSkeleton } from './PostFeedSkeleton'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/shared/ui/button'

export const PostFeed = () => {
  const { data, isPending, error, refetch } = useGetAllPosts()

  if (isPending) return <PostFeedSkeleton />

  if (error) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-muted-foreground w-full">
        <AlertCircle className="h-10 w-10 text-destructive" />
        <p className="text-sm">Не вдалося завантажити пости</p>
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          Перезавантажити
        </Button>
      </div>
    )
  }

  if (!data) return null

  return <PostList posts={data} />
}
