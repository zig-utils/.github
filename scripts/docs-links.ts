/**
 * Point a staged page's relative links at something that exists.
 *
 * Library docs are written to be read on GitHub, where a relative link can
 * reach any file in the repository. The docs site only has the staged pages,
 * and BunPress fails the whole build on a relative `.md` link to anything
 * else, including files in dot directories such as zig-js's `docs/.data`.
 * Links to a staged page stay on the site; everything else goes to GitHub.
 */
import { posix } from 'node:path'

export interface LinkContext {
  /** `owner/name` on GitHub. */
  repo: string
  /** Repository path of the file the markdown was written in. */
  sourcePath: string
  /** Path of the staged page, relative to the docs root. */
  stagePath: string
  /** Every staged page, relative to the docs root. */
  pages: ReadonlySet<string>
}

const ASSET = /\.(?:png|jpe?g|gif|svg|webp|avif|ico|mp4|webm)$/i
const FENCE = /^\s{0,3}(`{3,}|~{3,})(.*)$/

function rewriteTarget(target: string, ctx: LinkContext): string {
  // Absolute URLs, site-absolute paths, in-page anchors and images are not ours.
  if (!target || /^(?:[a-z][a-z\d+.-]*:|\/|#|\?)/i.test(target))
    return target
  const cut = target.search(/[?#]/)
  const path = cut === -1 ? target : target.slice(0, cut)
  const suffix = cut === -1 ? '' : target.slice(cut)
  if (ASSET.test(path))
    return target

  let decoded = path
  try {
    decoded = decodeURIComponent(path)
  }
  catch {}

  const repoPath = posix.join(posix.dirname(ctx.sourcePath), decoded)
  if (repoPath.startsWith('docs/')) {
    const page = repoPath.slice('docs/'.length)
    if (ctx.pages.has(page))
      return encodeURI(posix.relative(posix.dirname(ctx.stagePath), page)) + suffix
  }
  // Escapes the repository, e.g. a link to a sibling checkout.
  if (repoPath.startsWith('..')) {
    const sibling = repoPath.match(/^\.\.\/(zig-[a-z\d-]+)(?:\/(.*))?$/)
    if (!sibling)
      return `https://github.com/${ctx.repo}`
    return `https://github.com/zig-utils/${sibling[1]}${sibling[2] ? `/blob/HEAD/${encodeURI(sibling[2])}` : ''}${suffix}`
  }
  if (repoPath === '.' || repoPath === './')
    return `https://github.com/${ctx.repo}`
  return `https://github.com/${ctx.repo}/blob/HEAD/${encodeURI(repoPath)}${suffix}`
}

export function rewriteLinks(markdown: string, ctx: LinkContext): string {
  let fence: string | undefined
  return markdown.split('\n').map((line) => {
    const mark = line.match(FENCE)
    if (mark) {
      if (!fence)
        fence = mark[1]
      else if (mark[1][0] === fence[0] && mark[1].length >= fence.length && !mark[2].trim())
        fence = undefined
      return line
    }
    if (fence)
      return line

    // Inline code is matched first so links quoted inside it are left alone.
    return line
      .replace(/(`+)(?:(?!\1).)*\1(?!`)|\]\((<?)([^()\s<>]+)(>?)/g, (all, code, open, target, close) =>
        code ? all : `](${open}${rewriteTarget(target, ctx)}${close}`)
      .replace(/^(\s{0,3}\[[^\]]+\]:\s+)(\S+)/, (_, label, target) => label + rewriteTarget(target, ctx))
      .replace(/(<a\s[^>]*?href=")([^"]+)(")/gi, (_, before, target, after) => before + rewriteTarget(target, ctx) + after)
  }).join('\n')
}
