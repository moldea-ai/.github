# Task delivery

The default stop is `development`. The agent handles both stops in order. A request to reach `main` includes the development stop.

| Stop | Operator |
| --- | --- |
| `development` | agent |
| `main` | agent |

## development

Preview the [repository README](../README.md) and the [organization profile](../profile/README.md). Verify the links and check that both cover images render. Review the complete change, sign and sign off the commit, then push the reviewed work to `development`. Confirm that `origin/development` contains the reviewed commit.

## main

Open a pull request from the reviewed `development` branch to `main`. Check the complete diff and confirm that the head still matches the reviewed commit. Verify the pull request checks before merging. Confirm the merge commit on remote `main` and verify the [public profile](https://github.com/moldea-ai) and its [cover image](https://raw.githubusercontent.com/moldea-ai/.github/main/assets/cover.png) against that revision.

## Verification and cleanup

Fetch fresh remote refs after each stop. Keep `main` as the default branch on GitHub. Fast-forward the primary checkout on `development` and confirm that its HEAD matches its upstream, `origin/development`. If local work or divergence prevents that, preserve the work and report the blocker.

Report the commits, remote branches and verification results. Remove only temporary files owned by the task and clean, inactive task worktrees and branches whose changes have reached every requested stop. Keep unique work and any material still needed for review.
