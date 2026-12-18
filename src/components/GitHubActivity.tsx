import { useEffect, useState } from 'react';
import { GitHubRepo, fallbackGithubRepos, profile } from '../data/portfolio';
import { GitHubRepoCard } from './cards/GitHubRepoCard';

export function GitHubActivity() {
  const [repos, setRepos] = useState<GitHubRepo[]>(fallbackGithubRepos);
  const [status, setStatus] = useState<'loading' | 'live' | 'fallback'>('loading');

  useEffect(() => {
    const controller = new AbortController();
    const apiUrl = `https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=6`;

    fetch(apiUrl, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as GitHubRepo[];
        if (!Array.isArray(data) || data.length === 0) throw new Error('Empty payload');
        setRepos(data.filter((repo) => !repo.fork).slice(0, 6));
        setStatus('live');
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setRepos(fallbackGithubRepos);
        setStatus('fallback');
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="github" className="section" aria-labelledby="github-heading">
      <div className="section-head github-head">
        <div>
          <p className="eyebrow">07 / OPEN SOURCE &amp; CODE</p>
          <h2 id="github-heading">
            GitHub <i>activity.</i>
          </h2>
          <p className="section-sub">
            {status === 'live'
              ? 'Public repositories fetched live from the GitHub API.'
              : status === 'loading'
                ? 'Loading latest public repositories from GitHub…'
                : 'Showing verified public repository snapshot (live GitHub API rate-limited or offline).'}
          </p>
        </div>
        <a
          className="pill outline"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          @{profile.githubUsername} on GitHub ↗
        </a>
      </div>

      <div className="github-grid">
        {repos.map((repo, index) => (
          <GitHubRepoCard key={repo.id} repo={repo} index={index} />
        ))}
      </div>
    </section>
  );
}
