![moldea. Keeping project context and code aligned.](assets/cover.png)

# `moldea` on GitHub

This repository holds the public organization profile and shared presentation assets for [`moldea`](https://moldea.ai).

Looking for the source code? Start with the [`moldea` Agent Skill](https://github.com/moldea-ai/skill) or the [packages](https://github.com/moldea-ai/packages). The [organization profile](https://github.com/moldea-ai) introduces the project and links to its documentation.

## Repository contents

| Path                                     | Purpose                                                           |
| ---------------------------------------- | ----------------------------------------------------------------- |
| [`profile/README.md`](profile/README.md) | The introduction shown on the public GitHub organization profile. |
| [`assets/cover.png`](assets/cover.png)   | The shared cover image used by both README files.                 |
| [`README.md`](README.md)                 | The guide to this repository and maintaining its content.         |

## Maintain the docs

- Follow [Task delivery](docs/delivery.md) to submit changes to `development`, promote them to `main` and verify the published profile.
- Edit [`profile/README.md`](profile/README.md) to update the public introduction, project links, or getting-started guidance.
- Write the brand as lowercase `moldea`, use plain language, and keep the profile concise.
- Keep setup and product descriptions consistent with the owning repositories. Link to their documentation for versions, compatibility, and detailed instructions.
- Verify the [shared cover](#cover-image), preview both README files and check links and image rendering before merging changes to `main`. These are Markdown documents with no build step.

GitHub displays `profile/README.md` on the organization's public Overview page. See [GitHub's organization profile documentation](https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/customizing-your-organizations-profile) for how it works.

## Cover image

The 1730 × 909 cover is a copy of `open-graph/ogimage.png` from the private `moldea-ai/moldea-assets` repository. Copy the approved export to [`assets/cover.png`](assets/cover.png) so both README files can display it from this public repository.

Run `node scripts/brand/check.mjs` from the repository root with Node.js 24 to verify the local file offline. When replacing the cover, update the source revision, size and SHA-256 in the [cover check](scripts/brand/check.mjs) from the approved export. Preview the image and check the alt text in both README files.

The organization profile uses an absolute image URL so the cover can load from the organization page as well as the repository. If you move or rename it, update the image references in both README files.
