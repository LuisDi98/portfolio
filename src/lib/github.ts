export type RepoStats = {
  stars: number;
  pushedAt: string;
  language: string | null;
  htmlUrl: string;
};

const ONE_DAY = 60 * 60 * 24;

/**
 * Lee datos vivos de un repo público en GitHub al compilar, y los revalida cada 24 horas.
 * Si GitHub no responde o el repo es privado, devuelve null y la tarjeta sigue funcionando.
 */
export async function getRepoStats(repo: string): Promise<RepoStats | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "forkode-portfolio",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers,
      next: { revalidate: ONE_DAY },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      stargazers_count: number;
      pushed_at: string;
      language: string | null;
      html_url: string;
    };
    return {
      stars: data.stargazers_count,
      pushedAt: data.pushed_at,
      language: data.language,
      htmlUrl: data.html_url,
    };
  } catch {
    return null;
  }
}

export function repoUrl(repo: string) {
  return `https://github.com/${repo}`;
}

export function formatPushed(iso: string) {
  return new Intl.DateTimeFormat("es-CR", { month: "short", year: "numeric" }).format(new Date(iso));
}
