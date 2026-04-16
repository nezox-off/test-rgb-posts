import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { Post } from "../model/types"

const fetchPosts = async () => {
  return await axios.get("https://jsonplaceholder.typicode.com/posts").then((res) => res.data as Post[])
}

export const usePostApi = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ['postsData'],
    queryFn: fetchPosts
  })


  return {
    data,
    isPending,
    error
  }
}
