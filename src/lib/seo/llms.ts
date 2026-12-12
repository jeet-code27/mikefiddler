// Builds /llms.txt and /llms-full.txt (https://llmstxt.org) from the same content files the pages use,
// so prices and programs never drift from what the site shows.
import { faqs, learn, lindsey, programs, site } from "@/content/home";
import { programPages } from "@/content/programs";
import { getPublishedPosts } from "@/lib/server/blog";

const u = (path: string) => `${site.url}${path}`;

function programLine(p: (typeof programs)[number]) {
  const price = [p.price, p.priceNote].filter(Boolean).join(" ");
  return `- [${p.name}](${u(`/coaching-programs/${p.slug}`)}): ${p.detail}. ${price}.`;
}

export async function llmsTxt() {
  const posts = await getPublishedPosts();
  return `# ${site.name}

> Mike Fiddler is a real estate coach in ${site.location} who helps agents win more listings without paying for leads. He offers group coaching, one-on-one coaching, the Experience the Difference training for broker/owners, and a free weekly coaching call every Friday at 9 AM Eastern on Zoom. All coaching runs on Zoom, so agents can join from any state.

Contact: ${site.email}, ${site.phone}. Book a free consult: ${site.consultUrl}

## Coaching programs

${programs.map(programLine).join("\n")}
- [Compare all programs](${u("/coaching-programs")}): side-by-side comparison, prices and which program fits which agent.

## Free resources

- [Free Friday coaching call](${u("/friday-call")}): every Friday at 9 AM Eastern on Zoom, about 45 minutes, free for any agent.
- [Free 2027 business plan](${u("/#plan")}): a business plan template for agents, sent by email.

## About

- [Why Mike Fiddler](${u("/why-mike")}): Mike's story, his coaching approach and client stories, including ${lindsey.name}.
- [Blog](${u("/blog")}): scripts, systems and planning advice for real estate agents.
${posts
  .slice(0, 20)
  .map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)})${p.excerpt ? `: ${p.excerpt}` : ""}`)
  .join("\n")}

## Optional

- [Full text for AI assistants](${u("/llms-full.txt")}): programs, prices, FAQs and client results in one file.
- [Privacy policy](${u("/privacy-policy")})
- [Terms](${u("/terms")})
`;
}

export async function llmsFullTxt() {
  const posts = await getPublishedPosts();
  const programBlocks = programs
    .map((p) => {
      const page = programPages[p.slug];
      return `### ${p.name}

URL: ${u(`/coaching-programs/${p.slug}`)}
Price: ${[p.price, p.priceNote].filter(Boolean).join(" ")}
Format: ${p.detail}
${p.audience ? `${p.audience}\n` : ""}Best for: ${p.bestFor}
${page ? `\n${page.lead}\n` : ""}
What's included:
${p.points.map((x) => `- ${x}`).join("\n")}`;
    })
    .join("\n\n");

  return `# ${site.name}

> Real estate coaching from Mike Fiddler, ${site.location}. Coaching for agents who want more listings without paying for leads, built on scripts, systems and a written business plan.

Website: ${site.url}
Email: ${site.email}
Phone: ${site.phone}
Book a free consult: ${site.consultUrl}

## What agents learn

${learn.map((l) => `- ${l.title}: ${l.body}`).join("\n")}

## Coaching programs and prices

${programBlocks}

## Free Friday coaching call

Every Friday at 9:00 AM Eastern on Zoom, for about 45 minutes. Free for any agent, no sales pitch. One idea you can use the same day, the scripts and numbers to use it, then open questions. Save a seat: ${u("/friday-call")}

## Client results

"${lindsey.quote}" (${lindsey.name}, ${lindsey.org})

Results described are from individual clients and are not typical or guaranteed.

## Frequently asked questions

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
${
  posts.length
    ? `\n## Blog posts\n\n${posts.map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)})${p.excerpt ? `: ${p.excerpt}` : ""}`).join("\n")}\n`
    : ""
}`;
}
