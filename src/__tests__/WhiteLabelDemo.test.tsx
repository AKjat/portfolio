import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WhiteLabelDemo } from '@/components/WhiteLabelDemo';
import { brands } from '@/content/brands';

const [bakery, electronics, plants] = brands;

function storefront() {
  return screen.getByTestId('storefront');
}

describe('WhiteLabelDemo', () => {
  it('starts on the first brand', () => {
    render(<WhiteLabelDemo />);

    expect(screen.getByRole('radio', { name: bakery.name })).toBeChecked();
    expect(storefront()).toHaveTextContent(bakery.name);
    expect(storefront().style.getPropertyValue('--brand-primary')).toBe(bakery.colors.primary);
    expect(screen.getByText(`Now showing ${bakery.name}`)).toBeInTheDocument();
  });

  it('switches name, colours, layout and announcement when a brand is picked', async () => {
    render(<WhiteLabelDemo />);
    expect(screen.getByTestId('products')).toHaveClass('grid');

    await userEvent.click(screen.getByRole('radio', { name: electronics.name }));

    expect(screen.getByRole('radio', { name: electronics.name })).toBeChecked();
    expect(storefront()).toHaveTextContent(electronics.name);
    expect(storefront()).not.toHaveTextContent(bakery.name);
    expect(storefront().style.getPropertyValue('--brand-primary')).toBe(electronics.colors.primary);
    expect(screen.getByTestId('products')).toHaveClass('list');
    expect(screen.getByText(`Now showing ${electronics.name}`)).toHaveAttribute(
      'aria-live',
      'polite',
    );
  });

  it('shows ratings only for brands with the flag on', async () => {
    render(<WhiteLabelDemo />);
    expect(bakery.flags.showRatings).toBe(false);
    expect(screen.queryByText(/Rated .* out of 5/)).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('radio', { name: plants.name }));

    expect(screen.getAllByText(/Rated .* out of 5/)).toHaveLength(plants.products.length);
  });

  it('counts items added to the cart', async () => {
    render(<WhiteLabelDemo />);
    expect(storefront()).toHaveTextContent('Cart (0)');

    const [first, second] = bakery.products;
    await userEvent.click(screen.getByRole('button', { name: `Add ${first.name} to cart` }));
    await userEvent.click(screen.getByRole('button', { name: `Add ${second.name} to cart` }));

    expect(storefront()).toHaveTextContent('Cart (2)');
  });

  it('selects brands with the arrow keys', async () => {
    render(<WhiteLabelDemo />);
    const user = userEvent.setup();

    await user.tab();
    expect(screen.getByRole('radio', { name: bakery.name })).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: electronics.name })).toBeChecked();
    expect(screen.getByText(`Now showing ${electronics.name}`)).toBeInTheDocument();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: plants.name })).toBeChecked();
    expect(storefront()).toHaveTextContent(plants.name);
  });

  it('shows the selected brand config as JSON', () => {
    render(<WhiteLabelDemo />);
    expect(screen.getByText('View config')).toBeInTheDocument();
    expect(screen.getByText(/"id": "kettle-and-crumb"/)).toBeInTheDocument();
  });
});
