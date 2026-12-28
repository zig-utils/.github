---
name: zig-utils-docs-and-deploy
description: Maintain the zig-utils organization profile (zig-utils/.github), library registry (scripts/libraries.ts), BunPress multi-repo docs builder (scripts/build-docs.ts), marketing site (pages/index.stx, scripts/build-site.ts), and shared Hetzner ts-cloud/rpx deployment (cloud.config.ts). Use when adding a new zig-* library to zig-utils.org, updating docs builds, or running deploy:diff / deploy.
---

# zig-utils organization profile, docs aggregator, and deployment

This repository (`zig-utils/.github`) owns the GitHub org profile
([`profile/README.md`](../../../profile/README.md), [`README.md`](../../../README.md)),
the `zig-utils.org` marketing page, and the unified BunPress documentation
pipeline for every `<slug>.zig-utils.org` site.

## 1. Single source of truth: `scripts/libraries.ts`

- [`scripts/libraries.ts`](../../../scripts/libraries.ts) defines `LIBRARIES`
  and `CATEGORIES`. `cloud.config.ts`, `scripts/build-docs.ts`, and
  `scripts/build-site.ts` all read from it so domains, dist paths, and marketing
  cards cannot drift.
- When onboarding a new `zig-*` library:
  1. Add its `{ slug, repo, name, tagline, category }` entry to `scripts/libraries.ts`.
  2. Update `README.md` and `profile/README.md` if exposing it on the GitHub org page.
  3. Build its docs (`bun scripts/build-docs.ts <slug>`) and marketing site (`bun run site:build`).
  4. Preview deployment changes with `bun run deploy:diff`.

## 2. Shared Hetzner box (`ts-cloud` + `rpx`) invariants

Read [`cloud.config.ts`](../../../cloud.config.ts) carefully before changing
infrastructure settings:

- **Shared tenancy (`cloud.attachTo: 'stacks'`):** `stacks-production-app`
  hosts multiple tenants (`stacks`, `zig-utils`, `pantry`, etc.). Never
  provision a separate box or touch other tenants; deploy writes an additive
  `rpx` fragment (`sites.d/zig-utils.json`).
- **Always `rpx`, never `nginx`:** Keep `webServer: 'rpx'` and `proxy.engine: 'rpx'`
  so deploys never start nginx/certbot and race `rpx` on `:80`.
- **Keep `onDemandTlsStaging: false`:** Omitting it causes `tlsx` to fall back
  to ACME staging and issue untrusted certificates while reporting success.
- **BunPress output root is `dist/<slug>/.bunpress`:** Never point `root` at
  `dist/<slug>`, or the site will serve a directory containing only `.bunpress`.
- **Keep explicit `www` site entry:** DNS reconciliation only walks domains
  declared in `sites`.
- **DNS is on Cloudflare, proxied:** Keep `ts-cloud` at 0.9 or newer; older
  versions turn the proxy off on every record they update. The deploy needs the
  `CLOUDFLARE_API_TOKEN` secret and only warns when it is missing, so check the
  log for DNS warnings after adding a library.

## 3. Commands

```bash
bun run site:build                        # render pages/index.stx -> dist/site
bun run docs:build                        # build BunPress docs for all LIBRARIES
bun scripts/build-docs.ts <slug>          # build docs for one library
bun test scripts/zig-api.test.ts          # test Zig API doc extractor
bun run deploy:diff                       # dry-run ts-cloud production diff
bun run deploy                            # deploy to shared Hetzner box
```

## 4. Commit conventions

- Push small conventional commits directly to `origin/main` as the human author,
  with no `Co-Authored-By` trailers. Never commit unrelated lockfile or local
  `.ts-cloud` state churn.
