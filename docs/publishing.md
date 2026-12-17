# Publishing Thalorna

Building pages, publishing images and deploying pages are separate operations.
Pushes to `main` build for <https://www.internal.heroiclands.org/thalorna/> on
the LAN/VPN. Public deployment runs for `vMAJOR.MINOR.PATCH` release tags in
main's history, including prerelease suffixes, or emergency manual dispatches
from main/a release tag. Topic-branch dispatches are refused. Gitea's
`HL_DEPLOY_ENABLED` variable must be `true`; GitHub mirrors do not publish.

## Build and verify

Use Node 24 or newer, `npm ci`, and a normally published package-build release
supporting `site build --root`. The lockfile selects the installed toolchain;
no local package override is used. Fetch declared dependencies separately, then
choose the build's addresses explicitly:

```sh
npm run build:deps
node_modules/.bin/package-build site build --root internal.heroiclands.org
node_modules/.bin/package-build site build --root heroiclands.org
```

These are alternative builds of the same output directory, `build/site/thalorna/`,
with deployment-root `build/site/_headers`. The internal build uses
`https://www.internal.heroiclands.org` and `https://cdn.internal.heroiclands.org`;
the public build uses `https://www.heroiclands.org` and `https://cdn.heroiclands.org`.
Both preserve `/thalorna/` and serve the authored homepage, configuration and
content as written. Shared navigation, the license link and canonical CDN image
references follow the selected addresses through the toolchain's normal
resolver. External attribution and ordinary authored links keep their URLs.
Without an explicit root the site defaults to the internal www origin and
keeps the configured image host; CI always supplies the root.

`npm run build:site` fetches declared dependencies and performs the default
local build. For a release-address check, use the explicit public command above.
The build reads cached dependencies; it never downloads missing CDN images or
uploads pages or images. Fonts, their license, search files and the package 404
are part of the generated site tree.

The `build` job runs on the `build` runner and the `public` job on `ubuntu-vm`.
The `internal` job is the shared reusable workflow, which runs on
`ubuntu-latest`, a host runner on excelsior; it holds the publication SSH key.
The site build runs with `NODE_OPTIONS=--max-old-space-size=6144`, which caps
the V8 old-space heap of the build process at 6 GiB; it does not cap the
process's total memory. To build locally with the same limit, run
`NODE_OPTIONS=--max-old-space-size=6144 node_modules/.bin/package-build site build --root <root>`.
The build step carries an explicit `--max-old-space-size` limit; the limit is
not derived from a measured peak. Before raising it, measure the peak resident
memory (RSS) of the site build on a manual run, and the aggregate RSS of the
builds that can overlap: the internal and public site builds, and the lint and
build runners that share one memory slice. Keep the sum of the per-process caps
that can run concurrently within that slice with headroom. The slice size is
recorded in the runner records under `infrastructure/systems/`. Raise the limit
in `deploy-site.yml`, and the value the publishing fixtures require, in the same
change as that evidence.

The content pack compile in the Lint workflow runs `npm run build:db` with
`NODE_OPTIONS=--max-old-space-size=4096`, set on the compile step only. The cap
bounds the V8 old-space heap; DuckDB's `sql.memoryLimit` of 6 GB in
`package-build.config.yaml` is native memory outside that heap. The `build`
runner has one slot, so one build job runs at a time, and its 4 GiB heap plus 6 GB
DuckDB limit stay under the 12 GiB high-water mark of the build slice. To run the
compile locally with the same limit, run
`NODE_OPTIONS=--max-old-space-size=4096 npm run build:db`. Raise the limit in
`lint.yml` only with the same evidence as the site build, and keep the sum of the
caps that run in the slice under that mark.

The build job has no SSH, Cloudflare or R2 deployment secrets, and only the
`public` job receives the Cloudflare credentials. The build verifies the package
prefix, nonempty landing/404/root headers and at least 1,001 index pages. Root
`_headers` carries the theme's hostname-scoped noindex rules for Pages/custom
package hosts.
The artifact contains only the generated page tree; an internal artifact also
contains the shared helper's byte-inventoried `publication.json`.

Run bounded fixtures for workflow/helper edits:

```sh
node --test utils/site-publication.test.mjs
npm run format:check -- .gitea/workflows/deploy-site.yml \
  .gitea/workflows/publish-cdn.yml utils/site-publication.mjs \
  utils/site-publication.test.mjs README.md CONTRIBUTING.md docs/publishing.md
npm run lint:markdown -- README.md CONTRIBUTING.md docs/publishing.md
```

These use synthetic pages and injected Cloudflare calls. They check trigger/root
selection, build/deployment separation, payload guards and the Pages project
without building the content corpus or publishing anything. Normal CI supplies
the full site gate.

## Deploy internal pages

The build job stages `publication/site/`, retaining `_headers` and the
`thalorna/` prefix. It checks out the trusted shared artifact tools at the
revision pinned in the workflow, on `https://git.pupluppy.org`, and calls their
`manifest` command with package `thalorna`, the event source SHA and page-count
bounds. No package content or deployment
credential is needed to inventory the generated artifact.

The separate `internal` job calls
`HeroicLands/.github/.gitea/workflows/deploy-internal-site.yml` with the artifact
name, package, source SHA and the same bounds. It passes only the named
`PREVIEW_SSH_PRIVATE_KEY` secret. The shared job validates the complete artifact
before its credential-bearing step and runs no build command, package lifecycle
hook or script from the artifact. It uses the ordinary job token for read-only
Gitea ancestry queries.

The shared publisher owns the verified atlas ED25519 host pin, temporary SSH
identity, sender lock, cancellation cleanup and receiver contract. The owner
provisions `PREVIEW_SSH_PRIVATE_KEY` for atlas's restricted `preview-publish`
account. Its forced-rrsync receiver permits no remote shell. Publication sends
only `www/thalorna/`, with ordinary readable file modes, delayed updates and
delayed deletion. Sibling packages, `pr/` and shared `cdn/` stay outside the
transfer. Root `_headers` is validated but not copied to the receiver root;
Caddy does not interpret Pages headers files.

The publisher accepts `published receipt <= candidate <= current main` by
commit ancestry. A main build may finish after main advances, but cannot replace
a newer completed publication or publish divergent history. The protected
completion receipt at
<https://www.internal.heroiclands.org/thalorna/.preview-publication.json>
changes only after page transfer succeeds. It records package, source SHA,
build/publication times, selected base/CDN and page count. The shared publisher
requires an HTTPS readback naming that source SHA before reporting success; a
hidden, missing or mismatched completion receipt fails the job.

Publication replaces files individually. A failed transfer can leave updated
pages beside older pages; the previous receipt remains until a complete
transfer succeeds. Retry the same eligible source SHA to repair an interrupted
transfer. Workflow concurrency and the shared sender's persistent package lock
serialize the publication runner. Main pushes share one concurrency group;
release tags and manual dispatches share another, so a main merge during a
release build cannot replace the pending release run.

The [shared publishing contract](https://git.pupluppy.org/HeroicLands/.github/src/branch/main/docs/internal-site-publishing.md)
describes artifact validation, pinned host identity, monotonic history checks
and failure behavior in full. Authentication and live receiver behavior are
verified by deployment CI, beyond these local fixtures.

## Preview a pull request

### Request a preview

1. Make sure the pull request is ready: not a draft, no `WIP:` title, and its
   branch lives in this repository rather than a fork.
2. Add the label `ci/preview`. Use the Labels control in the pull request's
   sidebar on the forge, or run `earl issue label <number> --add ci/preview`.
3. Wait for the commit status `preview/thalorna/pr-<number>` on the PR head. When
   it succeeds, its link opens the preview.
4. Open the preview at
   `https://www.internal.heroiclands.org/pr/thalorna/<number>/thalorna/`.

While the label stays, each push to the branch refreshes the preview. Removing
the label stops refreshes. Closing or merging the pull request removes the
preview.

Only one preview builds at a time, so previews queue behind each other, and a
full build takes about 35 minutes. Label only pull requests that someone will
read.

If the build job fails, read the end of its log with `earl ci log <number>`.
Exit code 137 means the build ran out of memory.

### How previews are built

Add `ci/preview` to a ready pull request in this repository to request an internal
preview. A labeled PR refreshes when its head changes or it reopens. A `WIP:`
title or draft state prevents the build. Removing the label stops refreshes and
keeps the published pages until the PR closes. Fork previews have an explicit
unsupported status without failing an unrequested preview.

The trusted `pr-preview.yml` controller reads current PR identity from Gitea.
Its target-event workflow and script come from the base revision; the event's
PR head identifies the content. Only adding the preview label requests an
initial build: Gitea's native `label_updated` action also covers removals.
Manual publication and cleanup dispatch only from `main`; branch and tag
dispatches stop before the controller checks out or executes repository code.
The manually dispatched `publish` operation accepts a PR number and full head
SHA and applies the same current-state, label, draft and head checks.

The shared build workflow receives no forwarded secrets. It checks out and
verifies the exact PR head in a 16 GiB container with no swap, installs the
normal lockfile dependencies and builds with `--root internal.heroiclands.org` and
`--base-url https://www.internal.heroiclands.org/pr/thalorna/<number>/thalorna/`.
The job runs on the dedicated `preview` runner, which builds one preview at a
time. Its Node heap limit is 12288 MiB and its timeout is 90 minutes. The shared
helper validates the nested tree and stages its package files into a normalized pages
artifact. The main/public selector and payload validator serve their ordinary
package paths; preview staging uses the shared nested-path validator.

The build returns its upload's artifact ID. Publication receives that exact ID,
checks its name and current run, and validates its bounded contents before
using the deployment key. Deployment calls grant `contents: write` for commit
statuses and `actions: read` for artifact access; build calls grant only
`contents: read` and omit a secrets mapping.

Eligible builds share a concurrency group for their PR. A newer eligible build
cancels the superseded build. Label removal, unrelated label edits and requests
that fail eligibility do not enter that group. Cleanup and reopen invalidation
remain independent of build cancellation: a delayed build cannot cancel either
operation. Close cleanup proceeds while an active build finishes; the publisher
checks current closed state before any transfer.

The separate trusted publisher receives only `PREVIEW_SSH_PRIVATE_KEY` and the
ordinary job token. Under one per-PR lock, it rechecks eligibility, publishes
only the derived PR subtree, reads its completion receipt and records
`preview/thalorna/pr-<number>` success on that exact head. The status links to
the internal preview; browser consumers require the current open PR head and
matching success evidence. Main pages and CDN assets remain separate.

Closing or merging runs cleanup independently of builds and labels when the
PR's target branch carries the controller fix for retargeted closures. If the
target branch lacks that fix, dispatch `cleanup` from `main` with the closed
PR's number and full head SHA. Cleanup rechecks closed state under the same lock, invalidates current-head preview
statuses before deleting the numbered subtree, and leaves a reopened PR alone.
A reopen event invalidates current-head evidence before any requested build,
including when the label is absent. The manual `cleanup` operation uses the
same closed-state check. A suppressed close event has no scheduled recovery.
Publication and cleanup failures remain failed jobs and can be retried with
the eligible identity. The controller writes boolean request, eligibility and
decision fields to its log and step summary to explain why a build or lifecycle action is selected.

The workflow pins both shared reusable interfaces and helper code to one
accepted shared `main` commit. CI checks out that same revision as
`trusted-preview-contracts` for the utility tests. The focused fixtures import its real request and
eligibility functions; they require that checkout when run directly. Check out
the commit pinned in `pr-preview.yml`:

```sh
git clone https://git.pupluppy.org/HeroicLands/.github.git trusted-preview-contracts
git -C trusted-preview-contracts checkout --detach \
  "$(grep -m1 'trusted-ref:' .gitea/workflows/pr-preview.yml | awk '{print $2}')"
node --test utils/pr-preview.test.mjs
```

Publication, cleanup and reopen invalidation require `HL_DEPLOY_ENABLED=true`.
With that gate disabled, skipped jobs do not prove publication or cleanup.
Publication and cleanup use the existing `PREVIEW_SSH_PRIVATE_KEY`, pinned host
key and forced receiver. Build and publication use the existing shared runner
account; the workflow's secret mapping does not provide separate-user isolation.
After a skipped or failed close operation, dispatch `cleanup` from `main` with
the closed PR's number and full head SHA. The trusted manual cleanup also
accepts a closed PR whose base branch changes, without allowing publication to
a base other than `main`.

## Deploy public pages

Public builds publish to the Cloudflare Pages project `sohl-thalorna`,
custom domain, Worker routing and `/thalorna/` payload. The separate public job
downloads the current run's artifact and repeats the prefix, landing, 404,
headers and completeness checks before any deployment credential is provided.
It executes trusted helper code checked out at the immutable event SHA.

The project lookup, the pinned Wrangler action and the exact Wrangler release
that creates a missing project receive `CLOUDFLARE_API_TOKEN`
and `CLOUDFLARE_ACCOUNT_ID` only in their deployment steps. Missing credentials
skip upload and leave the validated artifact in place. Project creation uses the
`sohl-thalorna` identity and production branch `main`; changing that name would
leave the custom domain on another project.

For an emergency public update, manually dispatch the workflow at main or an
eligible release tag. It builds with the public root and deploys to the
Pages project. Inspect the workflow result before treating either internal
or public publication as complete.

## Publish images manually

The `publish-cdn.yml` workflow is manual and independent of every site
job. Its `dest` choice defaults to `internal`; choose `cloudflare` for public
R2 publication. The default dry run lists the selected set/name and transformed
uploads without writing. Internal writes use the named
`PREVIEW_SSH_PRIVATE_KEY`; Cloudflare uses the named `CDN_ENDPOINT`,
`CDN_BUCKET`, `CDN_ACCESS_KEY_ID` and `CDN_SECRET_ACCESS_KEY` inputs. The shared
adapter supplies the pinned SSH alias for atlas's forced-rrsync destination.

The underlying commands are `package-build cdn publish --dest internal` and
`package-build cdn publish --dest cloudflare`, with the workflow's
set/name and dry-run options. Publish required images to the chosen CDN as an
explicit operation. Site builds and page deployment neither stage an automatic
asset closure nor fetch fallback images or start a CDN publication.

## Review pages of a historical revision

The `Build historical review pages` workflow (`historical-review-pages.yml`)
renders the pages of one approved revision and uploads them as an artifact,
without publishing. It is a single job with no secrets and no dependent job, so
rerunning it cannot reach a deployment, a CDN or a release.

Dispatch it from `main` with `source-sha`, one full lowercase 40-character
commit SHA, and optionally `min-pages` (default 1001, the number of index pages
the build must contain; the helper reads it as `MIN_PAGES`). The trusted workflow revision, which is `main`'s
checkout, validates the SHA against fetched history before any repository build
code runs. It rejects a malformed, unavailable or non-ancestor-of-`main`
commit. The source is then checked out separately with credentials not
persisted, and its actual `HEAD` must equal the validated SHA. Dependencies come
from the source's own lockfile (`npm ci`, `build:deps`), and the site builds with
the same `--max-old-space-size=6144` limit and 60-minute timeout as the
publishing build, for the internal root.

The artifact `thalorna-review-pages-<sha>` is kept for three days and holds:

- `site/`, the rendered pages in the publishing layout.
- `manifest.json`, the path, size and SHA-256 of every file under `site/`.
- `package-lock.json`, a copy of the source lockfile.
- `provenance.json`, with the requested, validated and actual SHAs; the
  `min-pages` threshold the build passed; the lockfile's path and hash; the installed `@heroiclands/package-build` and
  `@heroiclands/fonts` versions; the hash of every font file in `site/`; and an
  `externalFonts` record of what the pages and styles load from elsewhere.

`externalFonts` always has `verified: false`, because nothing external is
fetched. Its fields are:

- `inspected`, the count of files read: `html` (`.html`, `.htm` and `.xhtml`),
  `css`, `svg` (`.svg` and `.svgz`), and `xml` (`.xml`, `.xsl` and `.xslt`).
- `stylesheets`, external `<link rel="stylesheet">` targets.
- `imports`, external CSS `@import` targets.
- `fontUrls`, external font files in `url(...)` values or font preloads.
- `unparsed`, raw-text hits: each entry names a `file` and an `excerpt` of up
  to 80 characters starting at the hit. Entries are sorted by file and excerpt,
  duplicates are dropped, and at most 100 are kept.
- `unparsedTotal`, the number of distinct hits before that limit applies.
- `truncated`, `true` when `unparsedTotal` exceeds 100 and `unparsed` holds
  only the first 100, `false` otherwise.
- `status`, `unresolved` or `none-found`.
- `note`, a sentence saying what the status means.

The first three lists are precise findings. Pages are read tag by tag, so a
`<link>` inside an HTML comment, a `<script>` or a quoted attribute value is not
listed there, and attribute-like text inside a quoted value is never taken for
the real `href` or `rel`. `@import` rules are read from CSS files and `<style>`
elements, and one inside a CSS comment or string is not listed.

A tokenizer cannot match every browser's reading of malformed markup, character
references or CSS escapes, so `unparsed` comes from a second, conservative scan
of the raw text of every file read. Each file's `\r\n`, `\r` and form feeds
are read as `\n` first, so a CSS escape followed by a line break is read as one
token. The scan ignores comments, quotes and element boundaries and never
decides whether a hit would load. It records:

- a file it cannot read as UTF-8 text, with the excerpt `encoding not scanned`:
  one starting with a UTF-16 byte-order mark, one containing a NUL byte, or one
  compressed with gzip, such as an `.svgz`;
- an `http:` or `https:` scheme anywhere, or two slashes or backslashes in any
  mix followed by anything but a space;
- any `<base` tag, prefixed or not, and any `srcdoc` attribute;
- an `href`, `src`, `srcset`, `imagesrcset`, `poster`, `action`, `formaction`,
  `data` or `background` value, or a `content` value in a file that mentions
  `http-equiv`, containing `&`, a backslash or a control character, holding a
  `data:` URL whose type names CSS, HTML, SVG or XML, or holding any `data:`
  URL in an `href`. Every occurrence of one of these names is tested, so a name
  that ends another attribute's value, as in `title="x href="`, does not hide
  the real attribute after it;
- a numeric character reference, or a named one other than `&amp;`, `&lt;`,
  `&gt;`, `&quot;` and `&apos;`, inside a `style` attribute or between `<style`
  and the next `</style`, and any `<!ENTITY` declaration;
- an at-keyword written with a CSS escape, such as `@\69mport`, and a function
  written with an escape whose name decodes to `url`;
- a `url(...)` value that is not plainly local, which covers every
  `@font-face` source whatever its file extension;
- an `@import` followed by something other than a string or `url(`, one whose
  string target is not plainly local, and one with a backslash anywhere before
  its `;`.

A plainly local value has no backslash, `&` or control character, and is empty,
a fragment or query, a path starting with `/` followed by neither `/` nor `\`,
a path starting with `./` or `../`, or a bare relative name with no `:`. Quotes
and surrounding whitespace outside them are removed first, so a space inside
the quotes makes the value not local. The SVG, XHTML, XLink, MathML and XML
namespace declarations (`xmlns="http://www.w3.org/2000/svg"` and the like) load
nothing and are not hits.

`status` is `unresolved` when any of the four lists is non-empty: an external
stylesheet may load fonts that this artifact cannot name, and a raw-text hit may
be one the tokenizer misread. The scan fails closed, so harmless text such as a
link in a comment or `&amp;` in a local URL also reads `unresolved`. It is
`none-found` only when no external-looking reference appears anywhere in the
scanned text. `verify` recomputes the whole record, `unparsed`,
`unparsedTotal` and `truncated` included, from `site/` and rejects a missing,
malformed or inconsistent one.

`none-found` describes only markup and CSS written directly in the scanned
files. It says nothing about:

- what a script inserts or loads when it runs, or what an XSLT transform
  produces; inline scripts and XSLT files are read as raw text by the scan, never
  executed or analyzed;
- headers the host sends, such as `Link: <...>; rel=preload`;
- files of any type other than those counted in `inspected`: JavaScript, JSON,
  images, fonts, web manifests and every other file are not read.

The build fails, and nothing is uploaded, when the SHA is rejected, the checkout
differs, the build or its page-count and layout checks fail, a toolchain version
or the lockfile is missing, the site contains no font files, or the manifest and
provenance do not describe the pages. To inspect an artifact, download it and run
`node utils/historical-review.mjs verify <directory>`, then read
`provenance.json`. `verify` checks against the `min-pages` recorded in
`provenance.json`; set `MIN_PAGES` to require a different count.
