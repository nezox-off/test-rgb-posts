import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { Post } from "../model/types"

const fetchPosts = async (postId?: string) => {
  return await axios
    .get(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    .then((res) => res.data as Post)
}

interface UsePostApiOptions {
  postId?: string
  enabled?: boolean
}

export const useGetPostById = ({ postId, enabled = true }: UsePostApiOptions = {}) => {
  return useQuery({
    queryKey: ['postsData', postId],
    queryFn: () => fetchPosts(postId),
    enabled,
  })
}
