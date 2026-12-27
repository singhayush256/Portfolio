import { GitHubRepo } from '../../data/portfolio';
import { FloatingCard } from './FloatingCard';

function formatUpdatedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Recent';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

interface GitHubRepoCardProps {
  repo: GitHubRepo;
  index: number;
}

export function GitHubRepoCard({ repo, index }: GitHubRepoCardProps) {
  return (
    <FloatingCard
      as="a"
      className="github-card"
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      elevation="md"
      tiltStrength={1.9}
      staggerIndex={index % 3}
    >
      <div className="github-card-top">
        <h3>{repo.name}</h3>
        <span aria-hidden="true">↗</span>
      </div>
      <p>{repo.description || 'Public repository on GitHub.'}</p>
      <div className="github-card-meta">
        <span>{repo.language || 'Code'}</span>
        <small>Updated {formatUpdatedDate(repo.updated_at)}</small>
      </div>
    </FloatingCard>
  );
}
