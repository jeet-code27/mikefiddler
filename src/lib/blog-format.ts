/* Shared by the server (saving posts) and the admin editor (live preview). */

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

/** Inline formatting for plain-text posts: **bold**, *italic* and [text](https://link). */
function inline(s: string) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, '<a href="$2">$1</a>')
}

/**
 * Turns a plain-text post into HTML. Blank lines separate paragraphs; lines
 * starting with "## " or "### " become headings, "- " bullets, "1. " numbered
 * lists, "> " quotes, and a line like ![caption](https://...) an image.
 */
export function textToHtml(text: string) {
  const blocks = text.replace(/\r\n/g, "\n").split(/\n{2,}/)
  return blocks
    .map((block) => {
      const b = block.trim()
      if (!b) return ""
      const img = b.match(/^!\[([^\]]*)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)$/)
      if (img) return `<figure><img src="${esc(img[2])}" alt="${esc(img[1])}" loading="lazy"><figcaption>${esc(img[1])}</figcaption></figure>`
      if (b.startsWith("### ")) return `<h3>${inline(b.slice(4))}</h3>`
      if (b.startsWith("## ")) return `<h2>${inline(b.slice(3))}</h2>`
      const lines = b.split("\n")
      if (lines.every((l) => /^[-*] /.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`
      if (lines.every((l) => /^\d+[.)] /.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+[.)] /, ""))}</li>`).join("")}</ol>`
      if (b.startsWith("> ")) return `<blockquote><p>${lines.map((l) => inline(l.replace(/^> ?/, ""))).join("<br>")}</p></blockquote>`
      return `<p>${lines.map(inline).join("<br>")}</p>`
    })
    .join("\n")
}
