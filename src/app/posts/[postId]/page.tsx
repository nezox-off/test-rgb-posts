import { PostDetail } from "@/widgets/post-detail"

export default async function PostPage({
  params,
}: {
  params: Promise<{ postId: string }>
}) {
  const { postId } = await params

  return (
    <main className="min-h-screen bg-background">
      <PostDetail postId={postId} />
    </main>
  )
}
