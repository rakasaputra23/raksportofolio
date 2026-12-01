import { cacheLife } from "next/cache";
import { site } from "@/data/site";

// Tanpa GITHUB_TOKEN hanya data publik. Dengan token (read-only) repo privat ikut DIHITUNG,
// tetapi nama repo, pesan commit, SHA, dan tautannya tidak pernah dikirim ke halaman.
const user = site.github.split("/").filter(Boolean).pop();
const API = "https://api.github.com";
const token = process.env.GITHUB_TOKEN;
const WEEKS = 53;
const DAY = 86_400_000;

export type Commit =
  | { private: false; key: string; message: string; repo: string; url: string; date: string }
  | { private: true; key: string; date: string };
export type Day = { date: string; count: number };
export type GithubActivity = {
  includesPrivate: boolean;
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
    repository: { name: string; private: boolean };
    commit: { message: string; author: { date: string } };
  }[];
};

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: {
      Accept: "application/vnd.github+json", "User-Agent": "raksportofolio",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  return res.json() as Promise<T>;
}

const commitPage = (page: number) =>
  get<CommitSearch>(`/search/commits?q=author:${user}${token ? "" : "+is:public"}&sort=author-date&order=desc&per_page=100&page=${page}`);

// Total repo milik sendiri. Dengan token, daftar ini mencakup publik dan privat.
async function countRepos() {
  if (!token) {
    return (await get<{ total_count: number }>(`/search/repositories?q=user:${user}+is:public+fork:true&per_page=1`))
      .total_count;
  }
  let total = 0;
  for (let page = 1; ; page++) {
    const list = await get<unknown[]>(`/user/repos?affiliation=owner&per_page=100&page=${page}`);
    total += list.length;
    if (list.length < 100) return total;
  }
}

export async function getGithubActivity(): Promise<GithubActivity | null> {
  "use cache";
  try {
    const [repos, first] = await Promise.all([
      countRepos(),
      commitPage(1),
    ]);
    // Pencarian GitHub maksimal 1000 hasil; tanpa token dibatasi 3 halaman agar hemat kuota.
    const pages = Math.min(Math.ceil(first.total_count / 100), token ? 10 : 3);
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
      includesPrivate: Boolean(token),
      repos,
      totalCommits: first.total_count,
      lastYearCommits: weeks.flat().reduce((sum, d) => sum + d.count, 0),
      recent: items.slice(0, 5).map((i, n): Commit =>
        i.repository.private
          ? { private: true, key: `private-${n}`, date: i.commit.author.date }
          : {
              private: false,
              key: i.sha,
              message: i.commit.message.split("\n")[0],
              repo: i.repository.name,
              url: i.html_url,
              date: i.commit.author.date,
            },
      ),
      weeks,
    };
  } catch (error) {
    console.warn("Data GitHub tidak tersedia:", error);
    cacheLife("minutes"); // coba lagi segera
    return null;
  }
}
