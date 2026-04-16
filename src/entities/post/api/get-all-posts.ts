import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { Post } from "../model/types"

const fetchPosts = async () => {
  return await axios
    .get("https://jsonplaceholder.typicode.com/posts")
    .then((res) => res.data as Post[])
}

interface UsePostApiOptions {
  enabled?: boolean
}

export const useGetAllPosts = ({enabled = true }: UsePostApiOptions = {}) => {
  return useQuery({
    queryKey: ['postsData'],
    queryFn: () => fetchPosts(),
    enabled,
  })
}
