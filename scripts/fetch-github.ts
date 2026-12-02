import fs from "node:fs";
import path from "node:path";
import { repoOverrides } from "../content/repo-overrides";

const USERNAME = "drash3103";

interface GitHubApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  updated_at: string;
  homepage: string | null;
  fork: boolean;
  size: number;
  languages_url: string;
}

export interface RepoRecord {
  name: string;
  url: string;
  description: string;
  theme: string;
  visibility: "featured" | "show" | "hide";
  caseStudySlug?: string;
  primaryLanguage: string | null;
  languages: Record<string, number>;
  topics: string[];
  stars: number;
  forks: number;
  createdAt: string;
  updatedAt: string;
  year: number;
  homepage: string | null;
  isFork: boolean;
  sizeKb: number;
}

async function fetchJson<T>(url: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "drashti-portfolio-fetch",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return (await res.json()) as T;
}

async function main() {
  const repos = await fetchJson<GitHubApiRepo[]>(
    `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`
  );

  const records: RepoRecord[] = [];
  for (const r of repos) {
    let languages: Record<string, number> = {};
    try {
      languages = await fetchJson<Record<string, number>>(r.languages_url);
    } catch {
      languages = {};
    }

    const override = repoOverrides[r.name];
    records.push({
      name: r.name,
      url: r.html_url,
      description: override?.oneLiner || r.description || "Repository on GitHub.",
      theme: override?.theme || "Other",
      visibility: override?.visibility || (r.fork || r.size === 0 ? "hide" : "show"),
      caseStudySlug: override?.caseStudySlug,
      primaryLanguage: r.language,
      languages,
      topics: r.topics ?? [],
      stars: r.stargazers_count,
      forks: r.forks_count,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
      year: new Date(r.created_at).getFullYear(),
      homepage: r.homepage || null,
      isFork: r.fork,
      sizeKb: r.size,
    });
  }

  const outPath = path.join(process.cwd(), "content", "github.json");
  fs.writeFileSync(outPath, JSON.stringify({ username: USERNAME, fetchedAt: new Date().toISOString(), repos: records }, null, 2));
  console.log(`Saved ${records.length} repos to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
