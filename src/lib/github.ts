import { cacheLife } from "next/cache";
import { site } from "@/data/site";

// Data GitHub publik (tanpa token). Selalu dibatasi "is:public" agar repo privat tidak pernah tampil.
const user = site.github.split("/").filter(Boolean).pop();
const API = "https://api.github.com/search";
const WEEKS = 53;
const DAY = 86_400_000;

export type Commit = { sha: string; message: string; repo: string; url: string; date: string };
export type Day = { date: string; count: number };
export type GithubActivity = {
  repos: number;
  totalCommits: number;
  lastYearCommits: number;
  recent: Commit[];
  weeks: Day[][];
};

type CommitSearch = {
  total_count: number;
  items: {
    sha: string;
    html_url: string;
    repository: { name: string };
    commit: { message: string; author: { date: string } };
  }[];
};

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "raksportofolio" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  return res.json() as Promise<T>;
}

const commitPage = (page: number) =>
  get<CommitSearch>(`/commits?q=author:${user}+is:public&sort=author-date&order=desc&per_page=100&page=${page}`);

export async function getGithubActivity(): Promise<GithubActivity | null> {
  "use cache";
  try {
    const [repos, first] = await Promise.all([
      get<{ total_count: number }>(`/repositories?q=user:${user}+is:public+fork:true&per_page=1`),
      commitPage(1),
    ]);
    // Maksimal 3 halaman (300 commit terbaru) agar tidak melewati batas permintaan GitHub.
    const pages = Math.min(Math.ceil(first.total_count / 100), 3);
    const rest = await Promise.all(Array.from({ length: Math.max(pages - 1, 0) }, (_, i) => commitPage(i + 2)));
    const items = [first, ...rest].flatMap((p) => p.items);

    const perDay = new Map<string, number>();
    for (const item of items) {
      const date = item.commit.author.date.slice(0, 10);
      perDay.set(date, (perDay.get(date) ?? 0) + 1);
    }

    // Kalender 53 minggu (Minggu–Sabtu) yang berakhir hari ini, waktu Indonesia (UTC+7).
    const today = Date.parse(new Date(Date.now() + 7 * 3_600_000).toISOString().slice(0, 10));
    const start = today - (new Date(today).getUTCDay() + (WEEKS - 1) * 7) * DAY;
    const weeks: Day[][] = [];
    for (let t = start; t <= today; t += DAY) {
      const date = new Date(t).toISOString().slice(0, 10);
      if (new Date(t).getUTCDay() === 0) weeks.push([]);
      weeks[weeks.length - 1].push({ date, count: perDay.get(date) ?? 0 });
    }

    cacheLife("hours");
    return {
      repos: repos.total_count,
      totalCommits: first.total_count,
      lastYearCommits: weeks.flat().reduce((sum, d) => sum + d.count, 0),
      recent: items.slice(0, 5).map((i) => ({
        sha: i.sha,
        message: i.commit.message.split("\n")[0],
        repo: i.repository.name,
        url: i.html_url,
        date: i.commit.author.date,
      })),
      weeks,
    };
  } catch (error) {
    console.warn("Data GitHub tidak tersedia:", error);
    cacheLife("minutes"); // coba lagi segera
    return null;
  }
}
