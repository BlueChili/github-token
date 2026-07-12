# github-token

Triggers a GitHub Actions workflow that prints "hello world" using the GitHub REST API and a Personal Access Token (PAT).

## Setup

1. Push this repo to GitHub.
2. Create a PAT with the `repo` scope (or fine-grained with Actions read/write).
3. Copy `.env.example` to `.env` and fill in your values.

## Usage

```bash
export GITHUB_TOKEN=ghp_...
export GITHUB_OWNER=your-username
export GITHUB_REPO=github-token

node index.js
```

A successful dispatch returns: `Workflow dispatched successfully.`

You can then check the Actions tab on your repo to see the "Hello World" workflow run.
