import type { Metadata } from "next"
import { PostsList } from "@/components/admin/PostsList"

export const metadata: Metadata = { title: "Blog" }

export default function BlogAdminPage() {
  return <PostsList />
}
