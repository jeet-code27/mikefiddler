import type { Metadata } from "next"
import { Suspense } from "react"
import { PostEditor } from "@/components/admin/PostEditor"

export const metadata: Metadata = { title: "Post editor" }

export default function PostEditorPage() {
  return (
    <Suspense>
      <PostEditor />
    </Suspense>
  )
}
