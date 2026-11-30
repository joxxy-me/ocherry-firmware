# Releasing Ocherry

## One-time setup
1. Repository **Settings > Pages > Build and deployment > Source: GitHub Actions**.
2. **Settings > Actions > General > Workflow permissions: Read and write permissions**, then Save.

## The website
`ocherry/site` is the static site. The **Ocherry site** workflow deploys it to GitHub Pages on every push to `main`
that touches `ocherry/`. It can also be started by hand from the Actions tab.

If a full (not pre-) release exists, the workflow also publishes its firmware and the web-flasher manifests, and the
download section of the site switches on by itself.

## Making a release
**Actions > Ocherry release > Run workflow.**
- *version*: for example `v10` or `v1.2.0`. It is stamped into the firmware (shown on the Info screen).
- *Pre-release*: leave it ticked for test builds. They appear under Releases but the website does not offer them.

Test the files on real hardware first. Then either run the release again with Pre-release unticked, or open the
release on GitHub, untick "pre-release" and start **Actions > Ocherry site** by hand.

## What gets built
`CYD-2432S028` (one USB port) and `CYD-2USB` (two USB ports). Each file is a merged image that is flashed at `0x0`.
The release also contains `SHA256SUMS.txt`.

Ocherry is a fork of Bruce (AGPL-3.0). Keep the license and the credits intact.
