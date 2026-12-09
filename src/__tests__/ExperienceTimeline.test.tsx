import { render, screen, within } from '@testing-library/react';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { experience } from '@/content/experience';

describe('ExperienceTimeline', () => {
  it('renders every role in order with its highlights', () => {
    render(<ExperienceTimeline items={experience} />);

    const section = screen.getByRole('region', { name: 'Experience' });
    const roles = within(section).getAllByRole('heading', { level: 3 });
    expect(roles).toHaveLength(experience.length);
    expect(roles[0]).toHaveTextContent(experience[0].role);
    expect(within(section).getByText(experience[0].highlights[0])).toBeInTheDocument();
  });
});
