import type { Post } from '../model/types'
import { PostCard } from './PostCard'

interface Props {
  posts: Post[]
}

export const PostList = ({ posts }: Props) => {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 list-none items-center">
      {posts.map(post => (
        <li key={post.id} className="h-full">
          <PostCard post={post} />
        </li>
      ))}
    </ul>
  )
}
