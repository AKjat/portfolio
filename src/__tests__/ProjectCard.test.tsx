import { render, screen } from '@testing-library/react';
import { ProjectCard } from '@/components/ProjectCard';
import type { Project } from '@/content/projects';

const base: Project = {
  slug: 'demo',
  name: 'Demo project',
  tagline: 'A short tagline.',
  status: 'live',
  tech: ['React', 'TypeScript'],
  problem: '',
  approach: [],
  learned: [],
};

describe('ProjectCard', () => {
  it('links to the project page and lists its technologies', () => {
    render(<ProjectCard project={base} />);

    expect(screen.getByRole('link', { name: 'Demo project' })).toHaveAttribute(
      'href',
      '/projects/demo',
    );
    expect(screen.getByRole('list', { name: 'Technologies' })).toHaveTextContent('ReactTypeScript');
    expect(screen.queryByText('In progress')).not.toBeInTheDocument();
  });

  it('shows a badge for projects still being built', () => {
    render(<ProjectCard project={{ ...base, status: 'in-progress' }} />);
    expect(screen.getByText('In progress')).toBeInTheDocument();
  });
});
