---
name: update-pr-description
description: Drafts or updates a pull request description from the PR's actual changes while preserving existing structure and factual accuracy. Use when asked to write, revise, or update a PR description.
---

# Update a pull request description

Update only the pull request body. Do not change source files, commits, the PR title, labels, reviewers, branches, or merge settings.

## Identify the pull request

1. Use the PR URL/number supplied by the user. If none is supplied, identify the PR for the current branch using the available GitHub integration or CLI.
2. If there is no associated PR, or more than one plausible PR, ask which PR to use. Do not guess.
3. Read the PR's current title, body, base/head branches, commits, and changed-file summary.

## Ground the description in the PR

1. Review the diff between the PR's actual base and head. Include only changes that are part of the PR; exclude unrelated uncommitted or unstaged workspace changes.
2. Read relevant code and tests when the diff alone does not establish intent or behavior.
3. Mention validation only when it is supported by observed test results or CI status. Do not claim tests passed, deployments completed, or behavior was verified without evidence.
4. Describe user-visible behavior and important implementation details accurately. Do not invent motivation, requirements, impact, or follow-up work.
5. Do not include credentials, tokens, private customer data, or other secrets.

## Draft or revise

- Preserve useful existing content, the author's tone, and established headings. Correct or remove statements made stale by the PR's changes.
- If the body is empty or unusable, use a concise structure with only relevant sections, such as **Summary**, **Changes**, **Validation**, and **Notes**.
- Keep the description scannable and specific; avoid repeating the title or listing every changed file.
- For configuration or deployment changes, state the affected environments and any required setup only when confirmed by the PR.
- Show the proposed complete body before publishing it. Obtain the user's explicit confirmation before saving the edit.
- Use a supported GitHub integration to update the PR body. If none is available, provide the draft and say it was not published.

## Verify

After an approved edit, re-read the PR body and confirm it matches the approved text. Report the PR link and whether the description was updated; do not imply any other PR action was taken.
