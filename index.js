const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const OWNER = process.env.GITHUB_OWNER;
const REPO = process.env.GITHUB_REPO;
const WORKFLOW_ID = process.env.GITHUB_WORKFLOW_ID || "hello.yml";
const REF = process.env.GITHUB_REF || "main";

if (!GITHUB_TOKEN || !OWNER || !REPO) {
  console.error("Missing required env vars: GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO");
  process.exit(1);
}

const url = `https://api.github.com/repos/${OWNER}/${REPO}/actions/workflows/${WORKFLOW_ID}/dispatches`;

fetch(url, {
  method: "POST",
  headers: {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${GITHUB_TOKEN}`,
    "X-GitHub-Api-Version": "2022-11-28",
  },
  body: JSON.stringify({ ref: REF }),
})
  .then((res) => {
    if (res.status === 204) {
      console.log("Workflow dispatched successfully.");
    } else {
      return res.json().then((body) => {
        console.error(`Failed to dispatch workflow (${res.status}):`, body);
        process.exit(1);
      });
    }
  })
  .catch((err) => {
    console.error("Request failed:", err);
    process.exit(1);
  });
