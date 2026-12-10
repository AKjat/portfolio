'use client';

import { useId, useState } from 'react';
import { brands, type BrandConfig } from '@/content/brands';
import button from './Button.module.scss';
import styles from './WhiteLabelDemo.module.scss';

function brandStyle(brand: BrandConfig): React.CSSProperties {
  return {
    '--brand-primary': brand.colors.primary,
    '--brand-on-primary': brand.colors.onPrimary,
    '--brand-surface': brand.colors.surface,
    '--brand-text': brand.colors.text,
    '--brand-accent': brand.colors.accent,
    '--brand-font': brand.font,
    '--brand-radius': `${brand.radius}px`,
  } as React.CSSProperties;
}

function formatPrice(brand: BrandConfig, price: number) {
  return `${brand.copy.currency}${price.toFixed(2)}`;
}

export function WhiteLabelDemo({ items = brands }: { items?: BrandConfig[] }) {
  const [brandId, setBrandId] = useState(items[0].id);
  const [cartCount, setCartCount] = useState(0);
  const uid = useId();
  const brand = items.find((b) => b.id === brandId) ?? items[0];
  const productsId = `${uid}-products`;

  const selectBrand = (id: string) => {
    setBrandId(id);
    // Each storefront has its own cart.
    setCartCount(0);
  };

  return (
    <div className={styles.demo}>
      <fieldset className={styles.picker}>
        <legend className={styles.legend}>Brand</legend>
        <div className={styles.pills}>
          {items.map((b) => {
            const checked = b.id === brand.id;
            return (
              <label
                key={b.id}
                className={`${button.button} ${checked ? button.primary : button.secondary} ${styles.pill}`}
              >
                <input
                  type="radio"
                  name={`${uid}-brand`}
                  value={b.id}
                  checked={checked}
                  onChange={() => selectBrand(b.id)}
                  className={styles.radio}
                />
                {b.name}
              </label>
            );
          })}
        </div>
      </fieldset>

      <p className="visually-hidden" aria-live="polite">
        Now showing {brand.name}
      </p>

      <div className={styles.frame}>
        <div className={styles.frameBar} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div
          className={styles.store}
          style={brandStyle(brand)}
          data-testid="storefront"
          aria-label={`${brand.name} storefront preview`}
          role="region"
        >
          {brand.flags.freeShippingBanner && (
            <p className={styles.banner}>Free shipping on every order</p>
          )}

          <header className={styles.storeHeader}>
            <span className={styles.mark} aria-hidden="true">
              {brand.mark}
            </span>
            <span className={styles.storeName}>{brand.name}</span>
            <span className={styles.cart}>Cart ({cartCount})</span>
          </header>

          <div className={styles.hero}>
            <p className={styles.tagline}>{brand.copy.tagline}</p>
            <a href={`#${productsId}`} className={styles.cta}>
              {brand.copy.ctaLabel}
            </a>
          </div>

          <ul
            id={productsId}
            className={`${styles.products} ${brand.layout === 'list' ? styles.list : styles.grid}`}
            data-testid="products"
          >
            {brand.products.map((p) => (
              <li key={p.id} className={styles.card}>
                <div className={styles.thumb} aria-hidden="true">
                  {p.name.charAt(0)}
                </div>
                <div className={styles.cardBody}>
                  <span className={styles.productName}>{p.name}</span>
                  <span className={styles.price}>{formatPrice(brand, p.price)}</span>
                  {brand.flags.showRatings && (
                    <span className={styles.rating}>
                      <span aria-hidden="true">★ {p.rating.toFixed(1)}</span>
                      <span className="visually-hidden">Rated {p.rating} out of 5</span>
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className={styles.add}
                  onClick={() => setCartCount((c) => c + 1)}
                  aria-label={`Add ${p.name} to cart`}
                >
                  Add to cart
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <details className={styles.config}>
        <summary>View config</summary>
        <pre>
          <code>{JSON.stringify(brand, null, 2)}</code>
        </pre>
      </details>
    </div>
  );
}
