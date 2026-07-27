
## 0.0.2 — 2026-07-27

- chore: publish repository/homepage metadata for GitHub org `devcodex-labs` (npm package name unchanged: `commflow`).

# Unreleased Changes

## 2026-07-22

- **Documentation contract** Closed the confirmed A/B scope by removing maintainer/planning language from final-user paths, adding shared capability and transport scenario matrices, and aligning request retry/error/abort wording with the frozen request CP2 contract.
- **VextJS integration** Clarified that host routes own inbound RPC paths while `commflow` owns the RPC handler/context bridge; added VextJS config and type augmentation examples without introducing a framework-owned route API.
- **Documentation delivery** Added `verify:docs`, generated HTML/link/user-contract checks, GitHub Pages deployment workflow, Rspress 2.0.18, sitemap origin, and a mobile navigation accessibility patch.
- **Release workflow** Added `verify:package` and wired CI, publish, and `prepublishOnly` to the same package verification script; trusted publishing/OIDC remains deferred.

## 2026-07-02

- **Documentation site** Added the first Rspress-based documentation site structure with English and Chinese docs for current manifest APIs and request preview boundaries.
- **README** Expanded the package README into a user-facing entry point that links to the new docs source and clarifies released vs preview capabilities.
- **User docs** Added Manifest API reference, runnable quick-start output, current-vs-planned channel status, request preview guidance, and troubleshooting pages for English and Chinese users.
- **Documentation site** Fixed empty documentation navigation by adding explicit English and Chinese sidebars for the manual Rspress top-nav configuration.
- **Documentation site** Simplified the top navigation and moved the full reading structure into the left sidebar.
- **User manual** Added documentation-first final user manuals as the first user-facing entry point.
- **Developer workflow** Added a root `docs:install` script for restoring website dependencies from the website lockfile without adding the parent package as a website dependency.
- **Developer workflow** Updated root docs dev and preview scripts to forward CLI flags such as `--host` and `--port` to Rspress.

## 2026-07-03

- **Documentation IA** Split the final user manual into a user entry page and moved runtime usage, configuration, and errors/retries into dedicated English and Chinese pages.
- **Documentation navigation** Updated the Rspress sidebar, `_meta.json`, `_nav.json`, homepage, documentation index, and README to follow the same layered reading order.
- **User manual** Corrected the documentation site into a complete user manual split by feature, adding dedicated English and Chinese usage chapters for request, SSE, RPC, and socket.
- **Documentation navigation** Renamed the first sidebar group to Start Here / 开始使用 and expanded the RPC usage chapter with the router/procedure/typed-client model from `vextjs-rpc`.
