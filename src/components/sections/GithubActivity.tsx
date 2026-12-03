import { getGithubActivity } from "@/lib/github";
import { site } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import T from "@/components/ui/T";

const levels = ["bg-fg/[0.08]", "bg-primary/40", "bg-primary/70", "bg-primary", "bg-accent"];
const level = (n: number) => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4);

const formatDate = (iso: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Jakarta" }).format(
    new Date(iso),
  );

export default async function GithubActivity() {
  const data = await getGithubActivity();

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeading
        title={<T en="GitHub activity" id="Aktivitas GitHub" />}
        description={
          <T
            en="My repositories and commit history, updated automatically. Private work is counted without revealing its details."
            id="Repositori dan riwayat commit saya, diperbarui otomatis. Karya privat ikut dihitung tanpa membuka detailnya."
          />
        }
      />

      {!data ? (
        <p className="mt-10 rounded-3xl border border-line bg-surface/60 p-6 text-muted">
          <T en="GitHub data is not available right now. " id="Data GitHub sedang tidak tersedia. " />
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-accent">
            <T en="See my profile ↗" id="Lihat profil saya ↗" />
          </a>
        </p>
      ) : (
        <div className="mt-10 space-y-5">
          <dl className="slide-up grid grid-cols-3 gap-3 sm:gap-5">
            {[
              { value: data.repos, en: data.includesPrivate ? "Total repositories" : "Public repositories", id: data.includesPrivate ? "Total repositori" : "Repositori publik" },
              { value: data.totalCommits, en: data.includesPrivate ? "Total commits" : "Public commits", id: data.includesPrivate ? "Total commit" : "Commit publik" },
              { value: data.lastYearCommits, en: "Commits in the last year", id: "Commit setahun terakhir" },
            ].map((s) => (
              <div key={s.en} className="card-glow rounded-2xl border border-line bg-surface/60 p-4 sm:p-6">
                <dt className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">{s.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted">
                  <T en={s.en} id={s.id} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="rounded-3xl border border-line bg-surface/60 p-5 sm:p-6">
            {/* dir="rtl" membuat gulir mulai dari minggu terbaru di layar kecil */}
            <div dir="rtl" className="overflow-x-auto pb-2">
              <div dir="ltr" role="img" aria-label="Commit calendar, last 12 months" className="mx-auto flex w-max gap-[3px]">
                {data.weeks.map((week) => (
                  <div key={week[0].date} className="flex flex-col gap-[3px]">
                    {week.map((d) => (
                      <span
                        key={d.date}
                        title={`${d.date}: ${d.count} commit`}
                        className={`h-[11px] w-[11px] rounded-[3px] lg:h-[15px] lg:w-[15px] ${levels[level(d.count)]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[11px] text-muted">
              <T en="Less" id="Sedikit" />
              {levels.map((c) => (
                <span key={c} className={`h-[11px] w-[11px] rounded-[3px] ${c}`} />
              ))}
              <T en="More" id="Banyak" />
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-surface/60 p-3 sm:p-4">
            <h3 className="px-3 pb-2 pt-2 font-heading text-lg font-semibold">
              <T en="Latest commits" id="Commit terbaru" />
            </h3>
            <ol>
              {data.recent.map((c) => {
                const date = <T en={formatDate(c.date, "en-GB")} id={formatDate(c.date, "id-ID")} />;
                return (
                  <li key={c.key} className="border-t border-line">
                    {c.private ? (
                      <div className="px-3 py-3">
                        <p className="text-sm text-muted">
                          <T en="🔒 Commit in a private repository" id="🔒 Commit di repositori privat" />
                        </p>
                        <p className="mt-1 font-mono text-xs text-muted">{date}</p>
                      </div>
                    ) : (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="block rounded-xl px-3 py-3 transition hover:bg-bg/60">
                        <p className="truncate text-sm text-fg">{c.message}</p>
                        <p className="mt-1 font-mono text-xs text-muted">
                          <span className="text-accent">{c.repo}</span> · {date}
                        </p>
                      </a>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex text-sm font-medium text-accent transition hover:text-strong">
            <T en="Open my GitHub profile ↗" id="Buka profil GitHub saya ↗" />
          </a>
        </div>
      )}
    </section>
  );
}
