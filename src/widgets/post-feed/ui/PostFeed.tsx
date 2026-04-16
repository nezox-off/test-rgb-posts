"use client"

import { usePostApi, PostList } from '@/entities/post'

export const PostFeed = () => {
  const { data, isPending, error } = usePostApi()


  if (isPending) return <div>Загрузка...</div>
  if (!data) return null

  return <PostList posts={data} />
}
