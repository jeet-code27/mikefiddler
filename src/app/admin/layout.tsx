import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin · Mike Fiddler" },
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      {/* The public site header lives in the root layout; the admin panel has its own sidebar. */}
      <style>{`[data-site-chrome]{display:none!important}`}</style>
      <div id="main">{children}</div>
    </>
  )
}
