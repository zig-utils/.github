import { describe, expect, it } from 'bun:test'
import { rewriteLinks } from './docs-links'

const pages = new Set(['index.md', 'guide.md', 'threads/index.md', 'threads/gc.md'])
const gh = 'https://github.com/zig-utils/zig-js'
const doc = (md: string, path = 'guide.md') =>
  rewriteLinks(md, { repo: 'zig-utils/zig-js', sourcePath: `docs/${path}`, stagePath: path, pages })
const readme = (md: string) =>
  rewriteLinks(md, { repo: 'zig-utils/zig-js', sourcePath: 'README.md', stagePath: 'index.md', pages })

describe('rewriteLinks', () => {
  it('sends pages in dot directories to GitHub', () => {
    expect(doc('[p](.data/run.md)')).toBe(`[p](${gh}/blob/HEAD/docs/.data/run.md)`)
  })
  it('keeps links between staged pages, with their anchors', () => {
    expect(doc('[g](threads/gc.md#why)')).toBe('[g](threads/gc.md#why)')
    expect(doc('[g](../guide.md)', 'threads/gc.md')).toBe('[g](../guide.md)')
  })
  it('maps README links into docs/ onto the staged page', () => {
    expect(readme('[g](docs/guide.md) [l](LICENSE)')).toBe(`[g](guide.md) [l](${gh}/blob/HEAD/LICENSE)`)
  })
  it('sends links that climb out of docs/ to GitHub', () => {
    expect(doc('[r](../src/root.zig#L4)')).toBe(`[r](${gh}/blob/HEAD/src/root.zig#L4)`)
  })
  it('sends sibling checkouts to their own repository', () => {
    expect(readme('[js](../zig-regex)')).toBe('[js](https://github.com/zig-utils/zig-regex)')
  })
  it('leaves absolute links, anchors, images and code alone', () => {
    const md = '[a](https://x.dev/a.md) [b](#b) ![c](c.png) `[d](d.md)`\n```md\n[e](e.md)\n```'
    expect(doc(md)).toBe(md)
  })
  it('rewrites reference definitions and html links', () => {
    expect(doc('[x]: ../NOTES.md')).toBe(`[x]: ${gh}/blob/HEAD/NOTES.md`)
    expect(doc('<a href="../NOTES.md">n</a>')).toBe(`<a href="${gh}/blob/HEAD/NOTES.md">n</a>`)
  })
})
